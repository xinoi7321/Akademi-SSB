import { useEffect, useState } from 'react';
import { api, fileUrl } from '../api/client';
import PageHeader from '../components/PageHeader';

export default function Program() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get('/program').then(setItems).catch(() => {});
  }, []);

  return (
    <div className="page-content">
      <PageHeader title="Program Latihan" subtitle="Jenjang pengembangan pemain sesuai kelompok usia" />
      <div className="container bg-surface2 rounded-2xl border border-line p-6 shadow-sm">
        <div className="card-grid">
          {items.map((p) => (
            <div className="program-card" key={p.id}>
              {p.foto ? (
                <img src={fileUrl(p.foto)} alt={p.nama} />
              ) : (
                <div className="photo-placeholder">{p.nama}</div>
              )}
              <div className="program-card-body">
                {p.kelompok_usia && <span className="tag-gold mb-2 w-fit">{p.kelompok_usia}</span>}
                <h3 className="text-lg font-display font-bold mt-2 mb-1">{p.nama}</h3>
                <p className="text-sm text-muted">{p.deskripsi}</p>
              </div>
            </div>
          ))}
          {items.length === 0 && <p>Belum ada data program latihan.</p>}
        </div>
      </div>
    </div>
  );
}
