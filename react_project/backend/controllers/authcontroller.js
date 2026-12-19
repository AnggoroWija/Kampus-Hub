const User = require("../model/user");
const Mahasiswa = require("../model/mahasiswa");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../middleware/authmiddleware");

// Register Khusus Mahasiswa (Validasi NIM harus sudah ada di tabel Mahasiswa)
const register = async (req, res) => {
    try {
        const { nim, password } = req.body;

        // 1. Cek apakah NIM sudah diinput oleh Admin
        const dataMahasiswa = await Mahasiswa.findOne({ nim });
        if (!dataMahasiswa) {
            return res.status(404).json({ 
                message: "NIM tidak terdaftar di database! Hubungi Admin terlebih dahulu." 
            });
        }

        // 2. Cek apakah NIM sudah pernah dibuatkan akun
        const existingUser = await User.findOne({ username: nim });
        if (existingUser) {
            return res.status(400).json({ message: "NIM ini sudah terdaftar memiliki akun!" });
        }

        // 3. Hash password & simpan akun
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({
            username: nim,
            password: hashedPassword,
            role: "mahasiswa"
        });

        await newUser.save();
        res.status(201).json({ message: "Registrasi berhasil! Silakan login." });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Login (Berlaku untuk Admin & Mahasiswa)
const login = async (req, res) => {
    try {
        const { username, password } = req.body; // username bisa berisi "admin" atau NIM

        const user = await User.findOne({ username });
        if (!user) {
            return res.status(404).json({ message: "Username atau NIM tidak ditemukan!" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Password salah!" });
        }

        // Buat JWT Token
        const token = jwt.sign(
            { id: user._id, username: user.username, role: user.role },
            JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            message: "Login berhasil!",
            token,
            role: user.role,
            username: user.username
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Membuat akun Admin otomatis jika belum ada (Username: admin | Pass: admin123)
const seedAdmin = async () => {
    const adminExists = await User.findOne({ role: "admin" });
    if (!adminExists) {
        const hashedPassword = await bcrypt.hash("admin123", 10);
        await User.create({
            username: "admin",
            password: hashedPassword,
            role: "admin"
        });
        console.log("Akun Admin default dibuat -> Username: admin | Pass: admin123");
    }
};

module.exports = { register, login, seedAdmin };
