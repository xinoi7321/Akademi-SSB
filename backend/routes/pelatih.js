const express = require('express');
const pool = require('../db/pool');
const { requireAuth } = require('../middleware/auth');
const router = express.Router();

router.get('/', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM pelatih ORDER BY urutan ASC, id ASC');
  res.json(rows);
});

router.get('/:id', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM pelatih WHERE id=$1', [req.params.id]);
  if (!rows[0]) return res.status(404).json({ error: 'Data tidak ditemukan.' });
  res.json(rows[0]);
});

router.post('/', requireAuth, async (req, res) => {
  const { nama, jabatan, lisensi, pengalaman, bio, foto, urutan } = req.body;
  const { rows } = await pool.query(
    `INSERT INTO pelatih (nama, jabatan, lisensi, pengalaman, bio, foto, urutan)
     VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
    [nama, jabatan || '', lisensi || '', pengalaman || '', bio || '', foto || '', urutan || 0]
  );
  res.status(201).json(rows[0]);
});

router.put('/:id', requireAuth, async (req, res) => {
  const { nama, jabatan, lisensi, pengalaman, bio, foto, urutan } = req.body;
  const { rows } = await pool.query(
    `UPDATE pelatih SET nama=$1, jabatan=$2, lisensi=$3, pengalaman=$4, bio=$5, foto=$6, urutan=$7
     WHERE id=$8 RETURNING *`,
    [nama, jabatan || '', lisensi || '', pengalaman || '', bio || '', foto || '', urutan || 0, req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: 'Data tidak ditemukan.' });
  res.json(rows[0]);
});

router.delete('/:id', requireAuth, async (req, res) => {
  await pool.query('DELETE FROM pelatih WHERE id=$1', [req.params.id]);
  res.status(204).end();
});

module.exports = router;
