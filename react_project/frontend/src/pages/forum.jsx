import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Forum() {
  const [posts, setPosts] = useState([]);
  const [formPost, setFormPost] = useState({ judul: "", isi: "" });
  const [komentarInput, setKomentarInput] = useState({}); // Menyimpan teks komentar per ID post
  const [pesan, setPesan] = useState({ teks: "", tipe: "" });

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const fetchPosts = async () => {
    try {
      const res = await fetch("http://localhost:3000/forum");
      setPosts(await res.json());
    } catch (err) {
      setPesan({ teks: "Gagal memuat diskusi forum", tipe: "error" });
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Buat Postingan Baru
  const handleBuatPost = async (e) => {
    e.preventDefault();
    setPesan({ teks: "", tipe: "" });

    try {
      const res = await fetch("http://localhost:3000/forum", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formPost),
      });

      const data = await res.json();
      if (!res.ok) return setPesan({ teks: data.message, tipe: "error" });

      setPesan({ teks: data.message, tipe: "sukses" });
      setFormPost({ judul: "", isi: "" });
      fetchPosts();
    } catch (err) {
      setPesan({ teks: "Gagal mengirim postingan", tipe: "error" });
    }
  };

  // Kirim Komentar pada Post
  const handleKirimKomentar = async (e, postId) => {
    e.preventDefault();
    const teksKomentar = komentarInput[postId];
    if (!teksKomentar || !teksKomentar.trim()) return;

    try {
      const res = await fetch(`http://localhost:3000/forum/${postId}/komentar`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ isi: teksKomentar }),
      });

      if (res.ok) {
        setKomentarInput({ ...komentarInput, [postId]: "" });
        fetchPosts();
      }
    } catch (err) {
      setPesan({ teks: "Gagal mengirim komentar", tipe: "error" });
    }
  };

  // Admin: Hapus Post
  const handleHapusPost = async (postId) => {
    if (!window.confirm("Hapus postingan ini dari forum?")) return;
    const res = await fetch(`http://localhost:3000/forum/${postId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) fetchPosts();
  };

  return (
    <div className="main-content">
      <h3 style={{ color: "#006400", marginTop: 0 }}>Forum Aktivitas & Diskusi Kampus</h3>

      {pesan.teks && <p className={pesan.tipe === "error" ? "alert-error" : "alert-sukses"}>{pesan.teks}</p>}

      {/* Form Post Aktivitas (Hanya tampil jika sudah Login) */}
      {token ? (
        <div className="form-admin-box">
          <h4 style={{ marginTop: 0, color: "#006400" }}>Bagikan Aktivitas atau Pertanyaan</h4>
          <form onSubmit={handleBuatPost}>
            <div style={{ marginBottom: "10px" }}>
              <input
                type="text"
                className="input-kampus"
                placeholder="Judul topik / aktivitas (misal: Belajar Bareng Pemrograman Web)"
                value={formPost.judul}
                onChange={(e) => setFormPost({ ...formPost, judul: e.target.value })}
                required
              />
            </div>
            <div style={{ marginBottom: "10px" }}>
              <textarea
                className="input-kampus"
                rows="3"
                placeholder="Ceritakan aktivitasmu atau ajukan diskusi ke teman kampus..."
                value={formPost.isi}
                onChange={(e) => setFormPost({ ...formPost, isi: e.target.value })}
                required
              />
            </div>
            <button type="submit" className="btn-kampus">Posting ke Forum</button>
          </form>
        </div>
      ) : (
        <div className="alert-sukses" style={{ marginBottom: "20px" }}>
          Ingin ikut memposting aktivitas atau berkomentar? Silakan <Link to="/login"><b>Login terlebih dahulu</b></Link>.
        </div>
      )}

      {/* Daftar Postingan Forum */}
      {posts.length === 0 ? (
        <p style={{ color: "#666" }}>Belum ada aktivitas di forum. Jadilah yang pertama memposting!</p>
      ) : (
        posts.map((post) => (
          <div key={post._id} className="article" style={{ cursor: "default" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
              <div>
                <span className="badge-kategori">{post.role === "admin" ? "Admin" : "Mahasiswa"}</span>{" "}
                <b style={{ marginLeft: "6px", color: "#004d00" }}>{post.penulis}</b>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <small style={{ color: "#666" }}>
                  {new Date(post.tanggal).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" })}
                </small>
                {role === "admin" && (
                  <button onClick={() => handleHapusPost(post._id)} className="btn-danger" style={{ padding: "3px 8px", fontSize: "12px" }}>
                    Hapus
                  </button>
                )}
              </div>
            </div>

            <h4 style={{ margin: "6px 0", fontSize: "17px" }}>{post.judul}</h4>
            <p style={{ margin: "0 0 15px 0", color: "#333", lineHeight: "1.5", whiteSpace: "pre-line" }}>
              {post.isi}
            </p>

            {/* Bagian Komentar */}
            <div style={{ backgroundColor: "#f8fcf9", padding: "12px", borderRadius: "8px", border: "1px solid #d8eadc" }}>
              <b style={{ fontSize: "13px", color: "#006400" }}>
                Komentar ({post.komentar?.length || 0})
              </b>

              {post.komentar?.length > 0 && (
                <div style={{ marginTop: "8px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  {post.komentar.map((k) => (
                    <div key={k._id} style={{ backgroundColor: "white", padding: "8px 12px", borderRadius: "6px", border: "1px solid #e0e0e0" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "4px" }}>
                        <b style={{ color: "#004d00" }}>{k.penulis}</b>
                        <span style={{ color: "#888" }}>
                          {new Date(k.tanggal).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}
                        </span>
                      </div>
                      <p style={{ margin: 0, fontSize: "14px", color: "#222" }}>{k.isi}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Form Input Komentar (Hanya tampil jika sudah Login) */}
              {token && (
                <form onSubmit={(e) => handleKirimKomentar(e, post._id)} style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
                  <input
                    type="text"
                    className="input-kampus"
                    style={{ padding: "7px 10px", fontSize: "13px" }}
                    placeholder="Tulis balasan komentar..."
                    value={komentarInput[post._id] || ""}
                    onChange={(e) => setKomentarInput({ ...komentarInput, [post._id]: e.target.value })}
                    required
                  />
                  <button type="submit" className="btn-kampus" style={{ padding: "7px 14px", fontSize: "13px" }}>
                    Kirim
                  </button>
                </form>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
