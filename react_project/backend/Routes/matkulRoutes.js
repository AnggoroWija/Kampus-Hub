const express = require("express");
const router = express.Router();
const {
    createMatkul,
    getAllMatkul,
    deleteMatkul,
    tambahPertemuan,
    hapusPertemuan,
    daftarkanMahasiswa,
    keluarkanMahasiswa,
    getMatkulMahasiswaSaya
} = require("../controllers/matkulController");
const { verifyToken, isAdmin } = require("../middleware/authmiddleware");

// Rute untuk Mahasiswa yang sedang login
router.get("/saya", verifyToken, getMatkulMahasiswaSaya);

// Rute khusus Admin
router.get("/", verifyToken, isAdmin, getAllMatkul);
router.post("/", verifyToken, isAdmin, createMatkul);
router.delete("/:id", verifyToken, isAdmin, deleteMatkul);

// Kelola Pertemuan (One-to-Many)
router.post("/:id/pertemuan", verifyToken, isAdmin, tambahPertemuan);
router.delete("/:id/pertemuan/:pertemuanId", verifyToken, isAdmin, hapusPertemuan);

// Daftarkan Mahasiswa ke Matkul (Many-to-Many)
router.post("/:id/mahasiswa", verifyToken, isAdmin, daftarkanMahasiswa);
router.delete("/:id/mahasiswa/:mahasiswaId", verifyToken, isAdmin, keluarkanMahasiswa);

module.exports = router;
