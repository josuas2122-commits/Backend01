const express = require('express');
const router = express.Router();
const {
  getMinistries,
  getMinistryByType,
  createMinistry,
  updateMinistry,
  deleteMinistry
} = require('../controllers/ministryController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(getMinistries)
  .post(protect, createMinistry);

router.route('/type/:type')
  .get(getMinistryByType);

router.route('/:id')
  .put(protect, updateMinistry)
  .delete(protect, deleteMinistry);

module.exports = router;
