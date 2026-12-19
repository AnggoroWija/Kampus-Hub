const Berita = require("../model/berita");

// Public: Ambil semua berita (diurutkan dari yang terbaru)
const getAllBerita = async (req, res) => {
    try {
        const list = await Berita.find().sort({ tanggal: -1 });
        res.json(list);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Admin: Tambah berita baru
const createBerita = async (req, res) => {
    try {
        const beritaBaru = new Berita(req.body);
        await beritaBaru.save();
        res.status(201).json({ message: "Berita berhasil diterbitkan!", data: beritaBaru });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Admin: Update berita
const updateBerita = async (req, res) => {
    try {
        const updated = await Berita.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json({ message: "Berita berhasil diperbarui!", data: updated });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Admin: Hapus berita
const deleteBerita = async (req, res) => {
    try {
        await Berita.findByIdAndDelete(req.params.id);
        res.json({ message: "Berita berhasil dihapus!" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getAllBerita, createBerita, updateBerita, deleteBerita };
