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
      <div className="container">
        <div className="bg-slate-100 border border-slate-200 rounded-2xl p-7 shadow-sm mb-8">
          <h2 className="text-2xl font-display font-bold mb-3">Visi</h2>
          <p className="text-slate-600 leading-relaxed">{profil?.visi || 'Belum ada data visi.'}</p>
        </div>

        <div className="bg-slate-100 border border-slate-200 rounded-2xl p-7 shadow-sm mb-8">
          <h2 className="text-2xl font-display font-bold mb-3">Misi</h2>
          {misi.length > 0 ? (
            <ul className="list-disc pl-5 space-y-2 text-slate-600">
              {misi.map((m) => <li key={m.id}>{m.teks}</li>)}
            </ul>
          ) : (
            <p className="text-slate-500">Belum ada data misi.</p>
          )}
        </div>

        <div className="bg-slate-100 border border-slate-200 rounded-2xl p-7 shadow-sm">
          <h2 className="text-2xl font-display font-bold mb-3">Sejarah</h2>
          <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">{profil?.sejarah || 'Belum ada data sejarah.'}</p>
        </div>
      </div>
    </div>
  );
}
