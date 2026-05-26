const mongoose = require('mongoose');

const ministrySchema = new mongoose.Schema({
  type: {
    type: String,
    required: true,
    enum: ['media', 'social', 'youth', 'children', 'general'],
    unique: true
  },
  title: { type: String, default: '' },
  heading: { type: String, default: '' },
  shortDescription: { type: String, default: '' },
  fullDescription: { type: String, default: '' },
  heroBanner: { type: String, default: '' },
  logoIcon: { type: String, default: '' },
  galleryImages: { type: [String], default: [] },
  videoLinks: { type: [String], default: [] },
  leaderName: { type: String, default: '' },
  contactDetails: { type: String, default: '' },
  schedule: { type: String, default: '' },
  activities: { type: String, default: '' },
  events: { type: String, default: '' },
  testimonySection: { type: String, default: '' },
  socialMediaLinks: { type: String, default: '' },
  buttonText: { type: String, default: '' },
  buttonUrl: { type: String, default: '' },
  
  // Visibility and ordering
  isActive: { type: Boolean, default: true },
  sortOrder: { type: Number, default: 0 },
  
  // Specific fields for Media Ministry
  mediaDetails: {
    mediaHeading: { type: String, default: '' },
    introText: { type: String, default: '' },
    youtubeVideos: { type: [String], default: [] },
    sermonVideos: { type: [String], default: [] },
    livestreamLinks: { type: [String], default: [] },
    featuredMedia: { type: String, default: '' },
    audioSermons: { type: [String], default: [] },
    mediaGallery: { type: [String], default: [] }
  }
}, { timestamps: true });

module.exports = mongoose.model('Ministry', ministrySchema);
