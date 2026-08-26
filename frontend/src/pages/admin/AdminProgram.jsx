import { useEffect, useState } from 'react';
import { api, fileUrl } from '../../api/client';
import ImageUploadField from '../../components/ImageUploadField';

const empty = { nama: '', kelompok_usia: '', deskripsi: '', foto: '', urutan: 0 };

export default function AdminProgram() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState('');

  function load() {
    api.get('/program').then(setItems).catch(() => {});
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
      if (editingId) await api.put(`/program/${editingId}`, form);
      else await api.post('/program', form);
      resetForm();
      load();
      setStatus('Tersimpan.');
    } catch (err) {
      setStatus(err.message);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Hapus program ini?')) return;
    await api.del(`/program/${id}`);
    load();
  }

  return (
    <div>
      <h1>Program Latihan</h1>
      <form onSubmit={handleSubmit} className="admin-form">
        <div className="field"><label>Nama Program</label>
          <input value={form.nama} onChange={(e) => set('nama', e.target.value)} required /></div>
        <div className="field"><label>Kelompok Usia</label>
          <input value={form.kelompok_usia} onChange={(e) => set('kelompok_usia', e.target.value)} placeholder="mis. U-10 s/d U-12" /></div>
        <div className="field"><label>Deskripsi</label>
          <textarea value={form.deskripsi} onChange={(e) => set('deskripsi', e.target.value)} /></div>
        <ImageUploadField label="Foto Program" value={form.foto} onChange={(url) => set('foto', url)} />
        <button type="submit" className="btn">{editingId ? 'Simpan Perubahan' : 'Tambah'}</button>
        {editingId && <button type="button" className="btn btn-outline" onClick={resetForm}>Batal</button>}
        {status && <p className="hint">{status}</p>}
      </form>
      <table className="admin-table">
        <thead><tr><th>Foto</th><th>Nama</th><th>Kelompok Usia</th><th></th></tr></thead>
        <tbody>
          {items.map((p) => (
            <tr key={p.id}>
              <td>{p.foto ? <img src={fileUrl(p.foto)} alt={p.nama} className="thumb" /> : '-'}</td>
              <td>{p.nama}</td>
              <td>{p.kelompok_usia}</td>
              <td>
                <button className="btn-link" onClick={() => edit(p)}>Ubah</button>
                <button className="btn-link danger" onClick={() => handleDelete(p.id)}>Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
