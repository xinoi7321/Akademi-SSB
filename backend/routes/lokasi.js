const express = require('express');
const pool = require('../db/pool');
const { requireAuth } = require('../middleware/auth');
const router = express.Router();

router.get('/', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM lokasi ORDER BY urutan ASC, id ASC');
  res.json(rows);
});

router.get('/:id', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM lokasi WHERE id=$1', [req.params.id]);
  if (!rows[0]) return res.status(404).json({ error: 'Data tidak ditemukan.' });
  res.json(rows[0]);
});

router.post('/', requireAuth, async (req, res) => {
  const { nama, alamat, maps_embed, foto, keterangan, urutan } = req.body;
  const { rows } = await pool.query(
    `INSERT INTO lokasi (nama, alamat, maps_embed, foto, keterangan, urutan)
     VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
    [nama, alamat || '', maps_embed || '', foto || '', keterangan || '', urutan || 0]
  );
  res.status(201).json(rows[0]);
});

router.put('/:id', requireAuth, async (req, res) => {
  const { nama, alamat, maps_embed, foto, keterangan, urutan } = req.body;
  const { rows } = await pool.query(
    `UPDATE lokasi SET nama=$1, alamat=$2, maps_embed=$3, foto=$4, keterangan=$5, urutan=$6
     WHERE id=$7 RETURNING *`,
    [nama, alamat || '', maps_embed || '', foto || '', keterangan || '', urutan || 0, req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: 'Data tidak ditemukan.' });
  res.json(rows[0]);
});

router.delete('/:id', requireAuth, async (req, res) => {
  await pool.query('DELETE FROM lokasi WHERE id=$1', [req.params.id]);
  res.status(204).end();
});

module.exports = router;
