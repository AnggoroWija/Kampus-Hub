const MataKuliah = require("../model/mataKuliah");
const Mahasiswa = require("../model/mahasiswa");

// 1. Admin: Buat Mata Kuliah Baru
const createMatkul = async (req, res) => {
    try {
        const matkulBaru = new MataKuliah(req.body);
        await matkulBaru.save();
        res.status(201).json({ message: "Mata kuliah berhasil ditambahkan!", data: matkulBaru });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// 2. Admin: Ambil Semua Mata Kuliah (beserta data mahasiswa yang terdaftar)
const getAllMatkul = async (req, res) => {
    try {
        const list = await MataKuliah.find().populate("mahasiswa", "nim nama");
        res.json(list);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 3. Admin: Hapus Mata Kuliah
const deleteMatkul = async (req, res) => {
    try {
        await MataKuliah.findByIdAndDelete(req.params.id);
        res.json({ message: "Mata kuliah berhasil dihapus!" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 4. Admin: Tambah Pertemuan ke Mata Kuliah (One-to-Many)
const tambahPertemuan = async (req, res) => {
    try {
        const matkul = await MataKuliah.findById(req.params.id);
        if (!matkul) return res.status(404).json({ message: "Mata kuliah tidak ditemukan" });

        matkul.pertemuan.push(req.body);
        await matkul.save();

        res.status(201).json({ message: "Pertemuan berhasil ditambahkan!", data: matkul });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// 5. Admin: Hapus Pertemuan dari Mata Kuliah
const hapusPertemuan = async (req, res) => {
    try {
        const matkul = await MataKuliah.findById(req.params.id);
        if (!matkul) return res.status(404).json({ message: "Mata kuliah tidak ditemukan" });

        matkul.pertemuan = matkul.pertemuan.filter(
            (p) => p._id.toString() !== req.params.pertemuanId
        );
        await matkul.save();

        res.json({ message: "Pertemuan berhasil dihapus!", data: matkul });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 6. Admin: Daftarkan Mahasiswa ke Mata Kuliah (Many-to-Many)
const daftarkanMahasiswa = async (req, res) => {
    try {
        const { mahasiswaId } = req.body;
        const matkul = await MataKuliah.findById(req.params.id);
        if (!matkul) return res.status(404).json({ message: "Mata kuliah tidak ditemukan" });

        // Cek agar mahasiswa tidak didaftarkan ganda di matkul yang sama
        if (matkul.mahasiswa.includes(mahasiswaId)) {
            return res.status(400).json({ message: "Mahasiswa sudah terdaftar di mata kuliah ini!" });
        }

        matkul.mahasiswa.push(mahasiswaId);
        await matkul.save();

        res.json({ message: "Mahasiswa berhasil didaftarkan ke mata kuliah!" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// 7. Admin: Keluarkan Mahasiswa dari Mata Kuliah
const keluarkanMahasiswa = async (req, res) => {
    try {
        const matkul = await MataKuliah.findById(req.params.id);
        if (!matkul) return res.status(404).json({ message: "Mata kuliah tidak ditemukan" });

        matkul.mahasiswa = matkul.mahasiswa.filter(
            (mId) => mId.toString() !== req.params.mahasiswaId
        );
        await matkul.save();

        res.json({ message: "Mahasiswa dihapus dari mata kuliah!" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 8. Mahasiswa: Ambil Daftar Mata Kuliah yang Diambil Sendiri
const getMatkulMahasiswaSaya = async (req, res) => {
    try {
        const mhs = await Mahasiswa.findOne({ nim: req.user.username });
        if (!mhs) return res.status(404).json({ message: "Data mahasiswa tidak ditemukan" });

        // Cari semua mata kuliah yang memuat ID mahasiswa ini
        const matkulSaya = await MataKuliah.find({ mahasiswa: mhs._id });
        res.json(matkulSaya);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createMatkul,
    getAllMatkul,
    deleteMatkul,
    tambahPertemuan,
    hapusPertemuan,
    daftarkanMahasiswa,
    keluarkanMahasiswa,
    getMatkulMahasiswaSaya
};
