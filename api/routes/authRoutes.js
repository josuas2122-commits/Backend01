const express = require('express');
const { loginAdmin, forgotPassword, registerAdmin, getAdmins, getAdminProfile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();
router.post('/login', loginAdmin);
router.post('/forgot-password', forgotPassword);
router.get('/admins', protect, getAdmins);
router.post('/register', protect, registerAdmin);
router.get('/profile', protect, getAdminProfile);

module.exports = router;
