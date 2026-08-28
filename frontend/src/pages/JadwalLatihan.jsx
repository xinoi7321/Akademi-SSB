import { useEffect, useState } from 'react';
import { api, fileUrl } from '../api/client';
import PageHeader from '../components/PageHeader';

export default function JadwalLatihan() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get('/jadwal-latihan').then(setItems).catch(() => {});
  }, []);

  return (
    <div className="page-content">
      <PageHeader title="Jadwal Latihan" subtitle="Jadwal latihan rutin tiap kelompok usia" />
      <div className="container bg-surface2 rounded-2xl border border-line p-6 shadow-sm">
        <div className="overflow-x-auto">
          <table className="schedule-table">
            <thead>
              <tr>
                <th>Kelompok Usia</th>
                <th>Hari</th>
                <th>Jam</th>
                <th>Lokasi</th>
                <th>Pelatih</th>
              </tr>
            </thead>
            <tbody>
              {items.map((j) => (
                <tr key={j.id}>
                  <td><span className="tag-gold">{j.kelompok_usia}</span></td>
                  <td className="font-semibold">{j.hari}</td>
                  <td>{j.jam_mulai} - {j.jam_selesai}</td>
                  <td>{j.lokasi}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      {j.pelatih_foto && <img src={fileUrl(j.pelatih_foto)} alt="" className="w-7 h-7 rounded-full object-cover" />}
                      {j.pelatih_nama || '-'}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {items.length === 0 && <p className="mt-4">Belum ada jadwal latihan.</p>}
        </div>
      </div>
    </div>
  );
}
