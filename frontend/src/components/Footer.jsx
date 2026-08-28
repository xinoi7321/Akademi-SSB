import { useEffect, useState } from 'react';
import { api, fileUrl } from '../api/client';

export default function Footer() {
  const [sosmed, setSosmed] = useState(null);
  const [profil, setProfil] = useState(null);

  useEffect(() => {
    api.get('/sosial-media').then(setSosmed).catch(() => {});
    api.get('/profil-akademi').then(setProfil).catch(() => {});
  }, []);

  const links = [
    { key: 'instagram', label: 'Instagram', base: 'https://instagram.com/' },
    { key: 'facebook', label: 'Facebook', base: 'https://facebook.com/' },
    { key: 'youtube', label: 'YouTube', base: 'https://youtube.com/' },
    { key: 'tiktok', label: 'TikTok', base: 'https://tiktok.com/' },
    { key: 'whatsapp', label: 'WhatsApp', base: 'https://wa.me/' },
  ];

  function href(key) {
    if (!sosmed) return '#';
    const val = (sosmed[key] || '').trim();
    if (!val) return '#';
    if (val.startsWith('http')) {
      try {
        const u = new URL(val);
        if (u.protocol === 'http:' || u.protocol === 'https:') return val;
      } catch {
        return '#';
      }
    }
    return links.find((l) => l.key === key)?.base + val;
  }

  return (
    <footer className="text-center text-white bg-brand py-10 px-4 mt-14 rounded-t-3xl">
      <div className="max-w-[1140px] mx-auto">
        {profil?.logo && (
          <img src={fileUrl(profil.logo)} alt="Logo" className="w-14 h-14 object-contain mx-auto mb-3" />
        )}
        <h3 className="font-display text-xl mb-1">{profil?.nama_akademi || 'Garuda Muda Football Academy'}</h3>
        {profil?.alamat && <p className="opacity-80 text-sm mb-1">{profil.alamat}</p>}
        <div className="flex gap-5 justify-center flex-wrap mt-4 mb-2">
          <a href="/profil" className="opacity-95 font-medium transition hover:opacity-100 hover:underline">Profil</a>
          <a href="/program" className="opacity-95 font-medium transition hover:opacity-100 hover:underline">Program Latihan</a>
          <a href="/jadwal" className="opacity-95 font-medium transition hover:opacity-100 hover:underline">Jadwal Latihan</a>
          <a href="/lokasi" className="opacity-95 font-medium transition hover:opacity-100 hover:underline">Lokasi</a>
          <a href="/kontak" className="opacity-95 font-medium transition hover:opacity-100 hover:underline">Kontak</a>
        </div>
        <div className="flex gap-4 justify-center flex-wrap mt-3 mb-2">
          {links.map((l) => (
             <a key={l.key} href={href(l.key)} target="_blank" rel="noopener noreferrer" className="opacity-90 hover:opacity-100">{l.label}</a>
          ))}
        </div>
        <p className="my-1 opacity-95">&copy; {new Date().getFullYear()} {profil?.nama_akademi || 'Garuda Muda Football Academy'}. Dikelola melalui panel admin.</p>
        <a href="/admin/login" className="inline-block mt-1 text-white bg-white/20 px-4 py-1.5 rounded-full font-semibold transition hover:bg-white/30">Login Admin</a>
      </div>
    </footer>
  );
}
