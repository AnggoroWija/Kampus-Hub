const mongoose = require("mongoose");

const komentarSchema = new mongoose.Schema({
    penulis: { type: String, required: true }, // Nama atau "Admin"
    role: { type: String, required: true },
    isi: { type: String, required: true },
    tanggal: { type: Date, default: Date.now }
});

const forumSchema = new mongoose.Schema({
    penulis: { type: String, required: true },
    role: { type: String, required: true },
    judul: { type: String, required: true },
    isi: { type: String, required: true },
    komentar: [komentarSchema],
    tanggal: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Forum", forumSchema);
