// Pembatas sederhana berbasis IP (fixed-window) tanpa dependensi eksternal.
// Digunakan untuk melindungi endpoint login dari serangan brute-force.
function rateLimit({ max = 5, windowMs = 15 * 60 * 1000 } = {}) {
  const hits = new Map();

  // Bersihkan entri kedaluwarsa secara berkala agar Map tidak tumbuh tak terbatas.
  const cleanup = setInterval(() => {
    const now = Date.now();
    for (const [key, rec] of hits) {
      if (now - rec.start > windowMs) hits.delete(key);
    }
  }, windowMs);
  if (cleanup.unref) cleanup.unref();

  return (req, res, next) => {
    const key = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    const rec = hits.get(key);

    if (!rec || now - rec.start > windowMs) {
      hits.set(key, { start: now, count: 1 });
      return next();
    }

    rec.count += 1;
    if (rec.count > max) {
      return res.status(429).json({ error: 'Terlalu banyak percobaan. Coba lagi beberapa menit lagi.' });
    }
    next();
  };
}

module.exports = rateLimit;
