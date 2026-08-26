import { useEffect, useState } from 'react';
import { api } from '../../api/client';

const empty = { kelompok_usia: '', hari: 'Senin', jam_mulai: '', jam_selesai: '', lokasi: '', pelatih_id: '', urutan: 0 };
const HARI = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

export default function AdminJadwalLatihan() {
  const [items, setItems] = useState([]);
  const [pelatihList, setPelatihList] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState('');

  function load() {
    api.get('/jadwal-latihan').then(setItems).catch(() => {});
    api.get('/pelatih').then(setPelatihList).catch(() => {});
  }
  useEffect(load, []);

  function set(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function edit(item) {
    setEditingId(item.id);
    setForm({ ...empty, ...item, pelatih_id: item.pelatih_id || '' });
  }

  function resetForm() {
    setEditingId(null);
    setForm(empty);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('Menyimpan...');
    try {
      const payload = { ...form, pelatih_id: form.pelatih_id || null };
      if (editingId) await api.put(`/jadwal-latihan/${editingId}`, payload);
      else await api.post('/jadwal-latihan', payload);
      resetForm();
      load();
      setStatus('Tersimpan.');
    } catch (err) {
      setStatus(err.message);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Hapus jadwal ini?')) return;
    await api.del(`/jadwal-latihan/${id}`);
    load();
  }

  return (
    <div>
      <h1>Jadwal Latihan</h1>
      <form onSubmit={handleSubmit} className="admin-form">
        <div className="field-row">
          <div className="field"><label>Kelompok Usia</label>
            <input value={form.kelompok_usia} onChange={(e) => set('kelompok_usia', e.target.value)} placeholder="mis. U-12" required /></div>
          <div className="field"><label>Hari</label>
            <select value={form.hari} onChange={(e) => set('hari', e.target.value)}>
              {HARI.map((h) => <option key={h} value={h}>{h}</option>)}
            </select>
          </div>
        </div>
        <div className="field-row">
          <div className="field"><label>Jam Mulai</label>
            <input type="time" value={form.jam_mulai} onChange={(e) => set('jam_mulai', e.target.value)} /></div>
          <div className="field"><label>Jam Selesai</label>
            <input type="time" value={form.jam_selesai} onChange={(e) => set('jam_selesai', e.target.value)} /></div>
        </div>
        <div className="field"><label>Lokasi</label>
          <input value={form.lokasi} onChange={(e) => set('lokasi', e.target.value)} placeholder="mis. Lapangan A" /></div>
        <div className="field"><label>Pelatih</label>
          <select value={form.pelatih_id} onChange={(e) => set('pelatih_id', e.target.value)}>
            <option value="">- Pilih Pelatih -</option>
            {pelatihList.map((p) => <option key={p.id} value={p.id}>{p.nama}</option>)}
          </select>
        </div>
        <button type="submit" className="btn">{editingId ? 'Simpan Perubahan' : 'Tambah'}</button>
        {editingId && <button type="button" className="btn btn-outline" onClick={resetForm}>Batal</button>}
        {status && <p className="hint">{status}</p>}
      </form>
      <table className="admin-table">
        <thead><tr><th>Kelompok</th><th>Hari</th><th>Jam</th><th>Lokasi</th><th>Pelatih</th><th></th></tr></thead>
        <tbody>
          {items.map((j) => (
            <tr key={j.id}>
              <td>{j.kelompok_usia}</td>
              <td>{j.hari}</td>
              <td>{j.jam_mulai} - {j.jam_selesai}</td>
              <td>{j.lokasi}</td>
              <td>{j.pelatih_nama || '-'}</td>
              <td>
                <button className="btn-link" onClick={() => edit(j)}>Ubah</button>
                <button className="btn-link danger" onClick={() => handleDelete(j.id)}>Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
