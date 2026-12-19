import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminBerita() {
  const [listBerita, setListBerita] = useState([]);
  const [form, setForm] = useState({ judul: "", kategori: "Pengumuman", isi: "" });
  const [editId, setEditId] = useState(null);
  const [pesan, setPesan] = useState({ teks: "", tipe: "" });

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const fetchBerita = async () => {
    try {
      const res = await fetch("http://localhost:3000/berita");
      setListBerita(await res.json());
    } catch (err) {
      setPesan({ teks: "Gagal memuat berita", tipe: "error" });
    }
  };

  useEffect(() => {
    if (!token || localStorage.getItem("role") !== "admin") {
      navigate("/login");
    } else {
      fetchBerita();
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = editId ? `http://localhost:3000/berita/${editId}` : "http://localhost:3000/berita";
    const method = editId ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) return setPesan({ teks: data.message, tipe: "error" });

      setPesan({ teks: data.message, tipe: "sukses" });
      setForm({ judul: "", kategori: "Pengumuman", isi: "" });
      setEditId(null);
      fetchBerita();
    } catch (err) {
      setPesan({ teks: "Gagal menyimpan berita", tipe: "error" });
    }
  };

  const handleEdit = (b) => {
    setEditId(b._id);
    setForm({ judul: b.judul, kategori: b.kategori, isi: b.isi });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus berita ini?")) return;
    const res = await fetch(`http://localhost:3000/berita/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setPesan({ teks: data.message, tipe: "sukses" });
    fetchBerita();
  };

  return (
    <div className="admin-container">
      <h3>Panel Admin - Kelola Berita & Pengumuman</h3>
      {pesan.teks && <p className={pesan.tipe === "error" ? "alert-error" : "alert-sukses"}>{pesan.teks}</p>}

      <div className="form-admin-box">
        <h4 style={{ marginTop: 0 }}>{editId ? "Edit Berita" : "Tulis Berita Baru"}</h4>
        <form onSubmit={handleSubmit}>
          <div style={{ display: "flex", gap: "10px", marginBottom: "10px", flexWrap: "wrap" }}>
            <input
              type="text"
              className="input-kampus"
              style={{ flex: "3", minWidth: "220px" }}
              placeholder="Judul Berita / Pengumuman"
              value={form.judul}
              onChange={(e) => setForm({ ...form, judul: e.target.value })}
              required
            />
            <select
              className="input-kampus"
              style={{ flex: "1", minWidth: "150px" }}
              value={form.kategori}
              onChange={(e) => setForm({ ...form, kategori: e.target.value })}
            >
              <option value="Pengumuman">Pengumuman</option>
              <option value="Akademik">Akademik</option>
              <option value="Beasiswa">Beasiswa</option>
              <option value="Event Kampus">Event Kampus</option>
            </select>
          </div>
          <div style={{ marginBottom: "10px" }}>
            <textarea
              className="input-kampus"
              rows="4"
              placeholder="Tulis isi lengkap pengumuman di sini..."
              value={form.isi}
              onChange={(e) => setForm({ ...form, isi: e.target.value })}
              required
            />
          </div>
          <button type="submit" className="btn-kampus">{editId ? "Update Berita" : "Terbitkan Berita"}</button>
          {editId && (
            <button
              type="button"
              className="btn-danger"
              style={{ marginLeft: "8px" }}
              onClick={() => { setEditId(null); setForm({ judul: "", kategori: "Pengumuman", isi: "" }); }}
            >
              Batal
            </button>
          )}
        </form>
      </div>

      <table className="tabel-kampus">
        <thead>
          <tr>
            <th>Tanggal</th>
            <th>Kategori</th>
            <th>Judul Berita</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {listBerita.length === 0 ? (
            <tr><td colSpan="4" style={{ textAlign: "center" }}>Belum ada berita diterbitkan</td></tr>
          ) : (
            listBerita.map((b) => (
              <tr key={b._id}>
                <td>{new Date(b.tanggal).toLocaleDateString("id-ID")}</td>
                <td><span className="badge-kategori">{b.kategori}</span></td>
                <td><b>{b.judul}</b></td>
                <td>
                  <button onClick={() => handleEdit(b)} className="btn-edit">Edit</button>
                  <button onClick={() => handleDelete(b._id)} className="btn-danger">Hapus</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
