const express = require("express");
const router = express.Router();
const { getAllPost, createPost, tambahKomentar, deletePost } = require("../controllers/forumController");
const { verifyToken, isAdmin } = require("../middleware/authmiddleware");

// Semua orang bisa baca forum
router.get("/", getAllPost);

// User yang login (Admin / Mahasiswa) bisa posting & berkomentar
router.post("/", verifyToken, createPost);
router.post("/:id/komentar", verifyToken, tambahKomentar);

// Admin bisa moderasi/hapus post
router.delete("/:id", verifyToken, isAdmin, deletePost);

module.exports = router;
