# Garuda Muda Football Academy — React + Express + PostgreSQL

Website akademi sepak bola dengan struktur:
- **FE:** React (Vite) + React Router + Tailwind CSS
- **BE:** Express (Node.js)
- **DB:** PostgreSQL

Terinspirasi dari tampilan [FC Barcelona Academy](https://barcaacademy.fcbarcelona.com/en/competitions), semua konten berikut **bisa ditambah/diedit/dihapus lewat panel admin** (`/admin`), lengkap dengan upload foto:

- **Identitas & Profil Akademi** — nama, alamat, kontak, visi, sejarah, logo, background hero
- **Sambutan Direktur** — foto + teks sambutan
- **Statistik** — angka pencapaian (jumlah peserta, pelatih, trofi, dst)
- **Misi**
- **Prestasi** — trofi/pencapaian akademi & peserta
- **Program Latihan** — jenjang program per kelompok usia
- **Pelatih (Coach)** — nama, jabatan, lisensi, pengalaman, bio, foto
- **Peserta** — nama, foto, kelompok usia, posisi, nomor punggung
- **Jadwal Latihan** — hari, jam, lokasi, kelompok usia, pelatih penanggung jawab
- **Lokasi** — alamat + Google Maps embed per venue latihan
- **Fasilitas** — daftar fasilitas dengan galeri foto per item
- **Dokumentasi Kegiatan** — album kegiatan dengan galeri foto (mirip berita, tapi khusus dokumentasi)
- **Partnership** — mitra/sponsor akademi (logo, deskripsi, link)
- **Testimonial** — testimoni orang tua/peserta dengan rating bintang
- **News (Berita)** — berita terbaru akademi dengan galeri foto
- **Sosial Media & Logo Resmi**

## Login admin default

Setelah `npm run db:seed` di backend:
- URL: `/admin/login`
- Username: `admin`
- Password: `admin123`

(Bisa diganti lewat `ADMIN_DEFAULT_USERNAME` / `ADMIN_DEFAULT_PASSWORD` di `backend/.env` sebelum seed dijalankan.)

## Struktur folder

```
sekolah-website-react/
├── backend/            # Express API + koneksi PostgreSQL
│   ├── db/
│   │   ├── schema.sql      # struktur tabel (akademi sepak bola)
│   │   ├── migrate.js      # menjalankan schema.sql
│   │   ├── seed.js         # akun admin awal + contoh data akademi
│   │   └── pool.js
│   ├── middleware/
│   │   ├── auth.js         # verifikasi JWT admin
│   │   └── upload.js       # multer, upload foto ke /uploads
│   ├── routes/              # satu file per entitas (pelatih, peserta, jadwal-latihan, dst)
│   ├── uploads/              # foto yang diupload tersimpan di sini
│   └── server.js
└── frontend/            # React (Vite)
    └── src/
        ├── api/client.js    # semua pemanggilan API lewat sini
        ├── components/      # Navbar, Footer, PageHeader, ImageUploadField, dll
        ├── pages/            # halaman publik
        └── pages/admin/      # halaman CRUD admin
```

## Cara menjalankan

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env   # sesuaikan DATABASE_URL, JWT_SECRET, dst
createdb akademi_db     # atau buat database Postgres dengan nama lain (samakan dgn .env)
npm run db:migrate      # membuat tabel
npm run db:seed         # membuat admin default + contoh data akademi
npm run dev              # jalan di http://localhost:4000
```

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env     # VITE_API_URL default http://localhost:4000
npm run dev                # jalan di http://localhost:5173
```

Buka `http://localhost:5173` untuk situs publik dan `http://localhost:5173/admin/login` untuk panel admin.

## Catatan pengembangan lanjutan

- Semua entitas mengikuti pola CRUD generik yang sama (list + form + upload foto), jadi menambah menu/konten baru tinggal: 1 tabel di `schema.sql`, 1 file route di `backend/routes`, 1 halaman publik + 1 halaman admin di frontend, lalu daftarkan di `server.js` dan `App.jsx`.
- Entitas dengan galeri foto (Fasilitas, Dokumentasi, Berita) memakai sub-tabel `*_galeri` dan endpoint `POST /:id/galeri` serta `DELETE /galeri/:galeriId`.
- Jadwal Latihan menyimpan referensi opsional ke Pelatih (`pelatih_id`) sehingga jadwal otomatis menampilkan nama & foto pelatih penanggung jawab.
