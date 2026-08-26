import { useEffect, useState } from 'react';
import { api, fileUrl } from '../../api/client';
import ImageUploadField from '../../components/ImageUploadField';

const empty = { nama: '', logo: '', deskripsi: '', link: '', urutan: 0 };

export default function AdminPartnership() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState('');

  function load() {
    api.get('/partnership').then(setItems).catch(() => {});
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
      if (editingId) await api.put(`/partnership/${editingId}`, form);
      else await api.post('/partnership', form);
      resetForm();
      load();
      setStatus('Tersimpan.');
    } catch (err) {
      setStatus(err.message);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Hapus mitra ini?')) return;
    await api.del(`/partnership/${id}`);
    load();
  }

  return (
    <div>
      <h1>Partnership</h1>
      <form onSubmit={handleSubmit} className="admin-form">
        <div className="field"><label>Nama Mitra</label>
          <input value={form.nama} onChange={(e) => set('nama', e.target.value)} required /></div>
        <div className="field"><label>Deskripsi</label>
          <textarea value={form.deskripsi} onChange={(e) => set('deskripsi', e.target.value)} /></div>
        <div className="field"><label>Link Website (opsional)</label>
          <input value={form.link} onChange={(e) => set('link', e.target.value)} placeholder="https://" /></div>
        <ImageUploadField label="Logo Mitra" value={form.logo} onChange={(url) => set('logo', url)} />
        <button type="submit" className="btn">{editingId ? 'Simpan Perubahan' : 'Tambah'}</button>
        {editingId && <button type="button" className="btn btn-outline" onClick={resetForm}>Batal</button>}
        {status && <p className="hint">{status}</p>}
      </form>
      <table className="admin-table">
        <thead><tr><th>Logo</th><th>Nama</th><th></th></tr></thead>
        <tbody>
          {items.map((p) => (
            <tr key={p.id}>
              <td>{p.logo ? <img src={fileUrl(p.logo)} alt={p.nama} className="thumb" /> : '-'}</td>
              <td>{p.nama}</td>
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
