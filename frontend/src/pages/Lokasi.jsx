import { useEffect, useState } from 'react';
import { api, fileUrl } from '../api/client';
import PageHeader from '../components/PageHeader';

function safeEmbedUrl(url) {
  if (!url) return undefined;
  try {
    const u = new URL(url);
    if (u.protocol === 'http:' || u.protocol === 'https:') return url;
  } catch {
    return undefined;
  }
  return undefined;
}

export default function Lokasi() {
  const [items, setItems] = useState([]);
  const [profil, setProfil] = useState(null);

  useEffect(() => {
    api.get('/lokasi').then(setItems).catch(() => {});
    api.get('/profil-akademi').then(setProfil).catch(() => {});
  }, []);

  const fallbackMaps = profil?.maps;

  return (
    <div className="page-content">
      <PageHeader title="Lokasi" subtitle="Lokasi latihan dan venue akademi kami" />
      <div className="container bg-surface2 rounded-2xl border border-line p-6 shadow-sm space-y-10">
        {items.length === 0 && fallbackMaps && (
          <div className="rounded-2xl overflow-hidden shadow-sm border border-line">
            <iframe src={safeEmbedUrl(fallbackMaps)} width="100%" height="420" style={{ border: 0 }} allowFullScreen loading="lazy" title="Lokasi Akademi" />
          </div>
        )}
        {items.map((l) => (
          <div className="bg-surface border border-line border-t-4 border-t-brand rounded-2xl overflow-hidden shadow-sm" key={l.id}>
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div>
                {l.maps_embed ? (
                  <iframe src={safeEmbedUrl(l.maps_embed)} width="100%" height="320" style={{ border: 0 }} allowFullScreen loading="lazy" title={l.nama} />
                ) : l.foto ? (
                  <img src={fileUrl(l.foto)} alt={l.nama} className="w-full h-full object-cover" />
                ) : (
                  <div className="photo-placeholder h-full">Belum ada peta/foto</div>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-display font-bold mb-1">{l.nama}</h3>
                <p className="text-muted text-sm mb-3">{l.alamat}</p>
                <p className="text-muted">{l.keterangan}</p>
              </div>
            </div>
          </div>
        ))}
        {items.length === 0 && !fallbackMaps && <p>Belum ada data lokasi.</p>}
      </div>
    </div>
  );
}
