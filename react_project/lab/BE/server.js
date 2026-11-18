const express = require("express");
const path = require("path");
const connectDB = require("./config/config");
const mahasiswaRoutes = require("./Routes/mahasiswaRoutes");
const mahasiswa = require("./model/mahasiswa");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Menampilkan halaman 
app.get("/", (req,res) => {
    res.sendFile(path.join(__dirname, "views", "login.html"))
})
app.get("/index", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "index.html"));
}); 

// Route mahasiswa
app.use("/mahasiswa", mahasiswaRoutes);
app.post("/login",async (req,res) => {
    const namaInput = req.body.nama.toLowerCase();
    const allUser = await mahasiswa.find();
    const User = allUser.find(u => u.nama.toLowerCase() === namaInput);
    
    if (User) {
        res.json({ ada: true, message: "user ada"})
    } else {
        res.json({ada: false, message: "user tidak ada"})
    }
});
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server aktif di http://localhost:${PORT}`);
    });
};

startServer();