import { useEffect, useState } from 'react';
import { api, fileUrl } from '../api/client';
import PageHeader from '../components/PageHeader';

function safeExternalUrl(url) {
  if (!url) return undefined;
  try {
    const u = new URL(url);
    if (u.protocol === 'http:' || u.protocol === 'https:') return url;
  } catch {
    return undefined;
  }
  return undefined;
}

export default function Partnership() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get('/partnership').then(setItems).catch(() => {});
  }, []);

  return (
    <div className="page-content">
      <PageHeader title="Partnership" subtitle="Mitra resmi yang mendukung akademi kami" />
      <div className="container bg-surface2 rounded-2xl border border-line p-6 shadow-sm">
        <div className="partner-grid">
          {items.map((p) => (
            <a href={safeExternalUrl(p.link)} target={p.link ? '_blank' : undefined} rel="noopener noreferrer" className="partner-card" key={p.id}>
              {p.logo ? (
                <img src={fileUrl(p.logo)} alt={p.nama} />
              ) : (
                <div className="photo-placeholder avatar">{p.nama?.[0]}</div>
              )}
              <h3 className="font-semibold text-sm">{p.nama}</h3>
              {p.deskripsi && <p className="text-xs text-muted">{p.deskripsi}</p>}
            </a>
          ))}
          {items.length === 0 && <p>Belum ada data partnership.</p>}
        </div>
      </div>
    </div>
  );
}
