const mongoose = require("mongoose");

// Sub-schema untuk Pertemuan (Relasi One-to-Many di dalam MataKuliah)
const pertemuanSchema = new mongoose.Schema({
    pertemuanKe: { type: Number, required: true },
    judul: { type: String, required: true },
    materi: { type: String, required: true },
    tanggal: { type: String }
});

const mataKuliahSchema = new mongoose.Schema({
    kode: { type: String, required: true, unique: true },
    nama: { type: String, required: true },
    sks: { type: Number, required: true },
    // One-to-Many: 1 Mata Kuliah punya banyak Pertemuan
    pertemuan: [pertemuanSchema],
    // Many-to-Many: Menyimpan daftar ID Mahasiswa yang mengambil mata kuliah ini
    mahasiswa: [{ type: mongoose.Schema.Types.ObjectId, ref: "Mahasiswa" }]
});

module.exports = mongoose.model("MataKuliah", mataKuliahSchema);
