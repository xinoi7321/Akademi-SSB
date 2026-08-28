import { useEffect, useState } from 'react';
import { api, fileUrl } from '../api/client';
import PageHeader from '../components/PageHeader';

export default function Sambutan() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get('/sambutan').then(setData).catch(() => {});
  }, []);

  return (
    <div className="page-content">
      <PageHeader title="Sambutan Direktur" subtitle="Pesan dari pimpinan akademi" />
      <div className="container bg-surface2 rounded-2xl border border-line p-6 shadow-sm">
        <div className="sambutan-grid">
          <div className="sambutan-photo">
            {data?.foto ? (
              <img src={fileUrl(data.foto)} alt={data.nama_direktur} />
            ) : (
              <div className="photo-placeholder avatar w-32 h-32 mx-auto">{data?.nama_direktur?.[0] || 'D'}</div>
            )}
            <h3 className="mt-3 font-bold">{data?.nama_direktur}</h3>
            <p className="text-muted text-sm">{data?.jabatan}</p>
          </div>
          <div className="sambutan-text">
            <p className="whitespace-pre-wrap">{data?.teks || 'Belum ada sambutan.'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
