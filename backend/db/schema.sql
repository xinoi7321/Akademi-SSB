-- Skema database Akademi Sepak Bola (PostgreSQL)
-- Jalankan: psql -U postgres -d akademi_db -f db/schema.sql

CREATE TABLE IF NOT EXISTS admin_users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Identitas & profil akademi (baris tunggal, id selalu 1)
CREATE TABLE IF NOT EXISTS profil_akademi (
  id SMALLINT PRIMARY KEY DEFAULT 1,
  nama_akademi TEXT NOT NULL DEFAULT '',
  singkatan TEXT DEFAULT '',
  alamat TEXT DEFAULT '',
  telepon TEXT DEFAULT '',
  email TEXT DEFAULT '',
  logo TEXT DEFAULT '',
  visi TEXT DEFAULT '',
  sejarah TEXT DEFAULT '',
  maps TEXT DEFAULT '',
  background TEXT DEFAULT '',
  video_url TEXT DEFAULT '',
  backgrounds TEXT DEFAULT '[]',
  CONSTRAINT single_row CHECK (id = 1)
);

ALTER TABLE profil_akademi ADD COLUMN IF NOT EXISTS backgrounds TEXT DEFAULT '[]';

CREATE TABLE IF NOT EXISTS misi (
  id SERIAL PRIMARY KEY,
  teks TEXT NOT NULL,
  urutan INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS sambutan (
  id SMALLINT PRIMARY KEY DEFAULT 1,
  aktif BOOLEAN DEFAULT TRUE,
  nama_direktur TEXT DEFAULT '',
  jabatan TEXT DEFAULT 'Direktur Akademi',
  foto TEXT DEFAULT '',
  teks TEXT DEFAULT '',
  CONSTRAINT single_row_sambutan CHECK (id = 1)
);

CREATE TABLE IF NOT EXISTS statistik (
  id SERIAL PRIMARY KEY,
  label TEXT NOT NULL,
  nilai TEXT NOT NULL,
  satuan TEXT DEFAULT '',
  urutan INT DEFAULT 0
);

-- Prestasi / trofi akademi
CREATE TABLE IF NOT EXISTS prestasi (
  id SERIAL PRIMARY KEY,
  judul TEXT NOT NULL,
  nama_peserta TEXT DEFAULT '',
  deskripsi TEXT DEFAULT '',
  tingkat TEXT DEFAULT '',
  tahun TEXT DEFAULT '',
  foto TEXT DEFAULT '',
  urutan INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Program latihan (mis. Grassroots, Elite Development, Goalkeeping, dst)
CREATE TABLE IF NOT EXISTS program (
  id SERIAL PRIMARY KEY,
  nama TEXT NOT NULL,
  kelompok_usia TEXT DEFAULT '',
  deskripsi TEXT DEFAULT '',
  foto TEXT DEFAULT '',
  urutan INT DEFAULT 0
);

-- Pelatih / coach
CREATE TABLE IF NOT EXISTS pelatih (
  id SERIAL PRIMARY KEY,
  nama TEXT NOT NULL,
  jabatan TEXT DEFAULT '',
  lisensi TEXT DEFAULT '',
  pengalaman TEXT DEFAULT '',
  bio TEXT DEFAULT '',
  foto TEXT DEFAULT '',
  urutan INT DEFAULT 0
);

-- Peserta / pemain akademi
CREATE TABLE IF NOT EXISTS peserta (
  id SERIAL PRIMARY KEY,
  nama TEXT NOT NULL,
  foto TEXT DEFAULT '',
  kelompok_usia TEXT DEFAULT '',
  posisi TEXT DEFAULT '',
  nomor_punggung TEXT DEFAULT '',
  tahun_gabung TEXT DEFAULT '',
  urutan INT DEFAULT 0
);

-- Jadwal latihan
CREATE TABLE IF NOT EXISTS jadwal_latihan (
  id SERIAL PRIMARY KEY,
  kelompok_usia TEXT NOT NULL,
  hari TEXT NOT NULL,
  jam_mulai TEXT DEFAULT '',
  jam_selesai TEXT DEFAULT '',
  lokasi TEXT DEFAULT '',
  pelatih_id INT REFERENCES pelatih(id) ON DELETE SET NULL,
  urutan INT DEFAULT 0
);

-- Lokasi / venue latihan & pertandingan
CREATE TABLE IF NOT EXISTS lokasi (
  id SERIAL PRIMARY KEY,
  nama TEXT NOT NULL,
  alamat TEXT DEFAULT '',
  maps_embed TEXT DEFAULT '',
  foto TEXT DEFAULT '',
  keterangan TEXT DEFAULT '',
  urutan INT DEFAULT 0
);

-- Fasilitas
CREATE TABLE IF NOT EXISTS fasilitas (
  id SERIAL PRIMARY KEY,
  nama TEXT NOT NULL,
  deskripsi TEXT DEFAULT '',
  thumbnail TEXT DEFAULT '',
  urutan INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS fasilitas_galeri (
  id SERIAL PRIMARY KEY,
  fasilitas_id INT NOT NULL REFERENCES fasilitas(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  caption TEXT DEFAULT '',
  urutan INT DEFAULT 0
);

-- Dokumentasi kegiatan (album kegiatan akademi)
CREATE TABLE IF NOT EXISTS dokumentasi (
  id SERIAL PRIMARY KEY,
  judul TEXT NOT NULL,
  tanggal TEXT DEFAULT '',
  deskripsi TEXT DEFAULT '',
  thumbnail TEXT DEFAULT '',
  urutan INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS dokumentasi_galeri (
  id SERIAL PRIMARY KEY,
  dokumentasi_id INT NOT NULL REFERENCES dokumentasi(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  caption TEXT DEFAULT '',
  urutan INT DEFAULT 0
);

-- Partnership / sponsor / mitra
CREATE TABLE IF NOT EXISTS partnership (
  id SERIAL PRIMARY KEY,
  nama TEXT NOT NULL,
  logo TEXT DEFAULT '',
  deskripsi TEXT DEFAULT '',
  link TEXT DEFAULT '',
  urutan INT DEFAULT 0
);

-- Testimoni orang tua / peserta
CREATE TABLE IF NOT EXISTS testimonial (
  id SERIAL PRIMARY KEY,
  nama TEXT NOT NULL,
  peran TEXT DEFAULT '',
  foto TEXT DEFAULT '',
  pesan TEXT NOT NULL,
  rating INT DEFAULT 5,
  urutan INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS sosial_media (
  id SMALLINT PRIMARY KEY DEFAULT 1,
  instagram TEXT DEFAULT '',
  facebook TEXT DEFAULT '',
  youtube TEXT DEFAULT '',
  tiktok TEXT DEFAULT '',
  whatsapp TEXT DEFAULT '',
  CONSTRAINT single_row_sosmed CHECK (id = 1)
);

-- Logo Resmi akademi
CREATE TABLE IF NOT EXISTS logo_resmi (
  id SMALLINT PRIMARY KEY DEFAULT 1,
  foto TEXT DEFAULT '',
  keterangan TEXT DEFAULT '',
  CONSTRAINT single_row_logo CHECK (id = 1)
);

-- Berita / News akademi
CREATE TABLE IF NOT EXISTS berita (
  id SERIAL PRIMARY KEY,
  judul TEXT NOT NULL,
  deskripsi TEXT DEFAULT '',
  foto TEXT DEFAULT '',
  urutan INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS berita_galeri (
  id SERIAL PRIMARY KEY,
  berita_id INT NOT NULL REFERENCES berita(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  caption TEXT DEFAULT '',
  urutan INT DEFAULT 0
);

-- Baris default untuk tabel singleton supaya GET pertama tidak error
INSERT INTO profil_akademi (id) VALUES (1) ON CONFLICT (id) DO NOTHING;
INSERT INTO sambutan (id) VALUES (1) ON CONFLICT (id) DO NOTHING;
INSERT INTO sosial_media (id) VALUES (1) ON CONFLICT (id) DO NOTHING;
INSERT INTO logo_resmi (id) VALUES (1) ON CONFLICT (id) DO NOTHING;
