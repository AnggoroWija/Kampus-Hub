import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminMatkul() {
  const [listMatkul, setListMatkul] = useState([]);
  const [listMahasiswa, setListMahasiswa] = useState([]);
  const [selectedMatkul, setSelectedMatkul] = useState(null);

  const [formMatkul, setFormMatkul] = useState({ kode: "", nama: "", sks: "" });
  const [formPertemuan, setFormPertemuan] = useState({ pertemuanKe: "", judul: "", materi: "", tanggal: "" });
  const [selectedMhsId, setSelectedMhsId] = useState("");
  const [pesan, setPesan] = useState({ teks: "", tipe: "" });

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const fetchData = async () => {
    try {
      const [resMatkul, resMhs] = await Promise.all([
        fetch("http://localhost:3000/matkul", { headers: { Authorization: `Bearer ${token}` } }),
        fetch("http://localhost:3000/mahasiswa", { headers: { Authorization: `Bearer ${token}` } }),
      ]);

      if (resMatkul.status === 401 || resMatkul.status === 403) {
        localStorage.clear();
        navigate("/login");
        return;
      }

      const dataMatkul = await resMatkul.json();
      const dataMhs = await resMhs.json();

      setListMatkul(dataMatkul);
      setListMahasiswa(dataMhs);

      if (selectedMatkul) {
        const updated = dataMatkul.find((m) => m._id === selectedMatkul._id);
        setSelectedMatkul(updated || null);
      }
    } catch (err) {
      setPesan({ teks: "Gagal memuat data", tipe: "error" });
    }
  };

  useEffect(() => {
    if (!token || localStorage.getItem("role") !== "admin") {
      navigate("/login");
    } else {
      fetchData();
    }
  }, []);

  const handleTambahMatkul = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:3000/matkul", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(formMatkul),
    });
    const data = await res.json();
    if (!res.ok) return setPesan({ teks: data.message, tipe: "error" });
    setPesan({ teks: data.message, tipe: "sukses" });
    setFormMatkul({ kode: "", nama: "", sks: "" });
    fetchData();
  };

  const handleHapusMatkul = async (id) => {
    if (!window.confirm("Hapus mata kuliah ini?")) return;
    const res = await fetch(`http://localhost:3000/matkul/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setPesan({ teks: data.message, tipe: "sukses" });
    if (selectedMatkul?._id === id) setSelectedMatkul(null);
    fetchData();
  };

  const handleTambahPertemuan = async (e) => {
    e.preventDefault();
    const res = await fetch(`http://localhost:3000/matkul/${selectedMatkul._id}/pertemuan`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(formPertemuan),
    });
    const data = await res.json();
    if (!res.ok) return setPesan({ teks: data.message, tipe: "error" });
    setPesan({ teks: data.message, tipe: "sukses" });
    setFormPertemuan({ pertemuanKe: "", judul: "", materi: "", tanggal: "" });
    fetchData();
  };

  const handleHapusPertemuan = async (pertemuanId) => {
    const res = await fetch(`http://localhost:3000/matkul/${selectedMatkul._id}/pertemuan/${pertemuanId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setPesan({ teks: data.message, tipe: "sukses" });
    fetchData();
  };

  const handleDaftarkanMahasiswa = async (e) => {
    e.preventDefault();
    if (!selectedMhsId) return;
    const res = await fetch(`http://localhost:3000/matkul/${selectedMatkul._id}/mahasiswa`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ mahasiswaId: selectedMhsId }),
    });
    const data = await res.json();
    if (!res.ok) return setPesan({ teks: data.message, tipe: "error" });
    setPesan({ teks: data.message, tipe: "sukses" });
    setSelectedMhsId("");
    fetchData();
  };

  const handleKeluarkanMahasiswa = async (mhsId) => {
    const res = await fetch(`http://localhost:3000/matkul/${selectedMatkul._id}/mahasiswa/${mhsId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setPesan({ teks: data.message, tipe: "sukses" });
    fetchData();
  };
  return (
    <div className="admin-container">
      <h3>Panel Admin - Kelola Mata Kuliah & Pertemuan</h3>
      {pesan.teks && (
        <p className={pesan.tipe === "error" ? "alert-error" : "alert-sukses"}>{pesan.teks}</p>
      )}

      <div className="form-admin-box">
        <h4 style={{ marginTop: 0 }}>Tambah Mata Kuliah Baru</h4>
        <form onSubmit={handleTambahMatkul} style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <input type="text" className="input-kampus" style={{ width: "120px" }} placeholder="Kode (IF101)" value={formMatkul.kode} onChange={(e) => setFormMatkul({ ...formMatkul, kode: e.target.value })} required />
          <input type="text" className="input-kampus" style={{ flex: "2", minWidth: "180px" }} placeholder="Nama Mata Kuliah" value={formMatkul.nama} onChange={(e) => setFormMatkul({ ...formMatkul, nama: e.target.value })} required />
          <input type="number" className="input-kampus" style={{ width: "80px" }} placeholder="SKS" value={formMatkul.sks} onChange={(e) => setFormMatkul({ ...formMatkul, sks: e.target.value })} required />
          <button type="submit" className="btn-kampus">Simpan</button>
        </form>
      </div>

      <table className="tabel-kampus">
        <thead>
          <tr>
            <th>Kode</th>
            <th>Mata Kuliah</th>
            <th>SKS</th>
            <th>Pertemuan</th>
            <th>Mahasiswa</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {listMatkul.map((mk) => (
            <tr key={mk._id}>
              <td><b>{mk.kode}</b></td>
              <td>{mk.nama}</td>
              <td>{mk.sks}</td>
              <td>{mk.pertemuan?.length || 0}</td>
              <td>{mk.mahasiswa?.length || 0}</td>
              <td>
                <button onClick={() => setSelectedMatkul(mk)} className="btn-kampus" style={{ marginRight: "6px" }}>Kelola Detail</button>
                <button onClick={() => handleHapusMatkul(mk._id)} className="btn-danger">Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedMatkul && (
        <div id="detailbox" style={{ marginTop: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h4 style={{ margin: 0, color: "darkgreen" }}>Kelola: {selectedMatkul.kode} - {selectedMatkul.nama}</h4>
            <button onClick={() => setSelectedMatkul(null)} className="btn-danger">Tutup</button>
          </div>
          <hr style={{ border: "1px dashed darkgreen" }} />

          <h5>1. Pertemuan (One-to-Many)</h5>
          <form onSubmit={handleTambahPertemuan} style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "10px" }}>
            <input type="number" className="input-kampus" style={{ width: "70px" }} placeholder="Ke-" value={formPertemuan.pertemuanKe} onChange={(e) => setFormPertemuan({ ...formPertemuan, pertemuanKe: e.target.value })} required />
            <input type="text" className="input-kampus" style={{ flex: "1" }} placeholder="Judul" value={formPertemuan.judul} onChange={(e) => setFormPertemuan({ ...formPertemuan, judul: e.target.value })} required />
            <input type="text" className="input-kampus" style={{ flex: "2" }} placeholder="Materi" value={formPertemuan.materi} onChange={(e) => setFormPertemuan({ ...formPertemuan, materi: e.target.value })} required />
            <input type="date" className="input-kampus" style={{ width: "140px" }} value={formPertemuan.tanggal} onChange={(e) => setFormPertemuan({ ...formPertemuan, tanggal: e.target.value })} />
            <button type="submit" className="btn-kampus">+ Pertemuan</button>
          </form>
          <ul className="list-mhs">
            {selectedMatkul.pertemuan?.map((p) => (
              <li key={p._id} className="item-mhs" style={{ display: "flex", justifyContent: "space-between" }}>
                <span><b>Pertemuan {p.pertemuanKe}: {p.judul}</b> - {p.materi} ({p.tanggal || "-"})</span>
                <button onClick={() => handleHapusPertemuan(p._id)} className="btn-danger">Hapus</button>
              </li>
            ))}
          </ul>

          <hr style={{ border: "1px dashed darkgreen", margin: "15px 0" }} />

          <h5>2. Mahasiswa Terdaftar (Many-to-Many)</h5>
          <form onSubmit={handleDaftarkanMahasiswa} style={{ display: "flex", gap: "8px", marginBottom: "10px" }}>
            <select className="input-kampus" style={{ maxWidth: "320px" }} value={selectedMhsId} onChange={(e) => setSelectedMhsId(e.target.value)} required>
              <option value="">-- Pilih Mahasiswa --</option>
              {listMahasiswa.map((m) => (
                <option key={m._id} value={m._id}>{m.nim} - {m.nama}</option>
              ))}
            </select>
            <button type="submit" className="btn-kampus">+ Daftarkan</button>
          </form>
          <ul className="list-mhs">
            {selectedMatkul.mahasiswa?.map((m) => (
              <li key={m._id} className="item-mhs" style={{ display: "flex", justifyContent: "space-between" }}>
                <span><b>{m.nim}</b> - {m.nama}</span>
                <button onClick={() => handleKeluarkanMahasiswa(m._id)} className="btn-danger">Keluarkan</button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
