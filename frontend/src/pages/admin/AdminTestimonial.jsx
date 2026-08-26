import { useEffect, useState } from 'react';
import { api, fileUrl } from '../../api/client';
import ImageUploadField from '../../components/ImageUploadField';

const empty = { nama: '', peran: '', foto: '', pesan: '', rating: 5, urutan: 0 };

export default function AdminTestimonial() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState('');

  function load() {
    api.get('/testimonial').then(setItems).catch(() => {});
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
      if (editingId) await api.put(`/testimonial/${editingId}`, form);
      else await api.post('/testimonial', form);
      resetForm();
      load();
      setStatus('Tersimpan.');
    } catch (err) {
      setStatus(err.message);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Hapus testimoni ini?')) return;
    await api.del(`/testimonial/${id}`);
    load();
  }

  return (
    <div>
      <h1>Testimonial</h1>
      <form onSubmit={handleSubmit} className="admin-form">
        <div className="field-row">
          <div className="field"><label>Nama</label>
            <input value={form.nama} onChange={(e) => set('nama', e.target.value)} required /></div>
          <div className="field"><label>Peran</label>
            <input value={form.peran} onChange={(e) => set('peran', e.target.value)} placeholder="mis. Orang Tua Peserta U-10" /></div>
        </div>
        <div className="field"><label>Pesan Testimoni</label>
          <textarea value={form.pesan} onChange={(e) => set('pesan', e.target.value)} required /></div>
        <div className="field"><label>Rating (1-5)</label>
          <select value={form.rating} onChange={(e) => set('rating', Number(e.target.value))}>
            {[5, 4, 3, 2, 1].map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
        <ImageUploadField label="Foto (opsional)" value={form.foto} onChange={(url) => set('foto', url)} />
        <button type="submit" className="btn">{editingId ? 'Simpan Perubahan' : 'Tambah'}</button>
        {editingId && <button type="button" className="btn btn-outline" onClick={resetForm}>Batal</button>}
        {status && <p className="hint">{status}</p>}
      </form>
      <table className="admin-table">
        <thead><tr><th>Nama</th><th>Peran</th><th>Rating</th><th></th></tr></thead>
        <tbody>
          {items.map((t) => (
            <tr key={t.id}>
              <td>{t.nama}</td>
              <td>{t.peran}</td>
              <td>{'★'.repeat(t.rating)}</td>
              <td>
                <button className="btn-link" onClick={() => edit(t)}>Ubah</button>
                <button className="btn-link danger" onClick={() => handleDelete(t.id)}>Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
