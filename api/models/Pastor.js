const mongoose = require('mongoose');

const photoSchema = new mongoose.Schema({
  url: { type: String, required: true },
  caption: String,
});

const statSchema = new mongoose.Schema({
  label: String,
  value: String,
});

const pastorSchema = new mongoose.Schema({
  type: { type: String, enum: ['lead', 'cofounder', 'pastor', 'sister', 'other'], default: 'pastor' },
  name: { type: String, required: true },
  role: String,
  spouse: String,
  description: String,
  quote: String,
  connectLink: String,
  learnMoreLink: String,
  stats: [statSchema],
  photos: [photoSchema],
}, {
  timestamps: true,
});

module.exports = mongoose.model('Pastor', pastorSchema);