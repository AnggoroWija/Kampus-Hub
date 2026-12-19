const jwt = require("jsonwebtoken");

// Kunci rahasia JWT (idealnya ditaruh di .env, tapi langsung di sini agar praktis untuk tugas)
const JWT_SECRET = "rahasia_kampushub_2026";

const verifyToken = (req, res, next) => {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1]; // Format: "Bearer <token>"

    if (!token) {
        return res.status(401).json({ message: "Akses ditolak, token tidak ditemukan!" });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded; // Menyimpan { id, username, role }
        next();
    } catch (error) {
        res.status(403).json({ message: "Token tidak valid atau sudah kedaluwarsa!" });
    }
};

const isAdmin = (req, res, next) => {
    if (req.user.role !== "admin") {
        return res.status(403).json({ message: "Akses terlarang! Khusus Admin." });
    }
    next();
};

module.exports = { verifyToken, isAdmin, JWT_SECRET };
