const mongoose = require('mongoose');

const prayerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    type: { type: String, enum: ['healing', 'family', 'financial', 'general', 'thanksgiving'], default: 'general' },
    request: { type: String, required: true },
    status: { type: String, enum: ['new', 'responded', 'archived'], default: 'new' },
    notes: String,
    respondedAt: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Prayer', prayerSchema);
