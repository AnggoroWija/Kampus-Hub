const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true }, // Berisi "admin" atau nomor NIM
    password: { type: String, required: true },
    role: { type: String, enum: ["admin", "mahasiswa"], default: "mahasiswa" }
});

module.exports = mongoose.model("User", userSchema);
