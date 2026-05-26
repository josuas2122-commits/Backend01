const express = require('express');
const { getPastors } = require('../controllers/pastorController');
const router = express.Router();
router.get('/', getPastors);
module.exports = router;