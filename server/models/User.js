const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Username wajib diisi'],
    unique: true,
    trim: true,
  },
  password: {
    type: String,
    required: [true, 'Password wajib diisi'],
    minlength: 6,
  },
  displayName: { 
    type: String, 
    default: '',
    maxlength: 50,
  },
  // --- TAMBAHKAN FIELD BARU DI SINI ---
  bio: {
    type: String,
    default: 'Pengguna baru LinkHub!',
    maxlength: 160, // Mirip seperti batas karakter Twitter
  },
  avatarUrl: { type: String, default: 'https://placehold.co/100x100/121212/EAEAEA?text=User' },
}, { timestamps: true });

// ... (sisa file tetap sama) ...
UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

UserSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);

