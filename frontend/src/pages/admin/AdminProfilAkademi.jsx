import { useEffect, useState } from 'react';
import { api } from '../../api/client';
import ImageUploadField from '../../components/ImageUploadField';
import MultiImageUpload from '../../components/MultiImageUpload';

const empty = {
  nama_akademi: '', singkatan: '', alamat: '', telepon: '',
  email: '', logo: '', visi: '', sejarah: '', maps: '', background: '', backgrounds: [], video_url: '',
};

export default function AdminProfilAkademi() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState('');

  useEffect(() => {
    api.get('/profil-akademi').then((d) => setForm({ ...empty, ...d })).catch(() => {});
  }, []);

  function set(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function setBackgrounds(list) {
    setForm((f) => ({ ...f, backgrounds: list, background: list[0] || '' }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('Menyimpan...');
    try {
      await api.put('/profil-akademi', form);
      setStatus('Tersimpan.');
    } catch (err) {
      setStatus(err.message);
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-display font-bold text-ink mb-4">Identitas & Profil Akademi</h1>
      <form onSubmit={handleSubmit} className="admin-form">
        <div className="field"><label>Nama Akademi</label>
          <input value={form.nama_akademi} onChange={(e) => set('nama_akademi', e.target.value)} /></div>
        <div className="field"><label>Singkatan</label>
          <input value={form.singkatan} onChange={(e) => set('singkatan', e.target.value)} /></div>
        <div className="field"><label>Alamat</label>
          <textarea value={form.alamat} onChange={(e) => set('alamat', e.target.value)} /></div>
        <div className="field"><label>Telepon</label>
          <input value={form.telepon} onChange={(e) => set('telepon', e.target.value)} /></div>
        <div className="field"><label>Email</label>
          <input value={form.email} onChange={(e) => set('email', e.target.value)} /></div>
        <div className="field"><label>Google Maps (URL embed, fallback)</label>
          <input value={form.maps} onChange={(e) => set('maps', e.target.value)} placeholder="https://www.google.com/maps/embed?..." /></div>
        <div className="field"><label>Video Profil (URL, opsional)</label>
          <input value={form.video_url} onChange={(e) => set('video_url', e.target.value)} placeholder="https://youtube.com/..." /></div>
        <ImageUploadField label="Logo Akademi" value={form.logo} onChange={(url) => set('logo', url)} />
        <MultiImageUpload label="Background Hero Beranda (bisa lebih dari 1, akan berganti otomatis)" values={form.backgrounds} onChange={setBackgrounds} max={10} />
        <div className="field"><label>Visi</label>
          <textarea value={form.visi} onChange={(e) => set('visi', e.target.value)} /></div>
        <div className="field"><label>Sejarah</label>
          <textarea rows={6} value={form.sejarah} onChange={(e) => set('sejarah', e.target.value)} /></div>
        <button type="submit" className="btn">Simpan</button>
        {status && <p className="hint">{status}</p>}
      </form>
    </div>
  );
}
