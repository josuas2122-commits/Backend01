const asyncHandler = require('express-async-handler');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '12h' });
};

const loginAdmin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error('Email and password are required');
  }

  const admin = await Admin.findOne({ email: email.toLowerCase() });
  if (!admin) {
    res.status(401);
    throw new Error('Invalid credentials');
  }

  const isMatch = await bcrypt.compare(password, admin.password);
  if (!isMatch) {
    res.status(401);
    throw new Error('Invalid credentials');
  }

  res.json({
    token: generateToken(admin._id),
    admin: {
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
    },
  });
});


const forgotPassword = asyncHandler(async (req, res) => {
  const { username, authenticator, password, confirmPassword } = req.body;
  const allowedAuthenticator = 'GJARaVi2026@7476';
  const defaultEmail = 'admin@gloryofjesusassembly.in';

  if (!username || !authenticator || !password || !confirmPassword) {
    res.status(400);
    throw new Error('Username, authenticator, and both password fields are required');
  }

  if (authenticator !== allowedAuthenticator) {
    res.status(401);
    throw new Error('Invalid authenticator code');
  }

  if (password !== confirmPassword) {
    res.status(400);
    throw new Error('Passwords do not match');
  }

  let admin = await Admin.findOne({ email: defaultEmail.toLowerCase() });
  if (!admin) {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    admin = await Admin.create({
      email: defaultEmail.toLowerCase(),
      name: username,
      password: hashedPassword,
      role: 'admin',
    });
    return res.json({ message: 'Admin account created and password set successfully. You can now sign in.' });
  }

  admin.name = username;
  const salt = await bcrypt.genSalt(10);
  admin.password = await bcrypt.hash(password, salt);
  await admin.save();

  res.json({ message: 'Password reset successfully. You can now sign in with the new password.' });
});

const registerAdmin = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    res.status(400);
    throw new Error('Name, email, and password are required');
  }

  const existing = await Admin.findOne({ email: email.toLowerCase() });
  if (existing) {
    res.status(400);
    throw new Error('An admin with that email already exists');
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);
  const newAdmin = await Admin.create({ name, email: email.toLowerCase(), password: hashedPassword, role: 'admin' });

  res.status(201).json({ id: newAdmin._id, name: newAdmin.name, email: newAdmin.email, role: newAdmin.role });
});

const getAdmins = asyncHandler(async (req, res) => {
  const admins = await Admin.find().select('-password -passwordResetCode -passwordResetExpires');
  res.json(admins);
});

const getAdminProfile = asyncHandler(async (req, res) => {
  const admin = await Admin.findById(req.admin.id).select('-password');
  if (!admin) {
    res.status(404);
    throw new Error('Admin not found');
  }
  res.json(admin);
});

module.exports = {
  loginAdmin,
  forgotPassword,
  registerAdmin,
  getAdmins,
  getAdminProfile,
};
