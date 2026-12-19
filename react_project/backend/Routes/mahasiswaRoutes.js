const express = require("express");
const router = express.Router();
const { 
    createMahasiswa, 
    getAllMahasiswa, 
    getProfilSaya, 
    updateMahasiswa, 
    deleteMahasiswa 
} = require("../controllers/mahasiswaController");
const { verifyToken, isAdmin } = require("../middleware/authmiddleware");

// Rute untuk mahasiswa yang sedang login melihat datanya sendiri
router.get("/me", verifyToken, getProfilSaya);

// Rute CRUD khusus Admin
router.get("/", verifyToken, isAdmin, getAllMahasiswa);
router.post("/", verifyToken, isAdmin, createMahasiswa);
router.put("/:id", verifyToken, isAdmin, updateMahasiswa);
router.delete("/:id", verifyToken, isAdmin, deleteMahasiswa);

module.exports = router;
