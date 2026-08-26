const express = require('express');
const pool = require('../db/pool');
const { requireAuth } = require('../middleware/auth');
const router = express.Router();

router.get('/', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM peserta ORDER BY urutan ASC, id ASC');
  res.json(rows);
});

router.post('/', requireAuth, async (req, res) => {
  const { nama, foto, kelompok_usia, posisi, nomor_punggung, tahun_gabung, urutan } = req.body;
  const { rows } = await pool.query(
    `INSERT INTO peserta (nama, foto, kelompok_usia, posisi, nomor_punggung, tahun_gabung, urutan)
     VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
    [nama, foto || '', kelompok_usia || '', posisi || '', nomor_punggung || '', tahun_gabung || '', urutan || 0]
  );
  res.status(201).json(rows[0]);
});

router.put('/:id', requireAuth, async (req, res) => {
  const { nama, foto, kelompok_usia, posisi, nomor_punggung, tahun_gabung, urutan } = req.body;
  const { rows } = await pool.query(
    `UPDATE peserta SET nama=$1, foto=$2, kelompok_usia=$3, posisi=$4, nomor_punggung=$5, tahun_gabung=$6, urutan=$7
     WHERE id=$8 RETURNING *`,
    [nama, foto || '', kelompok_usia || '', posisi || '', nomor_punggung || '', tahun_gabung || '', urutan || 0, req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: 'Data tidak ditemukan.' });
  res.json(rows[0]);
});

router.delete('/:id', requireAuth, async (req, res) => {
  await pool.query('DELETE FROM peserta WHERE id=$1', [req.params.id]);
  res.status(204).end();
});

module.exports = router;
