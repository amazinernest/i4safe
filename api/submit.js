// Vercel serverless function that receives every site form and emails it
// to the organisation through Resend (https://resend.com).
//
// Environment variables (set in Vercel → Project → Settings → Environment Variables):
//   RESEND_API_KEY   required. API key from resend.com
//   FORM_TO_EMAIL    optional. Where submissions go (default contact@i4safemsj.net)
//   FORM_FROM_EMAIL  optional. Verified sender, e.g. "I4SAFE Website <website@i4safemsj.net>"
//
// If RESEND_API_KEY is not set the function returns 503 and the page tells
// the visitor to email or call instead. It never pretends a message was sent.

const TYPES = {
  contact: { subject: 'Website message', required: ['name', 'email', 'reason', 'message'] },
  appointment: { subject: 'Appointment request', required: ['name', 'phone', 'focus', 'meeting', 'date', 'time'] },
  membership: { subject: 'Membership application', required: ['name', 'email', 'location', 'occupation', 'message'] },
  volunteer: { subject: 'Volunteer registration', required: ['name', 'email', 'location', 'interest'] },
  partnership: { subject: 'Partnership enquiry', required: ['name', 'organisation', 'email', 'message'] },
  newsletter: { subject: 'Newsletter subscription', required: ['email'] },
};
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LABELS = { name: 'Name', email: 'Email', phone: 'Phone', reason: 'Reason', message: 'Message', focus: 'Focus area', meeting: 'Meeting type', date: 'Preferred date', time: 'Preferred time', location: 'Location', occupation: 'Occupation', interest: 'Interest', availability: 'Availability', skills: 'Skills', organisation: 'Organisation', page: 'Sent from' };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Small in-memory rate limit per warm instance.
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  list.push(now); hits.set(ip, list);
  return list.length > 8;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false, error: 'Method not allowed.' }); }
  let data = req.body;
  if (typeof data === 'string') { try { data = JSON.parse(data); } catch { data = null; } }
  if (!data || typeof data !== 'object') return res.status(400).json({ ok: false, error: 'Invalid request.' });

  // Honeypot: bots fill the hidden "company" field. Reply OK, send nothing.
  if (data.company) return res.status(200).json({ ok: true });

  const type = TYPES[data.formType];
  if (!type) return res.status(400).json({ ok: false, error: 'Unknown form.' });

  const clean = {};
  for (const [k, v] of Object.entries(data)) {
    if (k in LABELS) clean[k] = String(v ?? '').trim().slice(0, k === 'message' ? 5000 : 300);
  }
  const missing = type.required.filter((k) => !clean[k]);
  if (missing.length) return res.status(422).json({ ok: false, error: `Please complete: ${missing.map((m) => LABELS[m]).join(', ')}.` });
  if (clean.email && !EMAIL_RE.test(clean.email)) return res.status(422).json({ ok: false, error: 'Please enter a valid email address.' });

  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  if (limited(ip)) return res.status(429).json({ ok: false, error: 'Too many submissions. Please try again later.' });

  const key = process.env.RESEND_API_KEY;
  if (!key) return res.status(503).json({ ok: false, error: 'Online forms are not connected yet.' });

  const to = process.env.FORM_TO_EMAIL || 'contact@i4safemsj.net';
  const from = process.env.FORM_FROM_EMAIL || 'I4SAFE Website <onboarding@resend.dev>';
  const rows = Object.entries(clean).map(([k, v]) => `<tr><td style="padding:6px 12px;font-weight:600;vertical-align:top">${LABELS[k]}</td><td style="padding:6px 12px;white-space:pre-wrap">${esc(v)}</td></tr>`).join('');
  const subject = `[I4SAFE] ${type.subject}${clean.reason ? ` (${clean.reason})` : ''}${clean.name ? ` from ${clean.name}` : ''}`;

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from, to: [to], subject,
        reply_to: clean.email || undefined,
        html: `<h2 style="font-family:sans-serif">${esc(type.subject)}</h2><table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${rows}</table>`,
        text: Object.entries(clean).map(([k, v]) => `${LABELS[k]}: ${v}`).join('\n'),
      }),
    });
    if (!r.ok) { console.error('Resend error', r.status, await r.text()); throw new Error('send failed'); }
    const message = data.formType === 'newsletter' ? 'Thank you. You are subscribed to I4SAFE updates.' : 'Sent.';
    return res.status(200).json({ ok: true, message });
  } catch (e) {
    return res.status(502).json({ ok: false, error: 'We could not send your message right now.' });
  }
}
