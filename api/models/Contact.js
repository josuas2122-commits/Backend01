const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String },
  prayerType: { type: String, default: 'General Prayer Request' },
  sendVia: { type: String, enum: ['wa', 'sms'], default: 'wa' },
  message: { type: String },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Contact', contactSchema);
