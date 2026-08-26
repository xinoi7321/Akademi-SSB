const express = require('express');
const pool = require('../db/pool');
const { requireAuth } = require('../middleware/auth');
const router = express.Router();

const HARI_URUTAN = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

function sortJadwal(rows) {
  return rows.sort((a, b) => {
    const ha = HARI_URUTAN.indexOf(a.hari);
    const hb = HARI_URUTAN.indexOf(b.hari);
    if (ha !== hb) return ha - hb;
    return (a.jam_mulai || '').localeCompare(b.jam_mulai || '');
  });
}

router.get('/', async (req, res) => {
  const { rows } = await pool.query(
    `SELECT j.*, p.nama AS pelatih_nama, p.foto AS pelatih_foto
     FROM jadwal_latihan j
     LEFT JOIN pelatih p ON p.id = j.pelatih_id
     ORDER BY j.urutan ASC, j.id ASC`
  );
  res.json(sortJadwal(rows));
});

router.post('/', requireAuth, async (req, res) => {
  const { kelompok_usia, hari, jam_mulai, jam_selesai, lokasi, pelatih_id, urutan } = req.body;
  const { rows } = await pool.query(
    `INSERT INTO jadwal_latihan (kelompok_usia, hari, jam_mulai, jam_selesai, lokasi, pelatih_id, urutan)
     VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
    [kelompok_usia, hari, jam_mulai || '', jam_selesai || '', lokasi || '', pelatih_id || null, urutan || 0]
  );
  res.status(201).json(rows[0]);
});

router.put('/:id', requireAuth, async (req, res) => {
  const { kelompok_usia, hari, jam_mulai, jam_selesai, lokasi, pelatih_id, urutan } = req.body;
  const { rows } = await pool.query(
    `UPDATE jadwal_latihan SET kelompok_usia=$1, hari=$2, jam_mulai=$3, jam_selesai=$4, lokasi=$5, pelatih_id=$6, urutan=$7
     WHERE id=$8 RETURNING *`,
    [kelompok_usia, hari, jam_mulai || '', jam_selesai || '', lokasi || '', pelatih_id || null, urutan || 0, req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: 'Data tidak ditemukan.' });
  res.json(rows[0]);
});

router.delete('/:id', requireAuth, async (req, res) => {
  await pool.query('DELETE FROM jadwal_latihan WHERE id=$1', [req.params.id]);
  res.status(204).end();
});

module.exports = router;
