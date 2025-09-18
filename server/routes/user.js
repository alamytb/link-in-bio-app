const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect } = require('../middleware/authMiddleware');

// @route   GET /api/user/profile
// @desc    Mendapatkan data profil user yang sedang login
// @access  Private
router.get('/profile', protect, async (req, res) => {
  // req.user sudah disediakan oleh middleware 'protect'
  res.json({
    _id: req.user._id,
    username: req.user.username,
    displayName: req.user.displayName,
    bio: req.user.bio,
    avatarUrl: req.user.avatarUrl,
  });
});

// @route   PUT /api/user/profile
// @desc    Memperbarui profil user yang sedang login
// @access  Private
router.put('/profile', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (user) {
      user.displayName = req.body.displayName || user.displayName;
      user.bio = req.body.bio || user.bio;
      // Di masa depan, Anda bisa menambahkan update avatarUrl di sini

      const updatedUser = await user.save();

      res.json({
        displayName: updatedUser.displayName,
        bio: updatedUser.bio,
      });
    } else {
      res.status(404).json({ message: 'User tidak ditemukan' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
});

module.exports = router;
