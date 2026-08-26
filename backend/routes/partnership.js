const express = require('express');
const pool = require('../db/pool');
const { requireAuth } = require('../middleware/auth');
const router = express.Router();

router.get('/', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM partnership ORDER BY urutan ASC, id ASC');
  res.json(rows);
});

router.post('/', requireAuth, async (req, res) => {
  const { nama, logo, deskripsi, link, urutan } = req.body;
  const { rows } = await pool.query(
    'INSERT INTO partnership (nama, logo, deskripsi, link, urutan) VALUES ($1,$2,$3,$4,$5) RETURNING *',
    [nama, logo || '', deskripsi || '', link || '', urutan || 0]
  );
  res.status(201).json(rows[0]);
});

router.put('/:id', requireAuth, async (req, res) => {
  const { nama, logo, deskripsi, link, urutan } = req.body;
  const { rows } = await pool.query(
    'UPDATE partnership SET nama=$1, logo=$2, deskripsi=$3, link=$4, urutan=$5 WHERE id=$6 RETURNING *',
    [nama, logo || '', deskripsi || '', link || '', urutan || 0, req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: 'Data tidak ditemukan.' });
  res.json(rows[0]);
});

router.delete('/:id', requireAuth, async (req, res) => {
  await pool.query('DELETE FROM partnership WHERE id=$1', [req.params.id]);
  res.status(204).end();
});

module.exports = router;
