import { useEffect, useState } from 'react';
import { api } from '../api/client';
import PageHeader from '../components/PageHeader';

export default function Profil() {
  const [profil, setProfil] = useState(null);
  const [misi, setMisi] = useState([]);

  useEffect(() => {
    api.get('/profil-akademi').then(setProfil).catch(() => {});
    api.get('/misi').then(setMisi).catch(() => {});
  }, []);

  return (
    <div className="page-content">
      <PageHeader title="Profil & Sejarah" subtitle="Mengenal lebih dekat akademi kami" />
      <div className="container bg-surface2 rounded-2xl border border-line p-6 shadow-sm">
        <div className="bg-surface border border-line border-t-4 border-t-brand rounded-2xl p-7 shadow-sm mb-8">
          <h2 className="text-2xl font-display font-bold mb-3">Visi</h2>
          <p className="text-muted leading-relaxed">{profil?.visi || 'Belum ada data visi.'}</p>
        </div>

        <div className="bg-surface border border-line border-t-4 border-t-brand rounded-2xl p-7 shadow-sm mb-8">
          <h2 className="text-2xl font-display font-bold mb-3">Misi</h2>
          {misi.length > 0 ? (
            <ul className="list-disc pl-5 space-y-2 text-muted">
              {misi.map((m) => <li key={m.id}>{m.teks}</li>)}
            </ul>
          ) : (
            <p className="text-muted">Belum ada data misi.</p>
          )}
        </div>

        <div className="bg-surface border border-line border-t-4 border-t-brand rounded-2xl p-7 shadow-sm">
          <h2 className="text-2xl font-display font-bold mb-3">Sejarah</h2>
          <p className="text-muted leading-relaxed whitespace-pre-wrap">{profil?.sejarah || 'Belum ada data sejarah.'}</p>
        </div>
      </div>
    </div>
  );
}
