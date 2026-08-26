const express = require('express');
const pool = require('../db/pool');
const { requireAuth } = require('../middleware/auth');
const router = express.Router();

function parseBackgrounds(row) {
  if (!row) return row;
  if (row.backgrounds) {
    try {
      row.backgrounds = JSON.parse(row.backgrounds);
    } catch {
      row.backgrounds = [];
    }
  } else {
    row.backgrounds = [];
  }
  if (row.background && (!Array.isArray(row.backgrounds) || row.backgrounds.length === 0)) {
    row.backgrounds = [row.background];
  }
  return row;
}

router.get('/', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM profil_akademi WHERE id = 1');
  res.json(parseBackgrounds(rows[0]));
});

router.put('/', requireAuth, async (req, res) => {
  const { nama_akademi, singkatan, alamat, telepon, email, logo, visi, sejarah, maps, background, backgrounds, video_url } = req.body;
  const bgArr = Array.isArray(backgrounds) ? backgrounds.filter(Boolean) : [];
  const bgJson = JSON.stringify(bgArr);
  const bgPrimary = bgArr.length ? bgArr[0] : (background || '');
  const { rows } = await pool.query(
    `UPDATE profil_akademi SET
      nama_akademi=$1, singkatan=$2, alamat=$3, telepon=$4,
      email=$5, logo=$6, visi=$7, sejarah=$8, maps=$9, background=$10, backgrounds=$11, video_url=$12
     WHERE id = 1 RETURNING *`,
    [nama_akademi, singkatan, alamat, telepon, email, logo, visi, sejarah, maps, bgPrimary, bgJson, video_url]
  );
  res.json(parseBackgrounds(rows[0]));
});

module.exports = router;
