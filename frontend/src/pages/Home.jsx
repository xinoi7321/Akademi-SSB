import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { api, fileUrl } from '../api/client';

function useInView(options) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        observer.unobserve(entry.target);
      }
    }, options);

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [options]);

  return [ref, isInView];
}

function AnimatedSection({ children, className = '' }) {
  const [ref, isInView] = useInView({ threshold: 0.1 });
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
    >
      {children}
    </div>
  );
}

function AnimatedNumber({ value, duration = 2000 }) {
  const [displayValue, setDisplayValue] = useState('0');
  const [ref, isInView] = useInView({ threshold: 0.5 });

  useEffect(() => {
    if (!isInView) return;
    const numericValue = parseInt(value.replace(/\D/g, ''), 10) || 0;
    const startTime = Date.now();
    const suffix = value.replace(/[0-9]/g, '');

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(easeOut * numericValue);
      setDisplayValue(current + suffix);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isInView, value, duration]);

  return <span ref={ref}>{displayValue}</span>;
}

function SectionHead({ eyebrow, title, cta, ctaTo }) {
  return (
    <div className="flex items-end justify-between mb-6 flex-wrap gap-3">
      <div>
         {eyebrow && <p className="text-brand font-bold text-xs uppercase tracking-widest mb-1">{eyebrow}</p>}
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-ink">{title}</h2>
      </div>
      {cta && (
        <Link to={ctaTo} className="text-sm font-semibold text-brand hover:underline">{cta} &rarr;</Link>
      )}
    </div>
  );
}

export default function Home() {
  const [profil, setProfil] = useState(null);
  const [statistik, setStatistik] = useState([]);
  const [sambutan, setSambutan] = useState(null);
  const [program, setProgram] = useState([]);
  const [pelatih, setPelatih] = useState([]);
  const [peserta, setPeserta] = useState([]);
  const [jadwal, setJadwal] = useState([]);
  const [fasilitas, setFasilitas] = useState([]);
  const [dokumentasi, setDokumentasi] = useState([]);
  const [partnership, setPartnership] = useState([]);
  const [testimonial, setTestimonial] = useState([]);
  const [berita, setBerita] = useState([]);
  const [prestasi, setPrestasi] = useState([]);

  useEffect(() => {
    api.get('/profil-akademi').then(setProfil).catch(() => {});
    api.get('/statistik').then(setStatistik).catch(() => {});
    api.get('/sambutan').then(setSambutan).catch(() => {});
    api.get('/program').then(setProgram).catch(() => {});
    api.get('/pelatih').then(setPelatih).catch(() => {});
    api.get('/peserta').then(setPeserta).catch(() => {});
    api.get('/jadwal-latihan').then(setJadwal).catch(() => {});
    api.get('/fasilitas').then(setFasilitas).catch(() => {});
    api.get('/dokumentasi').then(setDokumentasi).catch(() => {});
    api.get('/partnership').then(setPartnership).catch(() => {});
    api.get('/testimonial').then(setTestimonial).catch(() => {});
    api.get('/berita').then(setBerita).catch(() => {});
    api.get('/prestasi').then(setPrestasi).catch(() => {});
  }, []);

  const heroBackgrounds = Array.isArray(profil?.backgrounds) && profil.backgrounds.length
    ? profil.backgrounds
    : profil?.background ? [profil.background] : [];
  const [activeHero, setActiveHero] = useState(0);
  useEffect(() => {
    setActiveHero(0);
    if (heroBackgrounds.length <= 1) return undefined;
    const t = setInterval(() => setActiveHero((i) => (i + 1) % heroBackgrounds.length), 4000);
    return () => clearInterval(t);
  }, [profil]);

  return (
    <div>
      {/* Hero */}
      <section className="hero-academy bg-brand">
        <div className="hero-bg">
          {heroBackgrounds.length === 0 ? (
            <div className="hero-slide is-active" />
          ) : (
            heroBackgrounds.map((bg, i) => (
              <div
                key={i}
                className={`hero-slide ${i === activeHero ? 'is-active' : ''}`}
                style={{ backgroundImage: `url(${fileUrl(bg)})` }}
              />
            ))
          )}
        </div>
        <div className="hero-overlay" />
        <div className="hero-inner">
          {profil?.logo && (
            <img src={fileUrl(profil.logo)} alt="Logo akademi" className="w-20 h-20 object-contain mx-auto mb-5" />
          )}
          <span className="badge-pill mb-4">Football Academy</span>
          <h1 className="text-white text-4xl sm:text-6xl font-display font-bold mb-4 drop-shadow-md leading-tight">
            {profil?.nama_akademi || 'Garuda Muda Football Academy'}
          </h1>
          <p className="text-white/90 mb-8 text-lg max-w-2xl mx-auto">
            {profil?.alamat || 'Membentuk pemain masa depan melalui latihan berkualitas, pelatih berlisensi, dan fasilitas standar internasional.'}
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link to="/program" className="btn">Lihat Program Latihan</Link>
            <Link to="/kontak" className="btn btn-outline">Daftar Sekarang</Link>
          </div>
        </div>
      </section>

      {/* Statistik */}
      {statistik.length > 0 && (
        <AnimatedSection>
          <section className="bg-surface2 border-b border-line">
            <div className="max-w-[1140px] mx-auto px-5 py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
              {statistik.map((s) => (
                <div key={s.id} className="text-center">
                  <p className="text-4xl font-display font-bold text-brand">
                    <AnimatedNumber value={s.nilai} />
                  </p>
                  <p className="text-sm text-muted mt-1 uppercase tracking-wide font-semibold">{s.label}</p>
                </div>
              ))}
            </div>
          </section>
        </AnimatedSection>
      )}

      {/* Sambutan */}
      {sambutan?.aktif && (
        <AnimatedSection>
          <section className="max-w-[1140px] mx-auto px-5 my-14">
            <div className="sambutan-grid">
              <div className="sambutan-photo">
                {sambutan.foto ? (
                  <img src={fileUrl(sambutan.foto)} alt={sambutan.nama_direktur} />
                ) : (
                  <div className="photo-placeholder avatar w-32 h-32 mx-auto md:mx-0">{sambutan.nama_direktur?.[0] || 'D'}</div>
                )}
                <h3 className="text-center md:text-left mt-2 font-bold">{sambutan.nama_direktur}</h3>
                <p className="text-center md:text-left text-sm text-muted">{sambutan.jabatan}</p>
              </div>
              <div>
                <p className="text-brand font-bold text-xs uppercase tracking-widest mb-2">Sambutan</p>
                <p className="text-muted leading-relaxed line-clamp-6">
                  {sambutan.teks?.slice(0, 420)}{sambutan.teks?.length > 420 ? '…' : ''}
                </p>
                <Link to="/sambutan" className="btn mt-4 inline-block">Baca Selengkapnya</Link>
              </div>
            </div>
          </section>
        </AnimatedSection>
      )}

      {/* Program Latihan */}
      <AnimatedSection>
        <section className="max-w-[1140px] mx-auto px-5 my-14">
          <SectionHead eyebrow="Akademi" title="Program Latihan" cta="Lihat semua program" ctaTo="/program" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {program.slice(0, 3).map((p) => (
              <Link to="/program" className="program-card" key={p.id}>
                {p.foto ? <img src={fileUrl(p.foto)} alt={p.nama} /> : <div className="photo-placeholder">{p.nama}</div>}
                <div className="program-card-body">
                  {p.kelompok_usia && <span className="tag-gold w-fit">{p.kelompok_usia}</span>}
                  <h3 className="text-base font-display font-bold mt-2 mb-1">{p.nama}</h3>
                  <p className="text-sm text-muted line-clamp-2">{p.deskripsi}</p>
                </div>
              </Link>
            ))}
          </div>
          {program.length === 0 && <p className="text-muted">Belum ada data program latihan.</p>}
        </section>
      </AnimatedSection>

      {/* Pelatih */}
      <AnimatedSection>
        <section className="bg-surface2 border-y border-line py-14">
          <div className="max-w-[1140px] mx-auto px-5">
            <SectionHead eyebrow="Tim Kepelatihan" title="Pelatih Kami" cta="Lihat semua pelatih" ctaTo="/pelatih" />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              {pelatih.slice(0, 4).map((c) => (
                <Link to="/pelatih" className="coach-card" key={c.id}>
                  {c.foto ? <img src={fileUrl(c.foto)} alt={c.nama} /> : <div className="photo-placeholder avatar aspect-[4/5] rounded-none w-full h-auto">{c.nama?.[0]}</div>}
                  <div className="coach-card-body">
                    <h4 className="font-display font-bold text-sm">{c.nama}</h4>
                    <p className="text-xs text-brand font-semibold">{c.jabatan}</p>
                  </div>
                </Link>
              ))}
            </div>
            {pelatih.length === 0 && <p className="text-muted">Belum ada data pelatih.</p>}
          </div>
        </section>
      </AnimatedSection>

      {/* Jadwal Latihan */}
      <AnimatedSection>
        <section className="bg-surface2 border-y border-line py-14">
          <div className="max-w-[1140px] mx-auto px-5">
            <SectionHead eyebrow="Rutin Mingguan" title="Jadwal Latihan" cta="Lihat jadwal lengkap" ctaTo="/jadwal" />
            <div className="overflow-x-auto">
              <table className="schedule-table">
                <thead>
                  <tr><th>Kelompok Usia</th><th>Hari</th><th>Jam</th><th>Lokasi</th></tr>
                </thead>
                <tbody>
                  {jadwal.slice(0, 5).map((j) => (
                    <tr key={j.id}>
                      <td><span className="tag-gold">{j.kelompok_usia}</span></td>
                      <td className="font-semibold">{j.hari}</td>
                      <td>{j.jam_mulai} - {j.jam_selesai}</td>
                      <td>{j.lokasi}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {jadwal.length === 0 && <p className="text-muted mt-4">Belum ada jadwal latihan.</p>}
          </div>
        </section>
      </AnimatedSection>

      {/* Peserta */}
      <AnimatedSection>
        <section className="bg-surface2 border-y border-line py-14">
          <div className="max-w-[1140px] mx-auto px-5">
            <SectionHead eyebrow="Skuad Akademi" title="Peserta" cta="Lihat semua peserta" ctaTo="/peserta" />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              {peserta.slice(0, 4).map((p) => (
                <Link to="/peserta" className="player-card relative" key={p.id}>
                  <div className="relative">
                    {p.foto ? <img src={fileUrl(p.foto)} alt={p.nama} className="player-photo" /> : <div className="photo-placeholder aspect-square">{p.nama}</div>}
                    {p.nomor_punggung && <span className="player-number">{p.nomor_punggung}</span>}
                  </div>
                  <div className="player-card-body">
                    <h4 className="font-display font-bold text-sm">{p.nama}</h4>
                    <div className="flex flex-wrap gap-1.5 justify-center mt-2">
                      {p.kelompok_usia && <span className="tag">{p.kelompok_usia}</span>}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            {peserta.length === 0 && <p className="text-muted">Belum ada data peserta.</p>}
          </div>
        </section>
      </AnimatedSection>

      {/* Fasilitas */}
      <AnimatedSection>
        <section className="max-w-[1140px] mx-auto px-5 my-14">
          <SectionHead eyebrow="Sarana Latihan" title="Fasilitas" cta="Lihat semua fasilitas" ctaTo="/fasilitas" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {fasilitas.slice(0, 3).map((f) => (
              <Link to="/fasilitas" className="clickable-card" key={f.id}>
                {f.thumbnail ? <img src={fileUrl(f.thumbnail)} alt={f.nama} /> : <div className="photo-placeholder">{f.nama}</div>}
                <div className="p-4">
                  <h3 className="text-base mb-1">{f.nama}</h3>
                  <p className="text-sm text-muted line-clamp-2">{f.deskripsi}</p>
                </div>
              </Link>
            ))}
          </div>
          {fasilitas.length === 0 && <p className="text-muted">Belum ada data fasilitas.</p>}
        </section>
      </AnimatedSection>

      {/* Dokumentasi */}
      <AnimatedSection>
        <section className="bg-surface2 border-y border-line py-14">
          <div className="max-w-[1140px] mx-auto px-5">
            <SectionHead eyebrow="Momen Akademi" title="Dokumentasi Kegiatan" cta="Lihat semua dokumentasi" ctaTo="/dokumentasi" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {dokumentasi.slice(0, 3).map((d) => (
                <Link to={`/dokumentasi/${d.id}`} className="clickable-card" key={d.id}>
                  {d.thumbnail ? <img src={fileUrl(d.thumbnail)} alt={d.judul} /> : <div className="photo-placeholder">{d.judul}</div>}
                  <div className="p-4">
                    <h3 className="text-base mb-1">{d.judul}</h3>
                    {d.tanggal && <p className="text-sm text-muted">{d.tanggal}</p>}
                  </div>
                </Link>
              ))}
            </div>
            {dokumentasi.length === 0 && <p className="text-muted">Belum ada dokumentasi kegiatan.</p>}
          </div>
        </section>
      </AnimatedSection>

      {/* Prestasi */}
      <AnimatedSection>
        <section className="bg-surface2 border-y border-line">
          <div className="max-w-[1140px] mx-auto px-5 my-14">
            <SectionHead eyebrow="Pencapaian" title="Prestasi" cta="Lihat semua prestasi" ctaTo="/prestasi" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {prestasi.slice(0, 3).map((p) => (
                <Link to="/prestasi" className="clickable-card" key={p.id}>
                  {p.foto ? <img src={fileUrl(p.foto)} alt={p.judul} /> : <div className="photo-placeholder">🏆 {p.judul}</div>}
                  <div className="p-4">
                    <h3 className="text-base mb-1">{p.judul}</h3>
                    <p className="text-sm text-muted">{p.tingkat} {p.tingkat && p.tahun ? '·' : ''} {p.tahun}</p>
                  </div>
                </Link>
              ))}
            </div>
            {prestasi.length === 0 && <p className="text-muted">Belum ada data prestasi.</p>}
          </div>
        </section>
      </AnimatedSection>

      {/* Testimonial */}
      <AnimatedSection>
        <section className="bg-surface2 border-y border-line py-14">
          <div className="max-w-[1140px] mx-auto px-5">
            <SectionHead eyebrow="Kata Mereka" title="Testimonial" cta="Lihat semua testimonial" ctaTo="/testimonial" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonial.slice(0, 3).map((t) => (
                <div className="testimonial-card" key={t.id}>
                  <div className="testimonial-stars">{'★'.repeat(t.rating || 5)}{'☆'.repeat(5 - (t.rating || 5))}</div>
                  <p className="testimonial-quote">&ldquo;{t.pesan}&rdquo;</p>
                  <div className="testimonial-author">
                    {t.foto ? <img src={fileUrl(t.foto)} alt={t.nama} className="w-10 h-10 rounded-full object-cover" /> : <div className="photo-placeholder avatar w-10 h-10 text-sm">{t.nama?.[0]}</div>}
                    <div>
                      <p className="font-semibold text-sm">{t.nama}</p>
                      <p className="text-xs text-muted">{t.peran}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {testimonial.length === 0 && <p className="text-muted">Belum ada testimonial.</p>}
          </div>
        </section>
      </AnimatedSection>

      {/* News */}
      <AnimatedSection>
        <section className="bg-surface2 border-y border-line">
          <div className="max-w-[1140px] mx-auto px-5 my-14">
            <SectionHead eyebrow="Info Terbaru" title="News" cta="Lihat semua news" ctaTo="/berita" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {berita.slice(0, 3).map((b) => (
                <Link to={`/berita/${b.id}`} className="clickable-card" key={b.id}>
                  {b.foto ? <img src={fileUrl(b.foto)} alt={b.judul} /> : <div className="photo-placeholder">{b.judul}</div>}
                  <div className="p-4">
                    <h3 className="text-base mb-1">{b.judul}</h3>
                    <p className="text-sm text-muted line-clamp-3">{b.deskripsi}</p>
                  </div>
                </Link>
              ))}
            </div>
            {berita.length === 0 && <p className="text-muted">Belum ada berita.</p>}
          </div>
        </section>
      </AnimatedSection>

      {/* Partnership */}
      <AnimatedSection>
        <section className="bg-surface2 border-t border-line py-14">
          <div className="max-w-[1140px] mx-auto px-5">
            <SectionHead eyebrow="Didukung Oleh" title="Partnership" cta="Lihat semua mitra" ctaTo="/partnership" />
            <div className="partner-grid">
              {partnership.slice(0, 4).map((p) => (
                <div className="partner-card" key={p.id}>
                  {p.logo ? <img src={fileUrl(p.logo)} alt={p.nama} /> : <div className="photo-placeholder avatar">{p.nama?.[0]}</div>}
                  <h3 className="font-semibold text-sm">{p.nama}</h3>
                </div>
              ))}
            </div>
            {partnership.length === 0 && <p className="text-muted">Belum ada data partnership.</p>}
          </div>
        </section>
      </AnimatedSection>

      {/* CTA */}
      <AnimatedSection>
        <section className="bg-brand text-white text-center py-16 px-5 mx-5 mb-10 rounded-3xl max-w-[1140px] lg:mx-auto">
          <h2 className="text-3xl font-display font-bold mb-3">Siap Bergabung Bersama Kami?</h2>
          <p className="text-white/90 mb-6 max-w-xl mx-auto">Daftarkan putra-putri Anda dan mulai perjalanan menuju mimpi menjadi pemain sepak bola profesional.</p>
          <Link to="/kontak" className="btn">Hubungi Kami</Link>
        </section>
      </AnimatedSection>
    </div>
  );
}
