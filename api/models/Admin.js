const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  role: { type: String, default: 'admin' },
  passwordResetCode: { type: String, select: false },
  passwordResetExpires: { type: Date },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Admin', adminSchema);
