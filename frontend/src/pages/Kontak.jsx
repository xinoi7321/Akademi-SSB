import { useEffect, useState } from 'react';
import { api } from '../api/client';
import PageHeader from '../components/PageHeader';

export default function Kontak() {
  const [profil, setProfil] = useState(null);

  useEffect(() => {
    api.get('/profil-akademi').then(setProfil).catch(() => {});
  }, []);

  return (
    <div className="page-content">
      <PageHeader title="Kontak" subtitle="Hubungi kami untuk informasi pendaftaran dan lainnya" />
      <div className="container bg-surface2 rounded-2xl border border-line p-6 shadow-sm">
        <div className="bg-surface border border-line rounded-2xl p-7 shadow-sm">
          <p className="mb-2"><strong>Nama Akademi:</strong> {profil?.nama_akademi || '-'}</p>
          <p className="mb-2"><strong>Alamat:</strong> {profil?.alamat || '-'}</p>
          <p className="mb-2"><strong>Telepon:</strong> {profil?.telepon || '-'}</p>
          <p className="mb-2"><strong>Email:</strong> {profil?.email || '-'}</p>
          <p><strong>Jam Operasional:</strong> Senin - Sabtu, 15:00 - 19:00 WIB</p>
        </div>
      </div>
    </div>
  );
}
