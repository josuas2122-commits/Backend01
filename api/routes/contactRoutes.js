const express = require('express');
const { createContact, getContacts } = require('../controllers/contactController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();
router.post('/', createContact);
router.get('/', protect, getContacts);

module.exports = router;
