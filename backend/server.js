require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

const corsOrigin = process.env.CORS_ORIGIN;
if (!corsOrigin || corsOrigin === '*') {
  console.warn('CORS_ORIGIN tidak diatur atau bernilai "*". Menonaktifkan CORS untuk semua origin (lawan).');
  app.use(cors({ origin: false, credentials: true }));
} else {
  app.use(cors({ origin: corsOrigin, credentials: true }));
}
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(require('./middleware/security'));

app.use('/api/auth', require('./middleware/rateLimit')({ max: 5, windowMs: 15 * 60 * 1000 }), require('./routes/auth'));
app.use('/api/upload', require('./routes/upload'));
app.use('/api/profil-akademi', require('./routes/profilAkademi'));
app.use('/api/sambutan', require('./routes/sambutan'));
app.use('/api/statistik', require('./routes/statistik'));
app.use('/api/misi', require('./routes/misi'));
app.use('/api/prestasi', require('./routes/prestasi'));
app.use('/api/program', require('./routes/program'));
app.use('/api/pelatih', require('./routes/pelatih'));
app.use('/api/peserta', require('./routes/peserta'));
app.use('/api/jadwal-latihan', require('./routes/jadwalLatihan'));
app.use('/api/lokasi', require('./routes/lokasi'));
app.use('/api/fasilitas', require('./routes/fasilitas'));
app.use('/api/dokumentasi', require('./routes/dokumentasi'));
app.use('/api/partnership', require('./routes/partnership'));
app.use('/api/testimonial', require('./routes/testimonial'));
app.use('/api/sosial-media', require('./routes/sosialMedia'));
app.use('/api/logo-resmi', require('./routes/logoResmi'));
app.use('/api/berita', require('./routes/berita'));

app.get('/api/health', (req, res) => res.json({ ok: true }));

// Error handler (termasuk error dari multer, mis. file terlalu besar/format salah)
app.use((err, req, res, next) => {
  console.error(err);
  const message = err.status === 429 ? err.message : 'Terjadi kesalahan server.';
  res.status(err.status || 500).json({ error: message });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend jalan di http://localhost:${PORT}`));
