const bcrypt = require('bcryptjs');
const pool = require('./pool');
require('dotenv').config();

async function seed() {
  const username = process.env.ADMIN_DEFAULT_USERNAME || 'admin';
  const password = process.env.ADMIN_DEFAULT_PASSWORD || 'admin123';
  const hash = await bcrypt.hash(password, 10);

  console.log('Step 1: admin_users');
  await pool.query('INSERT INTO admin_users (username, password_hash) VALUES ($1, $2) ON CONFLICT (username) DO NOTHING', [username, hash]);

  console.log('Step 2: profil_akademi');
  await pool.query(`UPDATE profil_akademi SET nama_akademi = COALESCE(NULLIF(nama_akademi, ''), 'Garuda Muda Football Academy'), singkatan = COALESCE(NULLIF(singkatan, ''), 'GMFA'), alamat = COALESCE(NULLIF(alamat, ''), 'Jl. Raya Stadion No. 88, Jakarta Selatan'), telepon = COALESCE(NULLIF(telepon, ''), '(021) 555-0188'), email = COALESCE(NULLIF(email, ''), 'info@gmfa-academy.id'), visi = COALESCE(NULLIF(visi, ''), 'Menjadi akademi sepak bola terdepan yang mencetak pemain muda berkarakter, berprestasi, dan siap berkompetisi di level nasional maupun internasional.'), sejarah = COALESCE(NULLIF(sejarah, ''), 'Garuda Muda Football Academy didirikan pada tahun 2015 oleh sekelompok mantan pemain profesional dengan visi mengembangkan talenta muda Indonesia melalui metode pelatihan modern bertaraf internasional. Kini GMFA telah meluluskan ratusan pemain yang berkarier di klub-klub akademi maupun kompetisi usia muda nasional.'), maps = COALESCE(NULLIF(maps, ''), 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.987!2d106.822!3d-6.229!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTMnNDQuNCJTIDEwNsKwNDknMTkuMiJF!5e0!3m2!1sid!2sid') WHERE id = 1`);

  console.log('Step 3: sambutan');
  await pool.query(`UPDATE sambutan SET nama_direktur = COALESCE(NULLIF(nama_direktur, ''), 'Coach Bambang Wirawan'), jabatan = COALESCE(NULLIF(jabatan, ''), 'Direktur Teknik & Pendiri Akademi'), teks = COALESCE(NULLIF(teks, ''), 'Selamat datang di Garuda Muda Football Academy. Kami percaya setiap anak memiliki potensi untuk menjadi pemain hebat, bukan hanya dari sisi teknik namun juga karakter, disiplin, dan semangat juang. Bersama tim pelatih berlisensi dan fasilitas standar internasional, kami siap mendampingi perjalanan si kecil menuju mimpi mereka di dunia sepak bola.') WHERE id = 1`);

  console.log('Step 4: misi');
  const misiList = [
    'Membangun fondasi teknik dasar sepak bola yang kuat sejak usia dini.',
    'Mengembangkan karakter disiplin, sportivitas, dan kerja sama tim.',
    'Menyediakan jenjang latihan terstruktur dari level grassroots hingga elite.',
    'Membuka jalur ke klub profesional dan kompetisi usia muda tingkat nasional.',
  ];
  for (let i = 0; i < misiList.length; i++) {
    await pool.query('INSERT INTO misi (teks, urutan) SELECT $1,$2 WHERE NOT EXISTS (SELECT 1 FROM misi WHERE teks=$1)', [misiList[i], i]);
  }

  console.log('Step 5: statistik');
  const statistikList = [
    ['Peserta Aktif', '350+', 'Pemain'],
    ['Pelatih Berlisensi', '18', 'Coach'],
    ['Tahun Berdiri', '2015', ''],
    ['Trofi Diraih', '42', 'Trofi'],
  ];
  for (let i = 0; i < statistikList.length; i++) {
    const [label, nilai, satuan] = statistikList[i];
    await pool.query('INSERT INTO statistik (label, nilai, satuan, urutan) SELECT $1,$2,$3,$4 WHERE NOT EXISTS (SELECT 1 FROM statistik WHERE label=$1)', [label, nilai, satuan, i]);
  }

  console.log('Step 6: program');
  const programList = [
    ['Grassroots Development', 'U-6 s/d U-8', 'Pengenalan dasar sepak bola melalui permainan yang menyenangkan untuk membangun kecintaan pada olahraga.'],
    ['Foundation Program', 'U-9 s/d U-11', 'Penguatan teknik dasar: passing, dribbling, dan ball control dengan intensitas latihan terstruktur.'],
    ['Development Program', 'U-12 s/d U-14', 'Pengembangan taktik, posisi bermain, dan pemahaman pola permainan tim.'],
    ['Elite Performance', 'U-15 s/d U-18', 'Program intensif untuk pemain berbakat menuju jenjang akademi klub profesional.'],
    ['Goalkeeping Program', 'Semua usia', 'Pelatihan khusus penjaga gawang dengan pelatih spesialis kiper.'],
  ];
  for (let i = 0; i < programList.length; i++) {
    const [nama, ku, desk] = programList[i];
    await pool.query('INSERT INTO program (nama, kelompok_usia, deskripsi, urutan) SELECT $1,$2,$3,$4 WHERE NOT EXISTS (SELECT 1 FROM program WHERE nama=$1)', [nama, ku, desk, i]);
  }

  console.log('Step 7: pelatih');
  const pelatihList = [
    ['Bambang Wirawan', 'Head Coach', 'AFC Pro License', '15 tahun', 'Mantan pemain Timnas U-23, kini memimpin filosofi pelatihan GMFA.'],
    ['Andi Prasetyo', 'Assistant Coach', 'AFC A License', '10 tahun', 'Spesialis pengembangan teknik dasar untuk kelompok usia muda.'],
    ['Rizal Maulana', 'Goalkeeping Coach', 'AFC Goalkeeping License', '8 tahun', 'Melatih kiper-kiper muda dengan metode refleks dan positioning modern.'],
    ['Dedi Kurniawan', 'Fitness Coach', 'Sport Science Certified', '7 tahun', 'Menangani program kebugaran dan pencegahan cedera pemain.'],
  ];
  for (let i = 0; i < pelatihList.length; i++) {
    const [nama, jabatan, lisensi, pengalaman, bio] = pelatihList[i];
    await pool.query('INSERT INTO pelatih (nama, jabatan, lisensi, pengalaman, bio, urutan) SELECT $1,$2,$3,$4,$5,$6 WHERE NOT EXISTS (SELECT 1 FROM pelatih WHERE nama=$1)', [nama, jabatan, lisensi, pengalaman, bio, i]);
  }

  console.log('Step 8: peserta');
  const pesertaList = [
    ['Rafael Putra Ananda', 'U-12', 'Penyerang', '9', '2021'],
    ['Fikri Ramadhan', 'U-12', 'Gelandang', '8', '2022'],
    ['Kevin Aditya Wijaya', 'U-14', 'Bek', '4', '2020'],
    ['Naufal Hakim', 'U-14', 'Kiper', '1', '2021'],
    ['Bima Satria Nugraha', 'U-10', 'Gelandang', '10', '2023'],
    ['Arka Wibisono', 'U-16', 'Penyerang', '11', '2019'],
  ];
  for (let i = 0; i < pesertaList.length; i++) {
    const [nama, ku, posisi, no, tahun] = pesertaList[i];
    await pool.query('INSERT INTO peserta (nama, foto, kelompok_usia, posisi, nomor_punggung, tahun_gabung, urutan) SELECT $1,$2,$3,$4,$5,$6,$7 WHERE NOT EXISTS (SELECT 1 FROM peserta WHERE nama=$1)', [nama, '', ku, posisi, no, tahun, i]);
  }

  console.log('Step 9: jadwal');
  const { rows: pelatihRows } = await pool.query('SELECT id, nama FROM pelatih ORDER BY id ASC');
  const findPelatih = (nama) => pelatihRows.find((p) => p.nama === nama)?.id || null;

  const jadwalList = [
    ['U-10', 'Senin', '15:30', '17:00', 'Lapangan A - GMFA Training Center', 'Andi Prasetyo'],
    ['U-10', 'Rabu', '15:30', '17:00', 'Lapangan A - GMFA Training Center', 'Andi Prasetyo'],
    ['U-12', 'Selasa', '15:30', '17:30', 'Lapangan B - GMFA Training Center', 'Bambang Wirawan'],
    ['U-12', 'Kamis', '15:30', '17:30', 'Lapangan B - GMFA Training Center', 'Bambang Wirawan'],
    ['U-14', 'Selasa', '16:00', '18:00', 'Lapangan Utama - GMFA Training Center', 'Bambang Wirawan'],
    ['U-14', 'Jumat', '16:00', '18:00', 'Lapangan Utama - GMFA Training Center', 'Bambang Wirawan'],
    ['U-16', 'Senin', '16:30', '18:30', 'Lapangan Utama - GMFA Training Center', 'Rizal Maulana'],
    ['U-16', 'Kamis', '16:30', '18:30', 'Lapangan Utama - GMFA Training Center', 'Rizal Maulana'],
    ['Semua Usia', 'Sabtu', '08:00', '10:00', 'Lapangan Utama - GMFA Training Center', 'Dedi Kurniawan'],
  ];
  for (let i = 0; i < jadwalList.length; i++) {
    const [ku, hari, jm, js, lok, coachNama] = jadwalList[i];
    const exists = await pool.query('SELECT 1 FROM jadwal_latihan WHERE kelompok_usia=$1 AND hari=$2 AND jam_mulai=$3', [ku, hari, jm]);
    if (exists.rows.length === 0) {
      await pool.query('INSERT INTO jadwal_latihan (kelompok_usia, hari, jam_mulai, jam_selesai, lokasi, pelatih_id, urutan) VALUES ($1,$2,$3,$4,$5,$6,$7)', [ku, hari, jm, js, lok, findPelatih(coachNama), i]);
    }
  }

  console.log('Step 10: lokasi');
  const lokasiList = [
    ['GMFA Training Center - Lapangan Utama', 'Jl. Raya Stadion No. 88, Jakarta Selatan', 'Lapangan rumput sintetis standar FIFA untuk latihan harian dan pertandingan persahabatan.'],
    ['GMFA Indoor Futsal Arena', 'Jl. Kemuning Raya No. 12, Jakarta Selatan', 'Lapangan indoor untuk latihan teknik saat musim hujan dan sesi futsal.'],
  ];
  for (let i = 0; i < lokasiList.length; i++) {
    const [nama, alamat, ket] = lokasiList[i];
    await pool.query('INSERT INTO lokasi (nama, alamat, keterangan, urutan) SELECT $1,$2,$3,$4 WHERE NOT EXISTS (SELECT 1 FROM lokasi WHERE nama=$1)', [nama, alamat, ket, i]);
  }

  console.log('Step 11: fasilitas');
  const fasilitasList = [
    ['Lapangan Rumput Sintetis', 'Lapangan standar FIFA dengan pencahayaan malam hari untuk latihan sore.'],
    ['Ruang Ganti & Loker', 'Fasilitas ruang ganti bersih dan nyaman lengkap dengan loker pribadi.'],
    ['Gym & Fitness Center', 'Ruang latihan fisik untuk program kekuatan dan kebugaran pemain remaja.'],
    ['Klinik Fisioterapi', 'Layanan penanganan cedera dan pemulihan pemain oleh tenaga medis olahraga.'],
  ];
  for (let i = 0; i < fasilitasList.length; i++) {
    const [nama, desk] = fasilitasList[i];
    await pool.query('INSERT INTO fasilitas (nama, deskripsi, urutan) SELECT $1,$2,$3 WHERE NOT EXISTS (SELECT 1 FROM fasilitas WHERE nama=$1)', [nama, desk, i]);
  }

  console.log('Step 12: dokumentasi');
  const dokumentasiList = [
    ['Turnamen Antar Akademi U-12 2025', '2025-03-14', 'Dokumentasi keseruan tim U-12 GMFA berlaga di turnamen antar akademi se-Jabodetabek.'],
    ['Training Camp Liburan Sekolah', '2025-06-20', 'Kegiatan training camp intensif selama libur sekolah untuk seluruh kelompok usia.'],
    ['Kunjungan Pelatih Internasional', '2025-01-10', 'Sesi coaching clinic bersama pelatih tamu dari akademi mitra luar negeri.'],
  ];
  for (let i = 0; i < dokumentasiList.length; i++) {
    const [judul, tgl, desk] = dokumentasiList[i];
    await pool.query('INSERT INTO dokumentasi (judul, tanggal, deskripsi, urutan) SELECT $1,$2,$3,$4 WHERE NOT EXISTS (SELECT 1 FROM dokumentasi WHERE judul=$1)', [judul, tgl, desk, i]);
  }

  console.log('Step 13: partnership');
  const partnershipList = [
    ['SportsFit Indonesia', 'Penyedia perlengkapan dan apparel latihan resmi akademi.'],
    ['Klinik Olahraga Sehat Prima', 'Mitra layanan kesehatan dan fisioterapi untuk seluruh peserta.'],
    ['Bank Nusantara', 'Mitra program beasiswa bagi peserta berprestasi.'],
  ];
  for (let i = 0; i < partnershipList.length; i++) {
    const [nama, desk] = partnershipList[i];
    await pool.query('INSERT INTO partnership (nama, deskripsi, urutan) SELECT $1,$2,$3 WHERE NOT EXISTS (SELECT 1 FROM partnership WHERE nama=$1)', [nama, desk, i]);
  }

  console.log('Step 14: testimonial');
  const testimonialList = [
    ['Ibu Sarah Wijaya', 'Orang Tua Peserta U-10', 'Anak saya jadi lebih disiplin dan percaya diri sejak bergabung di GMFA. Pelatihnya sangat sabar dan komunikatif.', 5],
    ['Bapak Hendra Gunawan', 'Orang Tua Peserta U-14', 'Fasilitas lengkap dan program latihannya terstruktur. Terlihat jelas perkembangan teknik anak saya tiap bulan.', 5],
    ['Rafael Putra Ananda', 'Peserta U-12', 'Latihan di sini seru banget, aku belajar banyak trik baru dan punya banyak teman.', 5],
  ];
  for (let i = 0; i < testimonialList.length; i++) {
    const [nama, peran, pesan, rating] = testimonialList[i];
    await pool.query('INSERT INTO testimonial (nama, peran, pesan, rating, urutan) SELECT $1,$2,$3,$4,$5 WHERE NOT EXISTS (SELECT 1 FROM testimonial WHERE nama=$1 AND pesan=$3)', [nama, peran, pesan, rating, i]);
  }

  console.log('Step 15: berita');
  const beritaList = [
    ['GMFA Juara 1 Turnamen Piala Wali Kota U-14', 'Tim U-14 Garuda Muda Football Academy berhasil menjadi juara pada turnamen Piala Wali Kota kategori usia 14 tahun setelah mengalahkan tim tuan rumah di partai final.'],
    ['Pendaftaran Gelombang Baru Dibuka', 'GMFA membuka pendaftaran peserta baru untuk seluruh kelompok usia mulai bulan depan. Kuota terbatas, segera daftarkan putra-putri Anda.'],
    ['Coaching Clinic Bersama Pelatih Asing', 'Akademi mengadakan sesi coaching clinic eksklusif bersama pelatih tamu untuk berbagi metode latihan modern kepada seluruh peserta.'],
  ];
  for (let i = 0; i < beritaList.length; i++) {
    const [judul, desk] = beritaList[i];
    await pool.query('INSERT INTO berita (judul, deskripsi, urutan) SELECT $1,$2,$3 WHERE NOT EXISTS (SELECT 1 FROM berita WHERE judul=$1)', [judul, desk, i]);
  }

  console.log('Step 16: prestasi');
  const prestasiList = [
    ['Juara 1 Piala Wali Kota U-14 2025', 'Tim U-14', 'Regional', '2025'],
    ['Juara 2 Liga Akademi Jabodetabek U-12', 'Tim U-12', 'Regional', '2024'],
    ['Best Player Turnamen Grassroots Cup', 'Bima Satria Nugraha', 'Nasional', '2024'],
  ];
  for (let i = 0; i < prestasiList.length; i++) {
    const [judul, peserta, tingkat, tahun] = prestasiList[i];
    await pool.query('INSERT INTO prestasi (judul, nama_peserta, tingkat, tahun, urutan) SELECT $1,$2,$3,$4,$5 WHERE NOT EXISTS (SELECT 1 FROM prestasi WHERE judul=$1)', [judul, peserta, tingkat, tahun, i]);
  }

  console.log('Seed selesai. Login admin -> username: ' + username + ', password: ' + password);
  await pool.end();
}

seed().catch((err) => {
  console.error('Seed gagal di langkah terakhir:', err.message);
  console.error(err.stack);
  process.exit(1);
});
