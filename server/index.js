const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Variabel dari .env
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// Koneksi ke MongoDB Atlas
mongoose.connect(MONGO_URI)
  .then(() => console.log('Berhasil terhubung ke MongoDB Atlas'))
  .catch((err) => console.error('Gagal terhubung ke MongoDB:', err));

// --- RUTE API ---
// Semua rute API Anda harus ditempatkan di sini
app.use('/api/auth', require('./routes/auth'));
app.use('/api/links', require('./routes/links'));
app.use('/api/page', require('./routes/page'));
app.use('/api/user', require('./routes/user')); // <-- TAMBAHKAN BARIS INI

// --- PENYAJIAN FRONTEND ---

// Sajikan file statis dari folder 'client'
app.use(express.static(path.join(__dirname, '../client')));

// PERBAIKAN: Middleware "Catch-All" sebagai pengganti app.get('/*')
// Middleware ini akan berjalan untuk setiap request yang tidak ditangani oleh rute di atasnya.
app.use((req, res, next) => {
  // Jika request BUKAN untuk API, kirimkan file index.html frontend.
  if (!req.path.startsWith('/api')) {
    return res.sendFile(path.resolve(__dirname, '../client', 'index.html'));
  }
  // Jika ini adalah request API yang tidak dikenal, lanjutkan ke penanganan error Express selanjutnya.
  next();
});

// Jalankan server
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});