const mongoose = require('mongoose');

const testimonySchema = new mongoose.Schema({
  name: { type: String, required: true },
  message: { type: String, required: true },
  role: { type: String, default: 'Testimony' },
  icon: { type: String, default: '🙏' },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Testimony', testimonySchema);