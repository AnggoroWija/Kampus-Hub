const Mahasiswa = require("../model/mahasiswa");

// Admin: Tambah data mahasiswa
const createMahasiswa = async (req, res) => {
    try {
        const mahasiswaBaru = new Mahasiswa(req.body);
        await mahasiswaBaru.save();
        res.status(201).json({ message: "Data berhasil ditambahkan!", data: mahasiswaBaru });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Admin: Ambil semua data mahasiswa
const getAllMahasiswa = async (req, res) => {
    try {
        const list = await Mahasiswa.find();
        res.json(list);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Mahasiswa: Ambil data diri sendiri berdasarkan NIM di JWT
const getProfilSaya = async (req, res) => {
    try {
        const profil = await Mahasiswa.findOne({ nim: req.user.username });
        if (!profil) return res.status(404).json({ message: "Data mahasiswa tidak ditemukan" });
        res.json(profil);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Admin: Update data mahasiswa
const updateMahasiswa = async (req, res) => {
    try {
        const updated = await Mahasiswa.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json({ message: "Data berhasil diperbarui!", data: updated });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Admin: Hapus data mahasiswa
const deleteMahasiswa = async (req, res) => {
    try {
        await Mahasiswa.findByIdAndDelete(req.params.id);
        res.json({ message: "Data berhasil dihapus!" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { 
    createMahasiswa, 
    getAllMahasiswa, 
    getProfilSaya, 
    updateMahasiswa, 
    deleteMahasiswa 
};
