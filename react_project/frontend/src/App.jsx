import { HashRouter, NavLink, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import './index.css';
import Beranda from './pages/Beranda';
import Berita from './pages/Berita';
import Forum from './pages/forum';
import Login from './pages/Login';
import Register from './pages/register';
import AdminMahasiswa from './pages/adminMahasiswa';
import AdminMatkul from './pages/adminMatkul';
import AdminBerita from './pages/adminBerita';
import DashboardMahasiswa from './pages/dashboardMahasiswa';

function Navbar() {
  useLocation();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav id="nav">
      <div className="nav-links">
        <NavLink to="/beranda">Beranda</NavLink>
        <NavLink to="/berita">Berita</NavLink>
        <NavLink to="/forum">Forum</NavLink>

        {!token && (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register">Register</NavLink>
          </>
        )}

        {token && role === "admin" && (
          <>
            <NavLink to="/admin">Kelola Mahasiswa</NavLink>
            <NavLink to="/admin/matkul">Kelola Mata Kuliah</NavLink>
            <NavLink to="/admin/berita">Kelola Berita</NavLink>
          </>
        )}

        {token && role === "mahasiswa" && (
          <NavLink to="/dashboard">Dashboard Mahasiswa</NavLink>
        )}
      </div>

      {token && (
        <button onClick={handleLogout} className="btn-danger" style={{ padding: "5px 12px", fontSize: "13px" }}>
          Logout ({role})
        </button>
      )}
    </nav>
  );
}

export default function App() {
  return (
    <HashRouter>
      <div id="style1">
        <div id="style2">
          <header>
            <div id="heading">
              <div>
                <h2><b>KampusHub</b></h2>
                <p><b>Sistem Informasi & Papan Pengumuman UNIWA</b></p>
              </div>
            </div>
            <Navbar />
          </header>

          <Routes>
            <Route path="/" element={<Beranda />} />
            <Route path="/beranda" element={<Beranda />} />
            <Route path="/berita" element={<Berita />} />
            <Route path="/forum" element={<Forum />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/admin" element={<AdminMahasiswa />} />
            <Route path="/admin/matkul" element={<AdminMatkul />} />
            <Route path="/admin/berita" element={<AdminBerita />} />
            <Route path="/dashboard" element={<DashboardMahasiswa />} />
          </Routes>

          <footer id="footer">
            © 2026 KampusHub UNIWA — Sistem Akademik & Informasi Mahasiswa
          </footer>
        </div>
      </div>
    </HashRouter>
  );
}
