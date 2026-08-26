import { useEffect, useState } from 'react';
import { api, fileUrl } from '../../api/client';
import ImageUploadField from '../../components/ImageUploadField';

const empty = { nama: '', foto: '', kelompok_usia: '', posisi: '', nomor_punggung: '', tahun_gabung: '', urutan: 0 };

export default function AdminPeserta() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState('');

  function load() {
    api.get('/peserta').then(setItems).catch(() => {});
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
      if (editingId) await api.put(`/peserta/${editingId}`, form);
      else await api.post('/peserta', form);
      resetForm();
      load();
      setStatus('Tersimpan.');
    } catch (err) {
      setStatus(err.message);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Hapus data peserta ini?')) return;
    await api.del(`/peserta/${id}`);
    load();
  }

  return (
    <div>
      <h1>Peserta</h1>
      <form onSubmit={handleSubmit} className="admin-form">
        <div className="field"><label>Nama Peserta</label>
          <input value={form.nama} onChange={(e) => set('nama', e.target.value)} required /></div>
        <div className="field-row">
          <div className="field"><label>Kelompok Usia</label>
            <input value={form.kelompok_usia} onChange={(e) => set('kelompok_usia', e.target.value)} placeholder="mis. U-12" /></div>
          <div className="field"><label>Posisi</label>
            <input value={form.posisi} onChange={(e) => set('posisi', e.target.value)} placeholder="mis. Penyerang" /></div>
        </div>
        <div className="field-row">
          <div className="field"><label>Nomor Punggung</label>
            <input value={form.nomor_punggung} onChange={(e) => set('nomor_punggung', e.target.value)} /></div>
          <div className="field"><label>Tahun Bergabung</label>
            <input value={form.tahun_gabung} onChange={(e) => set('tahun_gabung', e.target.value)} /></div>
        </div>
        <ImageUploadField label="Foto Peserta" value={form.foto} onChange={(url) => set('foto', url)} />
        <button type="submit" className="btn">{editingId ? 'Simpan Perubahan' : 'Tambah'}</button>
        {editingId && <button type="button" className="btn btn-outline" onClick={resetForm}>Batal</button>}
        {status && <p className="hint">{status}</p>}
      </form>
      <table className="admin-table">
        <thead><tr><th>Foto</th><th>Nama</th><th>Kelompok Usia</th><th>Posisi</th><th>No.</th><th></th></tr></thead>
        <tbody>
          {items.map((p) => (
            <tr key={p.id}>
              <td>{p.foto ? <img src={fileUrl(p.foto)} alt={p.nama} className="thumb" /> : '-'}</td>
              <td>{p.nama}</td>
              <td>{p.kelompok_usia}</td>
              <td>{p.posisi}</td>
              <td>{p.nomor_punggung}</td>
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
