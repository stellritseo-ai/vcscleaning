import {
  createChallenge,
  detectCountry,
  getClientIp,
  isBlockedCountry,
} from '../server/security.js';

export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'GET') {
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  const ip = getClientIp(req);
  const { country } = detectCountry(req);

  if (isBlockedCountry(country)) {
    return res.status(403).json({
      ok: false,
      code: 'REGION_BLOCKED',
      error: 'Sorry, form submissions from your region are currently not accepted.',
    });
  }

  try {
    const challenge = createChallenge();
    return res.status(200).json({ ok: true, ...challenge });
  } catch (err) {
    console.error('[api/form-challenge] error:', err.message, { ip });
    return res.status(500).json({
      ok: false,
      error: 'Unable to initialize form verification. Please try again later.',
    });
  }
}
