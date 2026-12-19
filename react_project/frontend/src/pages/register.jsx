import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function register() {
  const [nim, setNim] = useState("");
  const [password, setPassword] = useState("");
  const [pesan, setPesan] = useState({ teks: "", tipe: "" });
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setPesan({ teks: "", tipe: "" });

    try {
      const res = await fetch("http://localhost:3000/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nim, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setPesan({ teks: data.message, tipe: "error" });
        return;
      }

      setPesan({ teks: "Registrasi berhasil! Mengalihkan ke halaman login...", tipe: "sukses" });
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setPesan({ teks: "Gagal terhubung ke server backend!", tipe: "error" });
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "20px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
      <h3>Register Akun Mahasiswa</h3>
      <p style={{ fontSize: "13px", color: "#555" }}>*NIM harus sudah didaftarkan oleh Admin terlebih dahulu.</p>

      {pesan.teks && (
        <p style={{ color: pesan.tipe === "error" ? "red" : "green", fontWeight: "bold" }}>
          {pesan.teks}
        </p>
      )}

      <form onSubmit={handleRegister}>
        <div style={{ marginBottom: "12px" }}>
          <label>NIM:</label><br />
          <input
            type="text"
            value={nim}
            onChange={(e) => setNim(e.target.value)}
            required
            placeholder="Contoh: 230101001"
            style={{ width: "100%", padding: "8px", marginTop: "4px" }}
          />
        </div>

        <div style={{ marginBottom: "12px" }}>
          <label>Buat Password:</label><br />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Minimal 6 karakter"
            style={{ width: "100%", padding: "8px", marginTop: "4px" }}
          />
        </div>

        <button type="submit" style={{ width: "100%", padding: "10px", cursor: "pointer" }}>
          Daftar
        </button>
      </form>

      <p style={{ marginTop: "15px", fontSize: "14px" }}>
        Sudah punya akun? <Link to="/login">Login di sini</Link>
      </p>
    </div>
  );
}
