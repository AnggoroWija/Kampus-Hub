const express = require("express");
const router = express.Router();
const { getAllBerita, createBerita, updateBerita, deleteBerita } = require("../controllers/beritacontroller");
const { verifyToken, isAdmin } = require("../middleware/authmiddleware");

// Public: Siapa saja bisa melihat berita tanpa token
router.get("/", getAllBerita);

// Admin: Wajib login sebagai admin untuk Tambah, Edit, Hapus
router.post("/", verifyToken, isAdmin, createBerita);
router.put("/:id", verifyToken, isAdmin, updateBerita);
router.delete("/:id", verifyToken, isAdmin, deleteBerita);

module.exports = router;
