const express = require('express');
const pool = require('../db/pool');
const { requireAuth } = require('../middleware/auth');
const router = express.Router();

async function attachGaleri(items) {
  const ids = items.map((i) => i.id);
  if (ids.length === 0) return items;
  const { rows: galeri } = await pool.query(
    'SELECT * FROM dokumentasi_galeri WHERE dokumentasi_id = ANY($1::int[]) ORDER BY urutan ASC, id ASC',
    [ids]
  );
  const grouped = {};
  galeri.forEach((g) => {
    if (!grouped[g.dokumentasi_id]) grouped[g.dokumentasi_id] = [];
    grouped[g.dokumentasi_id].push(g);
  });
  return items.map((i) => ({ ...i, galeri: grouped[i.id] || [] }));
}

router.get('/', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM dokumentasi ORDER BY urutan ASC, id DESC');
  const items = await attachGaleri(rows);
  res.json(items);
});

router.get('/:id', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM dokumentasi WHERE id=$1', [req.params.id]);
  if (!rows[0]) return res.status(404).json({ error: 'Data tidak ditemukan.' });
  const items = await attachGaleri([rows[0]]);
  res.json(items[0]);
});

router.post('/', requireAuth, async (req, res) => {
  const { judul, tanggal, deskripsi, thumbnail, urutan } = req.body;
  const { rows } = await pool.query(
    'INSERT INTO dokumentasi (judul, tanggal, deskripsi, thumbnail, urutan) VALUES ($1,$2,$3,$4,$5) RETURNING *',
    [judul, tanggal || '', deskripsi || '', thumbnail || '', urutan || 0]
  );
  res.status(201).json(rows[0]);
});

router.put('/:id', requireAuth, async (req, res) => {
  const { judul, tanggal, deskripsi, thumbnail, urutan } = req.body;
  const { rows } = await pool.query(
    'UPDATE dokumentasi SET judul=$1, tanggal=$2, deskripsi=$3, thumbnail=$4, urutan=$5 WHERE id=$6 RETURNING *',
    [judul, tanggal || '', deskripsi || '', thumbnail || '', urutan || 0, req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: 'Data tidak ditemukan.' });
  res.json(rows[0]);
});

router.delete('/:id', requireAuth, async (req, res) => {
  await pool.query('DELETE FROM dokumentasi WHERE id=$1', [req.params.id]);
  res.status(204).end();
});

router.post('/:id/galeri', requireAuth, async (req, res) => {
  const { url, caption, urutan } = req.body;
  const { rows } = await pool.query(
    'INSERT INTO dokumentasi_galeri (dokumentasi_id, url, caption, urutan) VALUES ($1,$2,$3,$4) RETURNING *',
    [req.params.id, url, caption || '', urutan || 0]
  );
  res.status(201).json(rows[0]);
});

router.delete('/galeri/:galeriId', requireAuth, async (req, res) => {
  await pool.query('DELETE FROM dokumentasi_galeri WHERE id=$1', [req.params.galeriId]);
  res.status(204).end();
});

module.exports = router;
