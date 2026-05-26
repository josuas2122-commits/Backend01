const path = require('path');
const fs = require('fs');
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const multer = require('multer');
const connectDB = require('./config/db');
const { notFound, errorHandler } = require('./api/middleware/errorMiddleware');

// Look for .env in the root folder, fallback to backend folder
const envPath = fs.existsSync(path.join(__dirname, '../.env')) 
  ? path.join(__dirname, '../.env') 
  : path.join(__dirname, '.env');
dotenv.config({ path: envPath });

connectDB();

const app = express();
app.use(express.json());
app.use(cors());
app.use(morgan('dev'));

const authRoutes = require('./api/routes/authRoutes');
const contentRoutes = require('./api/routes/contentRoutes');
const mediaRoutes = require('./api/routes/mediaRoutes');
const donationRoutes = require('./api/routes/donationRoutes');
const contactRoutes = require('./api/routes/contactRoutes');
const uploadRoutes = require('./api/routes/uploadRoutes');
const pastorRoutes = require('./api/routes/pastorRoutes');
const testimonialRoutes = require('./api/routes/testimonialRoutes');
const adminRoutes = require('./api/routes/adminRoutes');
const chatRoutes = require('./api/routes/chatRoutes');
const ministryRoutes = require('./api/routes/ministryRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/media', mediaRoutes);
app.use('/api/pastors', pastorRoutes);
app.use('/api/testimonials', testimonialRoutes);
app.use('/api/donations', donationRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/ministries', ministryRoutes);

// Admin Profile Upload Route
const adminStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, 'uploads'));
  },
  filename: (req, file, cb) => {
    if (file.fieldname === 'pastor_photo') cb(null, 'pastor.jpg');
    else if (file.fieldname === 'cofounder_photo') cb(null, 'cofounder.jpg');
  }
});

const adminUpload = multer({ 
  storage: adminStorage,
  fileFilter: (req, file, cb) => {
    if (!file.originalname.match(/\.(jpg|jpeg|png|webp)$/i)) {
      return cb(new Error('Only image files are allowed!'), false);
    }
    cb(null, true);
  },
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB
});

app.post('/admin/upload-profiles', adminUpload.fields([
  { name: 'pastor_photo', maxCount: 1 },
  { name: 'cofounder_photo', maxCount: 1 }
]), (req, res) => {
  res.redirect('/admin/dashboard.html?success=true');
});

// Serve static assets securely
app.use('/admin', express.static(path.join(__dirname, '../frontend/admin')));
app.use('/css', express.static(path.join(__dirname, '../frontend/css')));
app.use('/js', express.static(path.join(__dirname, '../frontend/js')));
app.use('/images', express.static(path.join(__dirname, '../frontend/images')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/components', express.static(path.join(__dirname, '../frontend/components')));

// Serve HTML pages explicitly to prevent exposing backend files
const pages = [
  'index.html',
  'youth-ministries.html',
  'social-ministries.html',
  'children-ministries.html',
  'media-ministries.html'
];
pages.forEach(page => app.use(`/${page}`, express.static(path.join(__dirname, '../frontend', page))));

// Route / to index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
