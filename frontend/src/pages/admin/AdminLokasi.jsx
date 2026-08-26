import { useEffect, useState } from 'react';
import { api, fileUrl } from '../../api/client';
import ImageUploadField from '../../components/ImageUploadField';

const empty = { nama: '', alamat: '', maps_embed: '', foto: '', keterangan: '', urutan: 0 };

export default function AdminLokasi() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState('');

  function load() {
    api.get('/lokasi').then(setItems).catch(() => {});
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
      if (editingId) await api.put(`/lokasi/${editingId}`, form);
      else await api.post('/lokasi', form);
      resetForm();
      load();
      setStatus('Tersimpan.');
    } catch (err) {
      setStatus(err.message);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Hapus lokasi ini?')) return;
    await api.del(`/lokasi/${id}`);
    load();
  }

  return (
    <div>
      <h1>Lokasi</h1>
      <form onSubmit={handleSubmit} className="admin-form">
        <div className="field"><label>Nama Lokasi</label>
          <input value={form.nama} onChange={(e) => set('nama', e.target.value)} required /></div>
        <div className="field"><label>Alamat</label>
          <textarea value={form.alamat} onChange={(e) => set('alamat', e.target.value)} /></div>
        <div className="field"><label>Google Maps (URL embed)</label>
          <input value={form.maps_embed} onChange={(e) => set('maps_embed', e.target.value)} placeholder="https://www.google.com/maps/embed?..." /></div>
        <ImageUploadField label="Foto Lokasi (jika tidak pakai maps)" value={form.foto} onChange={(url) => set('foto', url)} />
        <div className="field"><label>Keterangan</label>
          <textarea value={form.keterangan} onChange={(e) => set('keterangan', e.target.value)} /></div>
        <button type="submit" className="btn">{editingId ? 'Simpan Perubahan' : 'Tambah'}</button>
        {editingId && <button type="button" className="btn btn-outline" onClick={resetForm}>Batal</button>}
        {status && <p className="hint">{status}</p>}
      </form>
      <table className="admin-table">
        <thead><tr><th>Nama</th><th>Alamat</th><th></th></tr></thead>
        <tbody>
          {items.map((l) => (
            <tr key={l.id}>
              <td>{l.nama}</td>
              <td>{l.alamat?.slice(0, 60)}</td>
              <td>
                <button className="btn-link" onClick={() => edit(l)}>Ubah</button>
                <button className="btn-link danger" onClick={() => handleDelete(l.id)}>Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
