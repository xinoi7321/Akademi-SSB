import { useEffect, useState } from 'react';
import { api, fileUrl } from '../api/client';
import PageHeader from '../components/PageHeader';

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
      <div className="container space-y-10">
        {items.length === 0 && fallbackMaps && (
          <div className="rounded-2xl overflow-hidden shadow-sm border border-slate-200">
            <iframe src={fallbackMaps} width="100%" height="420" style={{ border: 0 }} allowFullScreen loading="lazy" title="Lokasi Akademi" />
          </div>
        )}
        {items.map((l) => (
          <div className="bg-slate-100 border border-slate-200 rounded-2xl overflow-hidden shadow-sm" key={l.id}>
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div>
                {l.maps_embed ? (
                  <iframe src={l.maps_embed} width="100%" height="320" style={{ border: 0 }} allowFullScreen loading="lazy" title={l.nama} />
                ) : l.foto ? (
                  <img src={fileUrl(l.foto)} alt={l.nama} className="w-full h-full object-cover" />
                ) : (
                  <div className="photo-placeholder h-full">Belum ada peta/foto</div>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-display font-bold mb-1">{l.nama}</h3>
                <p className="text-slate-500 text-sm mb-3">{l.alamat}</p>
                <p className="text-slate-600">{l.keterangan}</p>
              </div>
            </div>
          </div>
        ))}
        {items.length === 0 && !fallbackMaps && <p>Belum ada data lokasi.</p>}
      </div>
    </div>
  );
}
