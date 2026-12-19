const Forum = require("../model/forum");
const Mahasiswa = require("../model/mahasiswa");

// Fungsi bantuan untuk mendapatkan nama asli pengirim dari token JWT
const getNamaPengguna = async (userToken) => {
    if (userToken.role === "admin") return "Admin UNIWA";
    const mhs = await Mahasiswa.findOne({ nim: userToken.username });
    return mhs ? `${mhs.nama} (${mhs.nim})` : userToken.username;
};

// Ambil semua post forum (urut dari yang terbaru)
const getAllPost = async (req, res) => {
    try {
        const posts = await Forum.find().sort({ tanggal: -1 });
        res.json(posts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Buat post aktivitas baru (Wajib Login)
const createPost = async (req, res) => {
    try {
        const namaPengirim = await getNamaPengguna(req.user);
        const postBaru = new Forum({
            penulis: namaPengirim,
            role: req.user.role,
            judul: req.body.judul,
            isi: req.body.isi
        });
        await postBaru.save();
        res.status(201).json({ message: "Postingan berhasil diterbitkan!", data: postBaru });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Tambah komentar pada post tertentu (Wajib Login)
const tambahKomentar = async (req, res) => {
    try {
        const post = await Forum.findById(req.params.id);
        if (!post) return res.status(404).json({ message: "Postingan tidak ditemukan" });

        const namaPengirim = await getNamaPengguna(req.user);
        post.komentar.push({
            penulis: namaPengirim,
            role: req.user.role,
            isi: req.body.isi
        });

        await post.save();
        res.status(201).json({ message: "Komentar ditambahkan!", data: post });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Opsional: Hapus post (Admin atau pemilik post)
const deletePost = async (req, res) => {
    try {
        await Forum.findByIdAndDelete(req.params.id);
        res.json({ message: "Postingan dihapus!" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getAllPost, createPost, tambahKomentar, deletePost };
