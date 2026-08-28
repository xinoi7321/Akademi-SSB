import { useEffect, useState } from 'react';
import { api, fileUrl } from '../api/client';
import PageHeader from '../components/PageHeader';

export default function Pelatih() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get('/pelatih').then(setItems).catch(() => {});
  }, []);

  return (
    <div className="page-content">
      <PageHeader title="Pelatih" subtitle="Tim pelatih berlisensi dan berpengalaman" />
      <div className="container bg-surface2 rounded-2xl border border-line p-6 shadow-sm">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map((c) => (
            <div className="coach-card" key={c.id}>
              {c.foto ? (
                <img src={fileUrl(c.foto)} alt={c.nama} />
              ) : (
                <div className="photo-placeholder avatar aspect-[4/5] rounded-none w-full h-auto">{c.nama?.[0]}</div>
              )}
              <div className="coach-card-body">
                <h3 className="font-display font-bold">{c.nama}</h3>
                <p className="text-sm text-brand font-semibold">{c.jabatan}</p>
                {c.lisensi && <p className="text-xs text-muted mt-1">Lisensi: {c.lisensi}</p>}
                {c.pengalaman && <p className="text-xs text-muted">Pengalaman: {c.pengalaman}</p>}
                {c.bio && <p className="text-sm text-muted mt-2">{c.bio}</p>}
              </div>
            </div>
          ))}
          {items.length === 0 && <p>Belum ada data pelatih.</p>}
        </div>
      </div>
    </div>
  );
}
