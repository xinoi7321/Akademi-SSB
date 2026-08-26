import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { api, fileUrl } from '../api/client';

const menu = [
  { to: '/', label: 'Beranda', end: true },
  {
    label: 'Tentang',
    children: [
      { to: '/profil', label: 'Profil & Sejarah' },
      { to: '/sambutan', label: 'Sambutan Direktur' },
      { to: '/prestasi', label: 'Prestasi' },
    ],
  },
  {
    label: 'Akademi',
    children: [
      { to: '/program', label: 'Program Latihan' },
      { to: '/pelatih', label: 'Pelatih' },
      { to: '/jadwal', label: 'Jadwal Latihan' },
      { to: '/fasilitas', label: 'Fasilitas' },
      { to: '/lokasi', label: 'Lokasi' },
    ],
  },
  {
    label: 'Komunitas',
    children: [
      { to: '/peserta', label: 'Peserta' },
      { to: '/dokumentasi', label: 'Dokumentasi' },
      { to: '/partnership', label: 'Partnership' },
      { to: '/testimonial', label: 'Testimonial' },
      { to: '/berita', label: 'News' },
    ],
  },
  { to: '/kontak', label: 'Kontak' },
];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const [profil, setProfil] = useState(null);

  useEffect(() => {
    api.get('/profil-akademi').then(setProfil).catch(() => {});
  }, []);

  function closeDrawer() {
    setDrawerOpen(false);
    setExpanded(null);
  }

  return (
    <header className="bg-brand shadow-md sticky top-0 z-50">
      <div className="max-w-[1140px] mx-auto px-5 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2 font-display font-bold text-lg text-white tracking-wide">
          {profil?.logo ? (
            <img src={fileUrl(profil.logo)} alt="Logo" className="w-9 h-9 object-contain bg-slate-100 rounded-full p-1" />
          ) : (
            <span className="w-9 h-9 rounded-full bg-accent-gradient flex items-center justify-center text-brand font-bold">⚽</span>
          )}
          <span>{profil?.singkatan || 'GMFA'}</span>
        </Link>
        <button
          className="md:hidden flex items-center justify-center border-0 text-white w-10 h-10 rounded-lg text-xl cursor-pointer"
          aria-label="Toggle menu"
          onClick={() => setDrawerOpen((v) => !v)}
        >
          {drawerOpen ? '✕' : '☰'}
        </button>
      </div>

      <nav className="hidden md:block bg-brand2 text-white">
        <div className="max-w-[1140px] mx-auto px-5">
          <ul className="flex flex-row gap-0">
            {menu.map((m) => (
              <li key={m.to || m.label} className="relative group">
                {m.children ? (
                  <button className="px-4 py-3 text-sm font-medium flex items-center gap-1 hover:bg-brand3/40 transition">
                    {m.label}
                    <span className="text-xs">▾</span>
                  </button>
                ) : (
                  <NavLink
                    to={m.to}
                    end={m.end}
                    className={({ isActive }) =>
                      `block px-4 py-3 text-sm font-medium transition hover:bg-brand3/40 ${
                        isActive ? 'bg-accent text-brand font-semibold' : 'text-white'
                      }`
                    }
                  >
                    {m.label}
                  </NavLink>
                )}
                {m.children && (
                  <ul className="hidden group-hover:block absolute left-0 top-full bg-brand2 border-t border-brand3/30 min-w-[210px] shadow-lg">
                    {m.children.map((c) => (
                      <li key={c.to}>
                        <NavLink
                          to={c.to}
                          className={({ isActive }) =>
                            `block px-4 py-2.5 text-sm transition hover:bg-brand3/40 ${
                              isActive ? 'text-accent font-semibold' : 'text-slate-100'
                            }`
                          }
                        >
                          {c.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {drawerOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={closeDrawer} />
          <aside className="fixed top-0 right-0 h-full w-[80%] max-w-[320px] bg-brand2 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out md:hidden overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b border-brand3/30">
              <span className="font-display font-bold text-lg text-white">Menu</span>
              <button
                className="border-0 text-white text-2xl cursor-pointer w-8 h-8 flex items-center justify-center"
                onClick={closeDrawer}
                aria-label="Close menu"
              >
                ✕
              </button>
            </div>
            <ul className="p-4 space-y-1">
              {menu.map((m) => (
                <li key={m.to || m.label}>
                  {m.children ? (
                    <>
                      <button
                        className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-slate-100 hover:bg-brand3/40 rounded-xl transition"
                        onClick={() => setExpanded(expanded === m.label ? null : m.label)}
                      >
                        {m.label}
                        <span className="text-xs transition-transform duration-200" style={{ transform: expanded === m.label ? 'rotate(180deg)' : 'rotate(0deg)' }}>▾</span>
                      </button>
                      {expanded === m.label && (
                        <ul className="ml-4 mt-1 space-y-1 border-l-2 border-brand3/40 pl-3">
                          {m.children.map((c) => (
                            <li key={c.to}>
                              <NavLink
                                to={c.to}
                                className={({ isActive }) =>
                                  `block px-4 py-2.5 text-sm rounded-lg transition ${
                                    isActive ? 'bg-accent text-brand font-semibold' : 'text-slate-200 hover:bg-brand3/40'
                                  }`
                                }
                                onClick={closeDrawer}
                              >
                                {c.label}
                              </NavLink>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <NavLink
                      to={m.to}
                      end={m.end}
                      className={({ isActive }) =>
                        `block px-4 py-3 text-sm font-semibold rounded-xl transition ${
                          isActive ? 'bg-accent text-brand' : 'text-slate-200 hover:bg-brand3/40'
                        }`
                      }
                      onClick={closeDrawer}
                    >
                      {m.label}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
          </aside>
        </>
      )}
    </header>
  );
}
