const asyncHandler = require('express-async-handler');
const Ministry = require('../models/Ministry');

// @desc    Get all ministries
// @route   GET /api/ministries
// @access  Public
const getMinistries = asyncHandler(async (req, res) => {
  const ministries = await Ministry.find({}).sort({ sortOrder: 1, createdAt: -1 });
  res.json(ministries);
});

// @desc    Get ministry by type
// @route   GET /api/ministries/:type
// @access  Public
const getMinistryByType = asyncHandler(async (req, res) => {
  const ministry = await Ministry.findOne({ type: req.params.type });
  if (ministry) {
    res.json(ministry);
  } else {
    res.status(404);
    throw new Error('Ministry not found');
  }
});

// @desc    Create a ministry
// @route   POST /api/ministries
// @access  Private/Admin
const createMinistry = asyncHandler(async (req, res) => {
  // Check if ministry of this type already exists
  const exists = await Ministry.findOne({ type: req.body.type });
  if (exists) {
    res.status(400);
    throw new Error(`Ministry of type '${req.body.type}' already exists`);
  }

  const ministry = new Ministry(req.body);
  const createdMinistry = await ministry.save();
  res.status(201).json(createdMinistry);
});

// @desc    Update a ministry
// @route   PUT /api/ministries/:id
// @access  Private/Admin
const updateMinistry = asyncHandler(async (req, res) => {
  const ministry = await Ministry.findById(req.params.id);

  if (ministry) {
    // Update generic fields
    ministry.title = req.body.title !== undefined ? req.body.title : ministry.title;
    ministry.heading = req.body.heading !== undefined ? req.body.heading : ministry.heading;
    ministry.shortDescription = req.body.shortDescription !== undefined ? req.body.shortDescription : ministry.shortDescription;
    ministry.fullDescription = req.body.fullDescription !== undefined ? req.body.fullDescription : ministry.fullDescription;
    ministry.heroBanner = req.body.heroBanner !== undefined ? req.body.heroBanner : ministry.heroBanner;
    ministry.logoIcon = req.body.logoIcon !== undefined ? req.body.logoIcon : ministry.logoIcon;
    ministry.galleryImages = req.body.galleryImages !== undefined ? req.body.galleryImages : ministry.galleryImages;
    ministry.videoLinks = req.body.videoLinks !== undefined ? req.body.videoLinks : ministry.videoLinks;
    ministry.leaderName = req.body.leaderName !== undefined ? req.body.leaderName : ministry.leaderName;
    ministry.contactDetails = req.body.contactDetails !== undefined ? req.body.contactDetails : ministry.contactDetails;
    ministry.schedule = req.body.schedule !== undefined ? req.body.schedule : ministry.schedule;
    ministry.activities = req.body.activities !== undefined ? req.body.activities : ministry.activities;
    ministry.events = req.body.events !== undefined ? req.body.events : ministry.events;
    ministry.testimonySection = req.body.testimonySection !== undefined ? req.body.testimonySection : ministry.testimonySection;
    ministry.socialMediaLinks = req.body.socialMediaLinks !== undefined ? req.body.socialMediaLinks : ministry.socialMediaLinks;
    ministry.buttonText = req.body.buttonText !== undefined ? req.body.buttonText : ministry.buttonText;
    ministry.buttonUrl = req.body.buttonUrl !== undefined ? req.body.buttonUrl : ministry.buttonUrl;
    ministry.isActive = req.body.isActive !== undefined ? req.body.isActive : ministry.isActive;
    ministry.sortOrder = req.body.sortOrder !== undefined ? req.body.sortOrder : ministry.sortOrder;

    // Update media specific fields
    if (req.body.mediaDetails) {
      ministry.mediaDetails = {
        ...ministry.mediaDetails,
        ...req.body.mediaDetails
      };
    }

    const updatedMinistry = await ministry.save();
    res.json(updatedMinistry);
  } else {
    res.status(404);
    throw new Error('Ministry not found');
  }
});

// @desc    Delete a ministry
// @route   DELETE /api/ministries/:id
// @access  Private/Admin
const deleteMinistry = asyncHandler(async (req, res) => {
  const ministry = await Ministry.findById(req.params.id);

  if (ministry) {
    await ministry.deleteOne();
    res.json({ message: 'Ministry removed' });
  } else {
    res.status(404);
    throw new Error('Ministry not found');
  }
});

module.exports = {
  getMinistries,
  getMinistryByType,
  createMinistry,
  updateMinistry,
  deleteMinistry
};
