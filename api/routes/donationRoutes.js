const express = require('express');
const {
  donationOptions,
  createDonationOrder,
  verifyDonation,
  getBankDetails,
} = require('../controllers/donationController');

const router = express.Router();
router.get('/options', donationOptions);
router.post('/create', createDonationOrder);
router.post('/verify', verifyDonation);
router.get('/bank-details', getBankDetails);

module.exports = router;
