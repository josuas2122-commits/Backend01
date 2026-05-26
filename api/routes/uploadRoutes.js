const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();
const uploadPath = path.join(__dirname, '../../uploads');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let dest = uploadPath;
    const type = req.query.type;
    
    if (file.fieldname === 'leadPastor' || type === 'pastor') {
      dest = path.join(uploadPath, 'pastor');
    } else if (file.fieldname === 'coFounder' || type === 'cofounder') {
      dest = path.join(uploadPath, 'cofounder');
    }
    
    // Ensure directory exists
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }
    cb(null, dest);
  },
  filename: (req, file, cb) => {
    const safeName = `${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
    cb(null, safeName);
  },
});

const fileFilter = (req, file, cb) => {
  // Accept images only
  if (!file.originalname.match(/\.(jpg|jpeg|png|webp)$/i)) {
    return cb(new Error('Only image files are allowed!'), false);
  }
  cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

// Existing route for single uploads
const { uploadFile } = require('../controllers/uploadController');
router.post('/', protect, upload.single('file'), uploadFile);

// New route for profile uploads with specific fields
router.post('/profiles', protect, upload.fields([
  { name: 'leadPastor', maxCount: 1 },
  { name: 'coFounder', maxCount: 1 }
]), (req, res) => {
  const response = {};
  if (req.files && req.files['leadPastor']) {
    response.leadPastor = `/uploads/pastor/${req.files['leadPastor'][0].filename}`;
  }
  if (req.files && req.files['coFounder']) {
    response.coFounder = `/uploads/cofounder/${req.files['coFounder'][0].filename}`;
  }
  res.json(response);
});

module.exports = router;
