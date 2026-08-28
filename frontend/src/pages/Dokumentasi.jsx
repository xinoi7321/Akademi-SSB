import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, fileUrl } from '../api/client';
import PageHeader from '../components/PageHeader';

export default function Dokumentasi() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get('/dokumentasi').then(setItems).catch(() => {});
  }, []);

  return (
    <div className="page-content">
      <PageHeader title="Dokumentasi Kegiatan" subtitle="Momen-momen kegiatan akademi" />
      <div className="container bg-surface2 rounded-2xl border border-line p-6 shadow-sm">
        <p className="page-lead">Klik salah satu album untuk melihat galeri fotonya.</p>
        <div className="card-grid">
          {items.map((d) => (
            <Link to={`/dokumentasi/${d.id}`} className="clickable-card" key={d.id}>
              {d.thumbnail ? (
                <img src={fileUrl(d.thumbnail)} alt={d.judul} />
              ) : (
                <div className="photo-placeholder">{d.judul}</div>
              )}
              <div className="p-4">
                <h3 className="text-base mb-1">{d.judul}</h3>
                {d.tanggal && <p className="text-sm text-muted">{d.tanggal}</p>}
              </div>
            </Link>
          ))}
          {items.length === 0 && <p>Belum ada data dokumentasi.</p>}
        </div>
      </div>
    </div>
  );
}
