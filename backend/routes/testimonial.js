const express = require('express');
const pool = require('../db/pool');
const { requireAuth } = require('../middleware/auth');
const router = express.Router();

router.get('/', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM testimonial ORDER BY urutan ASC, id DESC');
  res.json(rows);
});

router.post('/', requireAuth, async (req, res) => {
  const { nama, peran, foto, pesan, rating, urutan } = req.body;
  const { rows } = await pool.query(
    'INSERT INTO testimonial (nama, peran, foto, pesan, rating, urutan) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *',
    [nama, peran || '', foto || '', pesan, rating || 5, urutan || 0]
  );
  res.status(201).json(rows[0]);
});

router.put('/:id', requireAuth, async (req, res) => {
  const { nama, peran, foto, pesan, rating, urutan } = req.body;
  const { rows } = await pool.query(
    'UPDATE testimonial SET nama=$1, peran=$2, foto=$3, pesan=$4, rating=$5, urutan=$6 WHERE id=$7 RETURNING *',
    [nama, peran || '', foto || '', pesan, rating || 5, urutan || 0, req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: 'Data tidak ditemukan.' });
  res.json(rows[0]);
});

router.delete('/:id', requireAuth, async (req, res) => {
  await pool.query('DELETE FROM testimonial WHERE id=$1', [req.params.id]);
  res.status(204).end();
});

module.exports = router;
