import { useEffect, useState } from 'react';
import { api, fileUrl } from '../api/client';
import PageHeader from '../components/PageHeader';

export default function Partnership() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get('/partnership').then(setItems).catch(() => {});
  }, []);

  return (
    <div className="page-content">
      <PageHeader title="Partnership" subtitle="Mitra resmi yang mendukung akademi kami" />
      <div className="container">
        <div className="partner-grid">
          {items.map((p) => (
            <a href={p.link || undefined} target={p.link ? '_blank' : undefined} rel="noreferrer" className="partner-card" key={p.id}>
              {p.logo ? (
                <img src={fileUrl(p.logo)} alt={p.nama} />
              ) : (
                <div className="photo-placeholder avatar">{p.nama?.[0]}</div>
              )}
              <h3 className="font-semibold text-sm">{p.nama}</h3>
              {p.deskripsi && <p className="text-xs text-slate-500">{p.deskripsi}</p>}
            </a>
          ))}
          {items.length === 0 && <p>Belum ada data partnership.</p>}
        </div>
      </div>
    </div>
  );
}
