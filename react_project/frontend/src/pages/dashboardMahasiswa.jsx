import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function DashboardMahasiswa() {
  const [profil, setProfil] = useState(null);
  const [matkulSaya, setMatkulSaya] = useState([]);
  const [selectedMatkul, setSelectedMatkul] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token || localStorage.getItem("role") !== "mahasiswa") {
      navigate("/login");
      return;
    }

    const fetchDashboardData = async () => {
      try {
        const [resProfil, resMatkul] = await Promise.all([
          fetch("http://localhost:3000/mahasiswa/me", { headers: { Authorization: `Bearer ${token}` } }),
          fetch("http://localhost:3000/matkul/saya", { headers: { Authorization: `Bearer ${token}` } }),
        ]);

        if (!resProfil.ok) {
          localStorage.clear();
          navigate("/login");
          return;
        }

        setProfil(await resProfil.json());
        setMatkulSaya(await resMatkul.json());
      } catch (err) {
        setError("Gagal memuat data dashboard");
      }
    };

    fetchDashboardData();
  }, [navigate, token]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div style={{ maxWidth: "700px", margin: "20px auto", padding: "10px" }}>
      <div id="detailbox">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ margin: 0, color: "darkgreen" }}>Dashboard Mahasiswa</h3>
          <button onClick={handleLogout} className="btn-danger">Logout</button>
        </div>
        {error && <p className="alert-error">{error}</p>}
        {profil ? (
          <div style={{ marginTop: "12px" }}>
            <p>Selamat datang, <b>{profil.nama}</b> (NIM: <b>{profil.nim}</b>)</p>
            <small>Email: {profil.email} | Umur: {profil.umur || "-"} tahun</small>
          </div>
        ) : (
          <p>Memuat profil...</p>
        )}
      </div>

      <div style={{ marginTop: "20px" }}>
        <h4 style={{ color: "darkgreen", borderBottom: "2px dashed darkgreen", paddingBottom: "6px" }}>
          Mata Kuliah yang Diambil (Klik untuk lihat pertemuan)
        </h4>
        {matkulSaya.length === 0 ? (
          <p>Kamu belum didaftarkan ke mata kuliah apa pun oleh Admin.</p>
        ) : (
          <ul className="list-mhs">
            {matkulSaya.map((mk) => (
              <li
                key={mk._id}
                className="item-mhs"
                onClick={() => setSelectedMatkul(mk)}
                style={{ borderLeft: selectedMatkul?._id === mk._id ? "6px solid darkgreen" : "1px solid #ccc" }}
              >
                <b>{mk.kode} - {mk.nama}</b> ({mk.sks} SKS) — <small>{mk.pertemuan?.length || 0} Pertemuan</small>
              </li>
            ))}
          </ul>
        )}
      </div>

      {selectedMatkul && (
        <div id="detailbox" style={{ marginTop: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h4 style={{ margin: 0, color: "darkgreen" }}>Pertemuan: {selectedMatkul.nama}</h4>
            <button onClick={() => setSelectedMatkul(null)} className="btn-danger">Tutup</button>
          </div>
          <hr style={{ border: "1px dashed darkgreen" }} />
          {selectedMatkul.pertemuan?.length === 0 ? (
            <p>Belum ada jadwal pertemuan.</p>
          ) : (
            <ul className="list-mhs">
              {selectedMatkul.pertemuan.map((p) => (
                <li key={p._id} className="item-mhs">
                  <b>Pertemuan {p.pertemuanKe}: {p.judul}</b> ({p.tanggal || "-"})
                  <p style={{ margin: "4px 0 0 0", fontSize: "14px" }}>{p.materi}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
