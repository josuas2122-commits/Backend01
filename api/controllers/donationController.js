const asyncHandler = require('express-async-handler');
const Razorpay = require('razorpay');
const crypto = require('crypto');
const Donation = require('../models/Donation');

let razorpay = null;
if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
  try {
    razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
  } catch (error) {
    console.warn('Failed to initialize Razorpay:', error.message);
  }
} else {
  console.warn('Razorpay keys missing from environment. Payment gateway disabled.');
}

const donationOptions = asyncHandler(async (req, res) => {
  const donationTiers = [
    { label: 'Faith Seed', amount: 500, currency: 'INR' },
    { label: 'Blessing Gift', amount: 1500, currency: 'INR' },
    { label: 'Legacy Offering', amount: 5000, currency: 'INR' },
  ];
  const currencies = ['INR', 'USD', 'EUR'];
  res.json({ donationTiers, currencies });
});

const createDonationOrder = asyncHandler(async (req, res) => {
  const { fullName, email, phone, amount, currency, message, type } = req.body;

  if (!fullName || !phone || !amount || !currency) {
    res.status(400);
    throw new Error('Full name, phone, amount, and currency are required');
  }

  const orderAmount = Math.round(Number(amount) * 100);
  if (orderAmount < 100) {
    res.status(400);
    throw new Error('Minimum donation amount is ₹1 (100 paise)');
  }
  const options = {
    amount: orderAmount,
    currency,
    receipt: `donation_${Date.now()}`,
    payment_capture: 1,
  };

  if (!razorpay) {
    res.status(500);
    throw new Error('Payment gateway is not configured. Please contact the administrator.');
  }

  const order = await razorpay.orders.create(options);

  const donation = await Donation.create({
    fullName,
    email,
    phone,
    amount,
    currency,
    message,
    type,
    razorpayOrderId: order.id,
    status: 'created',
  });

  res.json({ order: { ...order, key_id: process.env.RAZORPAY_KEY_ID }, donationId: donation._id });
});

const verifyDonation = asyncHandler(async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    res.status(400);
    throw new Error('Payment verification details are required');
  }

  const body = razorpay_order_id + '|' + razorpay_payment_id;
  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(body.toString())
    .digest('hex');

  if (expectedSignature !== razorpay_signature) {
    res.status(400);
    throw new Error('Payment verification failed');
  }

  const donation = await Donation.findOne({ razorpayOrderId: razorpay_order_id });
  if (!donation) {
    res.status(404);
    throw new Error('Donation record not found');
  }

  donation.status = 'paid';
  donation.razorpayPaymentId = razorpay_payment_id;
  donation.razorpaySignature = razorpay_signature;
  await donation.save();

  res.json({ message: 'Donation verified successfully', donation });
});

const getDonations = asyncHandler(async (req, res) => {
  const donations = await Donation.find().sort({ createdAt: -1 });
  res.json(donations);
});

const clearDonations = asyncHandler(async (req, res) => {
  await Donation.deleteMany({});
  res.json({ message: 'All donations cleared' });
});

const deleteDonation = asyncHandler(async (req, res) => {
  const donation = await Donation.findById(req.params.id);
  if (!donation) {
    res.status(404);
    throw new Error('Donation not found');
  }
  await donation.deleteOne();
  res.json({ message: 'Donation removed' });
});

const getBankDetails = asyncHandler(async (req, res) => {
  const holder = process.env.BANK_HOLDER || 'Glory of Jesus Assembly';
  const rawAccount = process.env.BANK_ACCOUNT || '6442906994';
  const ifsc = process.env.BANK_IFSC || 'IDIB000G059';
  const bank = process.env.BANK_NAME || 'INDIAN BANK';

  res.json({
    holder,
    account: rawAccount,
    ifsc,
    bank
  });
});

module.exports = {
  donationOptions,
  createDonationOrder,
  verifyDonation,
  getDonations,
  deleteDonation,
  clearDonations,
  getBankDetails,
};
