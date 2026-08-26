const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

(async () => {
  try {
    const res = await pool.query('SELECT 1');
    console.log('Koneksi berhasil:', res.rows[0]);
  } catch (err) {
    console.error('Koneksi gagal:', err.message);
  } finally {
    await pool.end();
  }
})();
