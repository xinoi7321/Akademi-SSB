import { useEffect, useState } from 'react';
import { api, fileUrl } from '../../api/client';
import ImageUploadField from '../../components/ImageUploadField';

const empty = { nama: '', jabatan: '', lisensi: '', pengalaman: '', bio: '', foto: '', urutan: 0 };

export default function AdminPelatih() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState('');

  function load() {
    api.get('/pelatih').then(setItems).catch(() => {});
  }
  useEffect(load, []);

  function set(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function edit(item) {
    setEditingId(item.id);
    setForm(item);
  }

  function resetForm() {
    setEditingId(null);
    setForm(empty);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('Menyimpan...');
    try {
      if (editingId) await api.put(`/pelatih/${editingId}`, form);
      else await api.post('/pelatih', form);
      resetForm();
      load();
      setStatus('Tersimpan.');
    } catch (err) {
      setStatus(err.message);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Hapus data pelatih ini?')) return;
    await api.del(`/pelatih/${id}`);
    load();
  }

  return (
    <div>
      <h1>Pelatih / Coach</h1>
      <form onSubmit={handleSubmit} className="admin-form">
        <div className="field"><label>Nama Pelatih</label>
          <input value={form.nama} onChange={(e) => set('nama', e.target.value)} required /></div>
        <div className="field-row">
          <div className="field"><label>Jabatan</label>
            <input value={form.jabatan} onChange={(e) => set('jabatan', e.target.value)} placeholder="mis. Head Coach" /></div>
          <div className="field"><label>Lisensi</label>
            <input value={form.lisensi} onChange={(e) => set('lisensi', e.target.value)} placeholder="mis. AFC A License" /></div>
        </div>
        <div className="field"><label>Pengalaman</label>
          <input value={form.pengalaman} onChange={(e) => set('pengalaman', e.target.value)} placeholder="mis. 10 tahun" /></div>
        <div className="field"><label>Bio Singkat</label>
          <textarea value={form.bio} onChange={(e) => set('bio', e.target.value)} /></div>
        <ImageUploadField label="Foto Pelatih" value={form.foto} onChange={(url) => set('foto', url)} />
        <button type="submit" className="btn">{editingId ? 'Simpan Perubahan' : 'Tambah'}</button>
        {editingId && <button type="button" className="btn btn-outline" onClick={resetForm}>Batal</button>}
        {status && <p className="hint">{status}</p>}
      </form>
      <table className="admin-table">
        <thead><tr><th>Foto</th><th>Nama</th><th>Jabatan</th><th></th></tr></thead>
        <tbody>
          {items.map((c) => (
            <tr key={c.id}>
              <td>{c.foto ? <img src={fileUrl(c.foto)} alt={c.nama} className="thumb" /> : '-'}</td>
              <td>{c.nama}</td>
              <td>{c.jabatan}</td>
              <td>
                <button className="btn-link" onClick={() => edit(c)}>Ubah</button>
                <button className="btn-link danger" onClick={() => handleDelete(c.id)}>Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
