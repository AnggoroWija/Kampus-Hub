const mongoose = require("mongoose");

const beritaSchema = new mongoose.Schema({
    judul: { type: String, required: true },
    kategori: { type: String, default: "Pengumuman" },
    isi: { type: String, required: true },
    penulis: { type: String, default: "Admin UNIWA" },
    tanggal: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Berita", beritaSchema);
