const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const Link = require('../models/Link');

// @route   GET /api/links
// @desc    Mendapatkan semua link milik user yang login
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const links = await Link.find({ user: req.user.id }).sort({ order: 1 });
    res.json(links);
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
});

// @route   POST /api/links
// @desc    Menambahkan link baru
// @access  Private
router.post('/', protect, async (req, res) => {
  const { title, url } = req.body;
  try {
    const link = new Link({
      title,
      url,
      user: req.user.id,
    });
    const createdLink = await link.save();
    res.status(201).json(createdLink);
  } catch (error) {
    res.status(400).json({ message: 'Data link tidak valid' });
  }
});

// @route   PUT /api/links/:id
// @desc    Mengupdate link
// @access  Private
router.put('/:id', protect, async (req, res) => {
  const { title, url } = req.body;
  try {
    const link = await Link.findById(req.params.id);

    if (link && link.user.toString() === req.user.id) {
      link.title = title || link.title;
      link.url = url || link.url;
      const updatedLink = await link.save();
      res.json(updatedLink);
    } else {
      res.status(404).json({ message: 'Link tidak ditemukan atau akses ditolak' });
    }
  } catch (error) {
    res.status(400).json({ message: 'Gagal memperbarui link' });
  }
});

// @route   DELETE /api/links/:id
// @desc    Menghapus link
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const link = await Link.findById(req.params.id);
    if (link && link.user.toString() === req.user.id) {
      await link.deleteOne();
      res.json({ message: 'Link berhasil dihapus' });
    } else {
      res.status(404).json({ message: 'Link tidak ditemukan atau akses ditolak' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
});

module.exports = router;
