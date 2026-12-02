import crypto from 'node:crypto';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
let geoipMod = undefined;

function getGeoip() {
  if (geoipMod !== undefined) return geoipMod;
  try {
    geoipMod = require('geoip-lite');
  } catch {
    geoipMod = null;
  }
  return geoipMod;
}

const CHALLENGE_TTL_MS = 15 * 60 * 1000;
const usedNonces = new Map();
const rateLimitStore = new Map();

function getFormSecret() {
  if (process.env.FORM_SECRET && process.env.FORM_SECRET.length >= 16) {
    return process.env.FORM_SECRET;
  }
  if (process.env.SMTP_PASS) {
    return crypto
      .createHash('sha256')
      .update(`vcscleaning-form-secret:${process.env.SMTP_USER || ''}:${process.env.SMTP_PASS}`)
      .digest('hex');
  }
  return crypto
    .createHash('sha256')
    .update('vcscleaning-default-challenge-key-configure-form-secret-in-env')
    .digest('hex');
}

export function getBlockedCountries() {
  return (process.env.BLOCKED_COUNTRIES || 'SG,CN')
    .split(',')
    .map((c) => c.trim().toUpperCase())
    .filter(Boolean);
}

export function normalizeIp(raw) {
  if (!raw || typeof raw !== 'string') return '';
  let ip = raw.split(',')[0].trim();
  if (ip.startsWith('::ffff:')) {
    ip = ip.slice(7);
  }
  return ip;
}

export function getClientIp(req) {
  const candidates = [
    req.headers['cf-connecting-ip'],
    req.headers['x-real-ip'],
    req.headers['x-forwarded-for'],
    req.ip,
    req.socket?.remoteAddress,
  ];
  for (const value of candidates) {
    const ip = normalizeIp(Array.isArray(value) ? value[0] : value);
    if (ip) return ip;
  }
  return '';
}

export function detectCountry(req) {
  const headerKeys = [
    'cf-ipcountry',
    'x-vercel-ip-country',
    'cloudfront-viewer-country',
    'x-country-code',
    'x-geo-country',
  ];

  for (const key of headerKeys) {
    const val = req.headers[key];
    const code = (Array.isArray(val) ? val[0] : val || '').trim().toUpperCase();
    if (/^[A-Z]{2}$/.test(code) && code !== 'XX' && code !== 'T1') {
      return { country: code, source: `header:${key}` };
    }
  }

  const ip = getClientIp(req);
  if (ip && ip !== '127.0.0.1' && ip !== '::1') {
    const geoip = getGeoip();
    if (geoip) {
      try {
        const geo = geoip.lookup(ip);
        if (geo?.country) {
          return { country: geo.country.toUpperCase(), source: 'geoip-lite' };
        }
      } catch {
        // Ignore geoip lookup errors in serverless environments without .dat files
      }
    }
  }

  return { country: 'UNKNOWN', source: 'local' };
}

export function isBlockedCountry(countryCode) {
  if (!countryCode || countryCode === 'UNKNOWN') return false;
  return getBlockedCountries().includes(countryCode.toUpperCase());
}

export function geoBlockMiddleware(req, res, next) {
  const ip = getClientIp(req);
  const { country, source } = detectCountry(req);
  req.clientMeta = { ip, country, geoSource: source };

  if (isBlockedCountry(country)) {
    return res.status(403).json({
      ok: false,
      code: 'REGION_BLOCKED',
      error: 'Sorry, form submissions from your region are currently not accepted.',
    });
  }
  return next();
}

function cleanupExpiredStores(now) {
  for (const [nonce, exp] of usedNonces.entries()) {
    if (exp <= now) usedNonces.delete(nonce);
  }
  const windowMs = Number(process.env.RATE_LIMIT_WINDOW_MS || 15 * 60 * 1000);
  for (const [ip, timestamps] of rateLimitStore.entries()) {
    const recent = timestamps.filter((t) => now - t < windowMs);
    if (recent.length === 0) rateLimitStore.delete(ip);
    else rateLimitStore.set(ip, recent);
  }
}

export function checkRateLimit(ip) {
  const now = Date.now();
  cleanupExpiredStores(now);
  const maxReqs = Number(process.env.RATE_LIMIT_MAX || 5);
  const windowMs = Number(process.env.RATE_LIMIT_WINDOW_MS || 15 * 60 * 1000);
  const key = ip || 'unknown';
  const recent = (rateLimitStore.get(key) || []).filter((t) => now - t < windowMs);

  if (recent.length >= maxReqs) {
    return { allowed: false, retryAfterSec: Math.ceil(windowMs / 1000) };
  }

  recent.push(now);
  rateLimitStore.set(key, recent);
  return { allowed: true };
}

function signPayload(encodedPayload) {
  return crypto
    .createHmac('sha256', getFormSecret())
    .update(encodedPayload)
    .digest('base64url');
}

function hashAnswer(nonce, answer) {
  return crypto
    .createHmac('sha256', getFormSecret())
    .update(`${nonce}:${String(answer).trim()}`)
    .digest('hex');
}

export function createChallenge() {
  const a = crypto.randomInt(2, 10);
  const b = crypto.randomInt(2, 10);
  const nonce = crypto.randomBytes(12).toString('hex');
  const iat = Date.now();
  const exp = iat + CHALLENGE_TTL_MS;

  const payload = {
    nonce,
    iat,
    exp,
    ah: hashAnswer(nonce, a + b),
  };

  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = signPayload(encoded);

  return {
    token: `${encoded}.${sig}`,
    prompt: `What is ${a} + ${b}?`,
    expiresInMs: CHALLENGE_TTL_MS,
  };
}

export function verifyChallenge({ token, answer }) {
  if (!token || typeof token !== 'string' || !token.includes('.')) {
    return { valid: false, error: 'Missing or invalid human verification token. Please refresh and try again.' };
  }

  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) {
    return { valid: false, error: 'Invalid verification token format.' };
  }

  const expectedSig = signPayload(encoded);
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return { valid: false, error: 'Verification signature mismatch. Please refresh the challenge.' };
  }

  let payload;
  try {
    payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
  } catch {
    return { valid: false, error: 'Malformed verification token.' };
  }

  const now = Date.now();
  cleanupExpiredStores(now);

  if (!payload.nonce || !payload.iat || !payload.exp || !payload.ah) {
    return { valid: false, error: 'Incomplete verification token.' };
  }

  if (now > payload.exp) {
    return { valid: false, error: 'Verification challenge expired. Please refresh and try again.' };
  }

  if (usedNonces.has(payload.nonce)) {
    return { valid: false, error: 'This verification challenge was already used. Please refresh.' };
  }

  const minFillMs = Number(process.env.MIN_FORM_FILL_MS || 2500);
  if (now - payload.iat < minFillMs) {
    return {
      valid: false,
      code: 'BOT_TOO_FAST',
      error: 'Submission blocked: form was submitted too quickly. Please wait a moment and try again.',
    };
  }

  const normalizedAnswer = String(answer ?? '').trim();
  if (!/^\d{1,3}$/.test(normalizedAnswer)) {
    return { valid: false, error: 'Please solve the human verification math question.' };
  }

  const submittedHash = hashAnswer(payload.nonce, normalizedAnswer);
  const subBuf = Buffer.from(submittedHash);
  const ansBuf = Buffer.from(payload.ah);
  if (subBuf.length !== ansBuf.length || !crypto.timingSafeEqual(subBuf, ansBuf)) {
    return { valid: false, error: 'Incorrect human verification answer. Please try again.' };
  }

  usedNonces.set(payload.nonce, payload.exp);
  return { valid: true };
}

export function isHoneypotTripped(body) {
  const trapFields = ['website', 'companyUrl', 'faxNumber'];
  return trapFields.some((field) => typeof body?.[field] === 'string' && body[field].trim() !== '');
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function validateFormPayload(body) {
  const allowedTypes = new Set(['contact', 'free-estimate', 'request-quote']);
  const formType = allowedTypes.has(body?.formType) ? body.formType : 'contact';

  const clean = (val, max = 200) => String(val ?? '').trim().slice(0, max);

  const firstName = clean(body?.firstName, 100);
  const lastName = clean(body?.lastName, 100);
  const fullName = clean(body?.fullName || [firstName, lastName].filter(Boolean).join(' '), 160);
  const email = clean(body?.email, 160);
  const phone = clean(body?.phone, 60);
  const cell = clean(body?.cell, 60);
  const address = clean(body?.address, 240);
  const message = clean(body?.message, 3000);

  if (!fullName || fullName.length < 2) {
    return { valid: false, error: 'Please enter your full name.' };
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }

  if (!phone || phone.replace(/\D/g, '').length < 7) {
    return { valid: false, error: 'Please enter a valid phone number.' };
  }

  if (formType === 'contact' && !message) {
    return { valid: false, error: 'Please enter your message.' };
  }

  const urlCount = (message.match(/https?:\/\/|www\./gi) || []).length;
  if (urlCount > 3) {
    return { valid: false, error: 'Message contains too many links and was blocked as spam.' };
  }

  return {
    valid: true,
    data: {
      formType,
      fullName,
      firstName,
      lastName,
      email,
      phone,
      cell,
      address,
      message,
    },
  };
}
