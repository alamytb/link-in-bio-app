const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Link = require('../models/Link');

// @route   GET /api/page/:username
// @desc    Mengambil data halaman publik user
// @access  Public
router.get('/:username', async (req, res) => {
  try {
    // 1. Cari user berdasarkan username
    const user = await User.findOne({ username: req.params.username }).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User tidak ditemukan' });
    }

    // 2. Cari semua link yang dimiliki user tersebut
    const links = await Link.find({ user: user._id }).sort({ order: 1 });

    // 3. Kembalikan data user dan link-nya
    res.json({
      user: {
        username: user.username,
        displayName: user.displayName,
        avatarUrl: user.avatarUrl,
        bio: user.bio, // <-- TAMBAHKAN BARIS INI
      },
      links,
    });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
});

module.exports = router;
