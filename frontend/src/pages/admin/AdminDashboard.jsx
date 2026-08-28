import { NavLink } from 'react-router-dom';

export default function AdminDashboard() {
  const cards = [
    { to: '/admin/profil-akademi', label: 'Identitas & Profil', icon: '🏟️' },
    { to: '/admin/sambutan', label: 'Sambutan Direktur', icon: '👋' },
    { to: '/admin/statistik', label: 'Statistik', icon: '📊' },
    { to: '/admin/misi', label: 'Misi', icon: '📋' },
    { to: '/admin/prestasi', label: 'Prestasi', icon: '🏆' },
    { to: '/admin/program', label: 'Program Latihan', icon: '⭐' },
    { to: '/admin/pelatih', label: 'Pelatih', icon: '🧑\u200d🏫' },
    { to: '/admin/peserta', label: 'Peserta', icon: '⚽' },
    { to: '/admin/jadwal-latihan', label: 'Jadwal Latihan', icon: '🗓️' },
    { to: '/admin/lokasi', label: 'Lokasi', icon: '📍' },
    { to: '/admin/fasilitas', label: 'Fasilitas', icon: '🏋️' },
    { to: '/admin/dokumentasi', label: 'Dokumentasi', icon: '📷' },
    { to: '/admin/partnership', label: 'Partnership', icon: '🤝' },
    { to: '/admin/testimonial', label: 'Testimonial', icon: '💬' },
    { to: '/admin/berita', label: 'Berita / News', icon: '📰' },
    { to: '/admin/sosial-media', label: 'Sosial Media', icon: '📱' },
    { to: '/admin/logo-resmi', label: 'Logo Resmi', icon: '🎖️' },
  ];

  return (
    <div className="bg-surface2/50 rounded-2xl p-6">
      <h1 className="text-2xl font-display font-bold text-ink mb-1">Selamat datang di Panel Admin</h1>
      <p className="text-muted mb-6">Pilih menu di bawah untuk mengelola konten website akademi sepak bola:</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {cards.map((c) => (
          <NavLink
            key={c.to}
            to={c.to}
            className="bg-surface border border-line border-t-4 border-t-brand rounded-2xl p-6 shadow-sm hover:-translate-y-1 transition duration-300 flex flex-col items-center gap-3 text-center"
          >
            <span className="text-3xl">{c.icon}</span>
            <span className="font-semibold text-ink text-sm">{c.label}</span>
          </NavLink>
        ))}
      </div>
    </div>
  );
}
