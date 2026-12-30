// Counts page visits in Upstash Redis (free tier, added from Vercel's Storage tab).
// Works with either env var naming that Vercel sets when the store is connected.
export default async function handler(req, res) {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  res.setHeader('Cache-Control', 'no-store');
  if (!url || !token) return res.status(503).json({ error: 'counter not set up' });
  const cmd = req.method === 'POST' ? 'incr' : 'get';
  try {
    const r = await fetch(`${url}/${cmd}/adv12-visits`, { headers: { Authorization: `Bearer ${token}` } });
    const j = await r.json();
    return res.status(200).json({ count: Number(j.result) || 0 });
  } catch (e) {
    return res.status(502).json({ error: 'counter unavailable' });
  }
}
