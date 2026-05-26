const express = require('express');
const { getMedia, updateMedia } = require('../controllers/mediaController');
const router = express.Router();

router.get('/', getMedia);
router.post('/', updateMedia);

module.exports = router;
