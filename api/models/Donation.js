const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String },
  phone: { type: String },
  amount: { type: Number, required: true },
  currency: { type: String, required: true, default: 'INR' },
  message: { type: String },
  type: { type: String, default: 'General Donation' },
  status: { type: String, enum: ['created', 'paid', 'failed'], default: 'created' },
  razorpayOrderId: String,
  razorpayPaymentId: String,
  razorpaySignature: String,
}, {
  timestamps: true,
});

module.exports = mongoose.model('Donation', donationSchema);
