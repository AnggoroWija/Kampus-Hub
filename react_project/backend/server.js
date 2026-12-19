const express = require("express");
const cors = require("cors");
const connectDB = require("./config/config");

const mahasiswaRoutes = require("./Routes/mahasiswaRoutes");
const authRoutes = require("./Routes/authRoutes");
const matkulRoutes = require("./Routes/matkulRoutes");
const beritaRoutes = require("./Routes/beritaRoutes");
const forumRoutes = require("./Routes/forumRoutes");

const { seedAdmin } = require("./controllers/authcontroller");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/auth", authRoutes);
app.use("/mahasiswa", mahasiswaRoutes);
app.use("/matkul", matkulRoutes);
app.use("/berita", beritaRoutes);
app.use("/forum", forumRoutes);

const startServer = async () => {
    await connectDB();
    await seedAdmin();

    app.listen(PORT, () => {
        console.log(`Server aktif di http://localhost:${PORT}`);
    });
};

startServer();
