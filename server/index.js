import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import {
  checkRateLimit,
  createChallenge,
  geoBlockMiddleware,
  getBlockedCountries,
  isHoneypotTripped,
  validateFormPayload,
  verifyChallenge,
} from './security.js';
import { sendLeadEmail } from './mailer.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');

const app = express();
app.set('trust proxy', 1);

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.use(express.json({ limit: '32kb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    blockedCountries: getBlockedCountries(),
  });
});

// Issue signed anti-bot math challenge (also enforces SG/CN country block)
app.get('/api/form-challenge', geoBlockMiddleware, (_req, res) => {
  try {
    const challenge = createChallenge();
    return res.json({ ok: true, ...challenge });
  } catch (err) {
    console.error('[form-challenge] error:', err.message);
    return res.status(500).json({
      ok: false,
      error: 'Unable to initialize form verification. Please try again later.',
    });
  }
});

// Secure form submission endpoint (Geo-block -> Honeypot -> Rate limit -> Signed Challenge -> Validate -> Zoho SMTP)
app.post('/api/submit-form', geoBlockMiddleware, async (req, res) => {
  try {
    const body = req.body || {};

    // 1. Silent/strict honeypot trap for bots
    if (isHoneypotTripped(body)) {
      return res.status(400).json({
        ok: false,
        code: 'BOT_DETECTED',
        error: 'Automated submission rejected.',
      });
    }

    // 2. Per-IP rate limiting
    const rate = checkRateLimit(req.clientMeta?.ip);
    if (!rate.allowed) {
      res.setHeader('Retry-After', String(rate.retryAfterSec));
      return res.status(429).json({
        ok: false,
        code: 'RATE_LIMITED',
        error: 'Too many form submissions. Please wait a few minutes and try again.',
      });
    }

    // 3. Verify signed human challenge + minimum human fill duration + replay protection
    const challengeResult = verifyChallenge({
      token: body.challengeToken,
      answer: body.challengeAnswer,
    });
    if (!challengeResult.valid) {
      return res.status(400).json({
        ok: false,
        code: challengeResult.code || 'CHALLENGE_FAILED',
        error: challengeResult.error,
      });
    }

    // 4. Validate and sanitize form fields
    const validation = validateFormPayload(body);
    if (!validation.valid) {
      return res.status(400).json({
        ok: false,
        code: 'VALIDATION_ERROR',
        error: validation.error,
      });
    }

    // 5. Deliver email via Zoho Mail SMTP
    const result = await sendLeadEmail(validation.data, req.clientMeta);
    return res.json({
      ok: true,
      messageId: result.messageId,
      message: "Your request is complete. We'll get back to you soon. Thank you!",
    });
  } catch (err) {
    console.error('[submit-form] delivery error:', err.message);
    return res.status(502).json({
      ok: false,
      code: 'MAIL_ERROR',
      error: 'We could not send your request right now. Please call (860) 268-6686 or try again shortly.',
    });
  }
});

// Production SPA serving when dist/ exists
if (fs.existsSync(path.join(distDir, 'index.html'))) {
  app.use(express.static(distDir));
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api/')) return next();
    return res.sendFile(path.join(distDir, 'index.html'));
  });
}

const PORT = Number(process.env.PORT || 3001);
app.listen(PORT, () => {
  console.log(
    `[vcscleaning-api] Running on http://localhost:${PORT} (blocked countries: ${getBlockedCountries().join(', ')})`
  );
});
