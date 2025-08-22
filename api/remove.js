// api/remove.js  (Vercel Serverless Function)
module.exports = async (req, res) => {
  // CORS for Blogger
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const { image_b64, size = 'auto' } = req.body || {};
    if (!image_b64) {
      res.status(400).json({ error: 'image_b64 is required' });
      return;
    }

    // remove.bg ko base64 bhejte hain (securely from backend)
    const body = new URLSearchParams({ image_file_b64: image_b64, size });

    const r = await fetch('https://api.remove.bg/v1.0/removebg', {
      method: 'POST',
      headers: {
        'X-Api-Key': process.env.REMOVEBG_API_KEY,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body
    });

    if (!r.ok) {
      const t = await r.text();
      res.status(r.status).send(t);
      return;
    }

    const arrayBuf = await r.arrayBuffer();
    res.setHeader('Content-Type', 'image/png');
    res.send(Buffer.from(arrayBuf));
  } catch (e) {
    res.status(500).json({ error: e.message || 'Server error' });
  }
};
