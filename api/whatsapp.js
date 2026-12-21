const XOFT_INSTANCE_ID = '7100845581';
const XOFT_API_TOKEN = '3eaf995e1140760d4299927802727825c0f9b421d465aadf';
const XOFT_BASE_URL = `https://xoftapi.lajix.com/api/v1/instance/${XOFT_INSTANCE_ID}`;

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { action = 'sendMessage', ...payload } = req.body || {};
    const endpoint =
      action === 'sendFileByUrl'
        ? `${XOFT_BASE_URL}/sendFileByUrl/${XOFT_API_TOKEN}`
        : `${XOFT_BASE_URL}/sendMessage/${XOFT_API_TOKEN}`;

    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await upstream.json().catch(() => ({}));
    return res.status(upstream.status).json(data);
  } catch (err) {
    return res.status(500).json({ error: err.message || 'WhatsApp proxy failed' });
  }
}
