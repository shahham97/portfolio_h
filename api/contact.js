import { getDbPool } from './db.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitize(value, maxLen) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export default async function handler(req, res) {
  // CORS headers for safety across preview/prod domains
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).json({ ok: true });
  }

  if (req.method === 'GET') {
    try {
      const pool = getDbPool();
      const [[row]] = await pool.query('SELECT COUNT(*) AS total FROM contact_messages');
      return res.status(200).json({
        ok: true,
        status: 'connected',
        totalMessages: Number(row?.total || 0),
      });
    } catch (error) {
      console.error('[api/contact] Health check failed:', error);
      return res.status(500).json({ ok: false, error: 'Database connection check failed.' });
    }
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};

    const name = sanitize(body.name, 120);
    const email = sanitize(body.email, 180);
    const subject = sanitize(body.subject, 160) || 'Portfolio Inquiry';
    const organization = sanitize(body.organization, 140);
    const message = sanitize(body.message, 3000);

    if (name.length < 2) {
      return res.status(400).json({ ok: false, error: 'Please enter your full name.' });
    }
    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
    }
    if (message.length < 8) {
      return res.status(400).json({ ok: false, error: 'Please write a short message (at least 8 characters).' });
    }

    const pool = getDbPool();

    const [result] = await pool.execute(
      `INSERT INTO contact_messages (full_name, email, organization, subject, message)
       VALUES (?, ?, ?, ?, ?)`,
      [name, email, organization || null, subject, message]
    );

    return res.status(201).json({
      ok: true,
      id: result.insertId,
      message: 'Your message has been received and saved securely.',
    });
  } catch (error) {
    console.error('[api/contact] Submission failed:', error);
    return res.status(500).json({
      ok: false,
      error: 'Unable to save your message right now. Please try again or email hudasaif558@gmail.com directly.',
    });
  }
}
