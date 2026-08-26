import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import Profil from './pages/Profil';
import Sambutan from './pages/Sambutan';
import Prestasi from './pages/Prestasi';
import Program from './pages/Program';
import Pelatih from './pages/Pelatih';
import Peserta from './pages/Peserta';
import JadwalLatihan from './pages/JadwalLatihan';
import Lokasi from './pages/Lokasi';
import Fasilitas from './pages/Fasilitas';
import FasilitasDetail from './pages/FasilitasDetail';
import Dokumentasi from './pages/Dokumentasi';
import DokumentasiDetail from './pages/DokumentasiDetail';
import Partnership from './pages/Partnership';
import Testimonial from './pages/Testimonial';
import Berita from './pages/Berita';
import BeritaDetail from './pages/BeritaDetail';
import LogoResmi from './pages/LogoResmi';
import Kontak from './pages/Kontak';

import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProfilAkademi from './pages/admin/AdminProfilAkademi';
import AdminSambutan from './pages/admin/AdminSambutan';
import AdminStatistik from './pages/admin/AdminStatistik';
import AdminMisi from './pages/admin/AdminMisi';
import AdminPrestasi from './pages/admin/AdminPrestasi';
import AdminProgram from './pages/admin/AdminProgram';
import AdminPelatih from './pages/admin/AdminPelatih';
import AdminPeserta from './pages/admin/AdminPeserta';
import AdminJadwalLatihan from './pages/admin/AdminJadwalLatihan';
import AdminLokasi from './pages/admin/AdminLokasi';
import AdminFasilitas from './pages/admin/AdminFasilitas';
import AdminDokumentasi from './pages/admin/AdminDokumentasi';
import AdminPartnership from './pages/admin/AdminPartnership';
import AdminTestimonial from './pages/admin/AdminTestimonial';
import AdminBerita from './pages/admin/AdminBerita';
import AdminSosialMedia from './pages/admin/AdminSosialMedia';
import AdminLogoResmi from './pages/admin/AdminLogoResmi';

function PublicLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="page-content">{children}</main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      {/* Halaman publik */}
      <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
      <Route path="/profil" element={<PublicLayout><Profil /></PublicLayout>} />
      <Route path="/sambutan" element={<PublicLayout><Sambutan /></PublicLayout>} />
      <Route path="/prestasi" element={<PublicLayout><Prestasi /></PublicLayout>} />
      <Route path="/program" element={<PublicLayout><Program /></PublicLayout>} />
      <Route path="/pelatih" element={<PublicLayout><Pelatih /></PublicLayout>} />
      <Route path="/peserta" element={<PublicLayout><Peserta /></PublicLayout>} />
      <Route path="/jadwal" element={<PublicLayout><JadwalLatihan /></PublicLayout>} />
      <Route path="/lokasi" element={<PublicLayout><Lokasi /></PublicLayout>} />
      <Route path="/fasilitas" element={<PublicLayout><Fasilitas /></PublicLayout>} />
      <Route path="/fasilitas/:id" element={<PublicLayout><FasilitasDetail /></PublicLayout>} />
      <Route path="/dokumentasi" element={<PublicLayout><Dokumentasi /></PublicLayout>} />
      <Route path="/dokumentasi/:id" element={<PublicLayout><DokumentasiDetail /></PublicLayout>} />
      <Route path="/partnership" element={<PublicLayout><Partnership /></PublicLayout>} />
      <Route path="/testimonial" element={<PublicLayout><Testimonial /></PublicLayout>} />
      <Route path="/berita" element={<PublicLayout><Berita /></PublicLayout>} />
      <Route path="/berita/:id" element={<PublicLayout><BeritaDetail /></PublicLayout>} />
      <Route path="/logo-resmi" element={<PublicLayout><LogoResmi /></PublicLayout>} />
      <Route path="/kontak" element={<PublicLayout><Kontak /></PublicLayout>} />

      {/* Admin */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="profil-akademi" element={<AdminProfilAkademi />} />
        <Route path="sambutan" element={<AdminSambutan />} />
        <Route path="statistik" element={<AdminStatistik />} />
        <Route path="misi" element={<AdminMisi />} />
        <Route path="prestasi" element={<AdminPrestasi />} />
        <Route path="program" element={<AdminProgram />} />
        <Route path="pelatih" element={<AdminPelatih />} />
        <Route path="peserta" element={<AdminPeserta />} />
        <Route path="jadwal-latihan" element={<AdminJadwalLatihan />} />
        <Route path="lokasi" element={<AdminLokasi />} />
        <Route path="fasilitas" element={<AdminFasilitas />} />
        <Route path="dokumentasi" element={<AdminDokumentasi />} />
        <Route path="partnership" element={<AdminPartnership />} />
        <Route path="testimonial" element={<AdminTestimonial />} />
        <Route path="berita" element={<AdminBerita />} />
        <Route path="sosial-media" element={<AdminSosialMedia />} />
        <Route path="logo-resmi" element={<AdminLogoResmi />} />
      </Route>
    </Routes>
  );
}
