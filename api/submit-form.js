import {
  checkRateLimit,
  detectCountry,
  getClientIp,
  isBlockedCountry,
  isHoneypotTripped,
  validateFormPayload,
  verifyChallenge,
} from '../server/security.js';
import { sendLeadEmail } from '../server/mailer.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  const ip = getClientIp(req);
  const { country, source } = detectCountry(req);
  const clientMeta = { ip, country, geoSource: source };

  if (isBlockedCountry(country)) {
    return res.status(403).json({
      ok: false,
      code: 'REGION_BLOCKED',
      error: 'Sorry, form submissions from your region are currently not accepted.',
    });
  }

  try {
    let body = req.body;
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch {
        return res.status(400).json({ ok: false, error: 'Invalid JSON request body.' });
      }
    }
    body = body || {};

    if (isHoneypotTripped(body)) {
      return res.status(400).json({
        ok: false,
        code: 'BOT_DETECTED',
        error: 'Automated submission rejected.',
      });
    }

    const rate = checkRateLimit(ip);
    if (!rate.allowed) {
      res.setHeader('Retry-After', String(rate.retryAfterSec));
      return res.status(429).json({
        ok: false,
        code: 'RATE_LIMITED',
        error: 'Too many form submissions. Please wait a few minutes and try again.',
      });
    }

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

    const validation = validateFormPayload(body);
    if (!validation.valid) {
      return res.status(400).json({
        ok: false,
        code: 'VALIDATION_ERROR',
        error: validation.error,
      });
    }

    const result = await sendLeadEmail(validation.data, clientMeta);
    return res.status(200).json({
      ok: true,
      messageId: result.messageId,
      message: "Your request is complete. We'll get back to you soon. Thank you!",
    });
  } catch (err) {
    console.error('[api/submit-form] delivery error:', err.message);
    return res.status(502).json({
      ok: false,
      code: 'MAIL_ERROR',
      error:
        'We could not send your request right now. Please call (860) 268-6686 or try again shortly.',
    });
  }
}
