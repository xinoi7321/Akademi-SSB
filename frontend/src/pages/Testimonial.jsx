import { useEffect, useState } from 'react';
import { api, fileUrl } from '../api/client';
import PageHeader from '../components/PageHeader';

export default function Testimonial() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get('/testimonial').then(setItems).catch(() => {});
  }, []);

  return (
    <div className="page-content">
      <PageHeader title="Testimonial" subtitle="Kata mereka tentang akademi kami" />
      <div className="container bg-surface2 rounded-2xl border border-line p-6 shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((t) => (
            <div className="testimonial-card" key={t.id}>
              <div className="testimonial-stars">{'★'.repeat(t.rating || 5)}{'☆'.repeat(5 - (t.rating || 5))}</div>
              <p className="testimonial-quote">&ldquo;{t.pesan}&rdquo;</p>
              <div className="testimonial-author">
                {t.foto ? (
                  <img src={fileUrl(t.foto)} alt={t.nama} className="w-10 h-10 rounded-full object-cover" />
                ) : (
                  <div className="photo-placeholder avatar w-10 h-10 text-sm">{t.nama?.[0]}</div>
                )}
                <div>
                  <p className="font-semibold text-sm">{t.nama}</p>
                  <p className="text-xs text-muted">{t.peran}</p>
                </div>
              </div>
            </div>
          ))}
          {items.length === 0 && <p>Belum ada testimonial.</p>}
        </div>
      </div>
    </div>
  );
}
