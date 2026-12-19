import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminMahasiswa() {
  const [listMahasiswa, setListMahasiswa] = useState([]);
  const [form, setForm] = useState({ nama: "", nim: "", email: "", umur: "" });
  const [editId, setEditId] = useState(null);
  const [pesan, setPesan] = useState("");
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const fetchMahasiswa = async () => {
    try {
      const res = await fetch("http://localhost:3000/mahasiswa", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401 || res.status === 403) {
        handleLogout();
        return;
      }
      const data = await res.json();
      setListMahasiswa(data);
    } catch (err) {
      setPesan("Gagal mengambil data mahasiswa");
    }
  };

  useEffect(() => {
    if (!token || localStorage.getItem("role") !== "admin") {
      navigate("/login");
    } else {
      fetchMahasiswa();
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setPesan("");

    const url = editId
      ? `http://localhost:3000/mahasiswa/${editId}`
      : "http://localhost:3000/mahasiswa";
    const method = editId ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) {
        setPesan(data.message || "Terjadi kesalahan");
        return;
      }

      setPesan(data.message);
      setForm({ nama: "", nim: "", email: "", umur: "" });
      setEditId(null);
      fetchMahasiswa();
    } catch (err) {
      setPesan("Gagal menyimpan data");
    }
  };

  const handleEdit = (mhs) => {
    setEditId(mhs._id);
    setForm({ nama: mhs.nama, nim: mhs.nim, email: mhs.email, umur: mhs.umur || "" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus data mahasiswa ini?")) return;

    try {
      const res = await fetch(`http://localhost:3000/mahasiswa/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setPesan(data.message);
      fetchMahasiswa();
    } catch (err) {
      setPesan("Gagal menghapus data");
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3>Halaman Admin - Manajemen Data Mahasiswa</h3>
        <button onClick={handleLogout} style={{ padding: "6px 12px", backgroundColor: "#d9534f", color: "white", border: "none", cursor: "pointer" }}>
          Logout
        </button>
      </div>

      {pesan && <p style={{ color: "green", fontWeight: "bold" }}>{pesan}</p>}

      {/* Form Tambah / Edit */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px", padding: "15px", border: "1px solid #ccc", borderRadius: "6px" }}>
        <h4>{editId ? "Edit Data Mahasiswa" : "Tambah Mahasiswa Baru"}</h4>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <input
            type="text"
            placeholder="NIM"
            value={form.nim}
            onChange={(e) => setForm({ ...form, nim: e.target.value })}
            required
            style={{ padding: "8px" }}
          />
          <input
            type="text"
            placeholder="Nama Lengkap"
            value={form.nama}
            onChange={(e) => setForm({ ...form, nama: e.target.value })}
            required
            style={{ padding: "8px" }}
          />
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
            style={{ padding: "8px" }}
          />
          <input
            type="number"
            placeholder="Umur"
            value={form.umur}
            onChange={(e) => setForm({ ...form, umur: e.target.value })}
            style={{ padding: "8px", width: "80px" }}
          />
          <button type="submit" style={{ padding: "8px 16px", cursor: "pointer" }}>
            {editId ? "Update" : "Simpan"}
          </button>
          {editId && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                setForm({ nama: "", nim: "", email: "", umur: "" });
              }}
              style={{ padding: "8px 12px" }}
            >
              Batal
            </button>
          )}
        </div>
      </form>

      {/* Tabel Data Mahasiswa */}
      <table border="1" cellPadding="8" style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
        <thead>
          <tr>
            <th>NIM</th>
            <th>Nama</th>
            <th>Email</th>
            <th>Umur</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {listMahasiswa.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>Belum ada data mahasiswa</td>
            </tr>
          ) : (
            listMahasiswa.map((mhs) => (
              <tr key={mhs._id}>
                <td>{mhs.nim}</td>
                <td>{mhs.nama}</td>
                <td>{mhs.email}</td>
                <td>{mhs.umur || "-"}</td>
                <td>
                  <button onClick={() => handleEdit(mhs)} style={{ marginRight: "6px", cursor: "pointer" }}>Edit</button>
                  <button onClick={() => handleDelete(mhs._id)} style={{ cursor: "pointer" }}>Hapus</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
