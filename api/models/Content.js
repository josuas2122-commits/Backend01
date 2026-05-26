const mongoose = require('mongoose');

const heroSchema = new mongoose.Schema({
  eyebrow: String,
  titleLine1: String,
  titleLine2: String,
  description: String,
  typedWords: [String],
});

const pastorSchema = new mongoose.Schema({
  role: String,
  name: String,
  spouse: String,
  description: String,
  quote: String,
  stats: [{ label: String, value: String }],
  connectLink: String,
  learnMoreLink: String,
  image: String,
  photos: [{ url: String, isPrimary: Boolean }]
});

const sectionSchema = new mongoose.Schema({
  title: String,
  subtitle: String,
  description: String,
  bullets: [String],
});

const contentSchema = new mongoose.Schema({
  siteTitle: { type: String, default: 'Glory of Jesus Assembly' },
  hero: heroSchema,
  pastor: pastorSchema,
  sister: pastorSchema,
  vmv: [{ title: String, description: String, emoji: String }],
  prayerCounters: [{ label: String, value: String }],
  services: [{ day: String, name: String, time: String, icon: String }],
  contact: {
    intro: String,
    email: String,
    whatsapp: String,
    phone: String,
    youtube: String,
    address: String,
    timetable: [{ day: String, time: String }],
  },
  aboutIntro: String,
  aboutStory: String,
  location: {
    mapUrl: String,
    headline: String,
    note: String,
  },
  donation: {
    heading: String,
    description: String,
    noticeTitle: String,
    noticeDescription: String,
    cards: [{ title: String, description: String, actionText: String, actionType: String, actionUrl: String }],
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Content', contentSchema);
