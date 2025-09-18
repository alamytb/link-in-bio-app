const mongoose = require('mongoose');

const LinkSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User', // Referensi ke model User
  },
  title: {
    type: String,
    required: [true, 'Judul link wajib diisi'],
    trim: true,
  },
  url: {
    type: String,
    required: [true, 'URL wajib diisi'],
    trim: true,
  },
  // Opsional: untuk fitur urutan
  order: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

module.exports = mongoose.model('Link', LinkSchema);
