import { useEffect, useState, useMemo } from 'react';
import { api, fileUrl } from '../api/client';
import PageHeader from '../components/PageHeader';

export default function Peserta() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('Semua');

  useEffect(() => {
    api.get('/peserta').then(setItems).catch(() => {});
  }, []);

  const kelompokList = useMemo(() => {
    const set = new Set(items.map((p) => p.kelompok_usia).filter(Boolean));
    return ['Semua', ...Array.from(set).sort()];
  }, [items]);

  const filtered = filter === 'Semua' ? items : items.filter((p) => p.kelompok_usia === filter);

  return (
    <div className="page-content">
      <PageHeader title="Peserta" subtitle="Daftar pemain muda akademi kami" />
      <div className="container bg-surface2 rounded-2xl border border-line p-6 shadow-sm">
        {kelompokList.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {kelompokList.map((k) => (
              <button
                key={k}
                onClick={() => setFilter(k)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition ${
                  filter === k ? 'bg-brand text-white' : 'bg-surface border border-line text-muted hover:bg-surface'
                }`}
              >
                {k}
              </button>
            ))}
          </div>
        )}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map((p) => (
            <div className="player-card relative" key={p.id}>
              <div className="relative">
                {p.foto ? (
                  <img src={fileUrl(p.foto)} alt={p.nama} className="player-photo" />
                ) : (
                  <div className="photo-placeholder aspect-square">{p.nama}</div>
                )}
                {p.nomor_punggung && <span className="player-number">{p.nomor_punggung}</span>}
              </div>
              <div className="player-card-body">
                <h3 className="font-display font-bold text-base">{p.nama}</h3>
                <div className="flex flex-wrap gap-1.5 justify-center mt-2">
                  {p.kelompok_usia && <span className="tag">{p.kelompok_usia}</span>}
                  {p.posisi && <span className="tag-gold">{p.posisi}</span>}
                </div>
              </div>
            </div>
          ))}
          {filtered.length === 0 && <p>Belum ada data peserta.</p>}
        </div>
      </div>
    </div>
  );
}
