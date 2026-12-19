import { useState, useEffect } from "react";

export default function Berita() {
  const [listBerita, setListBerita] = useState([]);
  const [selectedBerita, setSelectedBerita] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3000/berita")
      .then((res) => res.json())
      .then((data) => {
        setListBerita(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="main-content">
      <h3 style={{ color: "#006400", marginTop: 0 }}>Papan Berita & Pengumuman Kampus</h3>

      {loading ? (
        <p>Memuat berita terbaru...</p>
      ) : listBerita.length === 0 ? (
        <p style={{ color: "#666" }}>Belum ada berita atau pengumuman yang diterbitkan.</p>
      ) : (
        listBerita.map((b) => (
          <div
            key={b._id}
            className="article"
            style={{ cursor: "pointer" }}
            onClick={() => setSelectedBerita(selectedBerita?._id === b._id ? null : b)}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
              <span className="badge-kategori">{b.kategori}</span>
              <small style={{ color: "#666" }}>
                {new Date(b.tanggal).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })} | Oleh: {b.penulis}
              </small>
            </div>
            <h4 style={{ margin: "6px 0", color: "#111" }}>{b.judul}</h4>
            <p style={{ margin: 0, color: "#444", lineHeight: "1.6", whiteSpace: "pre-line" }}>
              {selectedBerita?._id === b._id ? b.isi : `${b.isi.slice(0, 140)}${b.isi.length > 140 ? "..." : ""}`}
            </p>
            {b.isi.length > 140 && (
              <small style={{ color: "#006400", fontWeight: "bold", display: "inline-block", marginTop: "8px" }}>
                {selectedBerita?._id === b._id ? "Tutup selengkapnya ▲" : "Baca selengkapnya ▼"}
              </small>
            )}
          </div>
        ))
      )}
    </div>
  );
}
