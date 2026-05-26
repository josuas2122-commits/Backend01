const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema({
  title: String,
  type: { type: String, default: 'youtube' },
  url: String,
  label: String,
});

const gallerySchema = new mongoose.Schema({
  title: String,
  imageUrl: String,
});

const mediaSchema = new mongoose.Schema({
  videos: [videoSchema],
  gallery: [gallerySchema],
}, {
  timestamps: true,
});

module.exports = mongoose.model('Media', mediaSchema);
