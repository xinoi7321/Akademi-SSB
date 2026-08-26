const express = require('express');
const pool = require('../db/pool');
const { requireAuth } = require('../middleware/auth');
const router = express.Router();

router.get('/', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM profil_akademi WHERE id = 1');
  res.json(rows[0]);
});

router.put('/', requireAuth, async (req, res) => {
  const { nama_akademi, singkatan, alamat, telepon, email, logo, visi, sejarah, maps, background, video_url } = req.body;
  const { rows } = await pool.query(
    `UPDATE profil_akademi SET
      nama_akademi=$1, singkatan=$2, alamat=$3, telepon=$4,
      email=$5, logo=$6, visi=$7, sejarah=$8, maps=$9, background=$10, video_url=$11
     WHERE id = 1 RETURNING *`,
    [nama_akademi, singkatan, alamat, telepon, email, logo, visi, sejarah, maps, background, video_url]
  );
  res.json(rows[0]);
});

module.exports = router;
