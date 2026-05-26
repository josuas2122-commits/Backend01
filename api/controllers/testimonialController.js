const asyncHandler = require('express-async-handler');
const Testimony = require('../models/Testimony');

const getTestimonials = asyncHandler(async (req, res) => {
  const testimonials = await Testimony.find().sort({ createdAt: -1 });
  res.json(testimonials);
});

const updateTestimonials = asyncHandler(async (req, res) => {
  const testimonials = req.body.testimonials;
  if (!Array.isArray(testimonials)) {
    res.status(400);
    throw new Error('Testimonials must be an array');
  }

  await Testimony.deleteMany({});
  const created = await Testimony.create(testimonials);
  res.json(created);
});

module.exports = {
  getTestimonials,
  updateTestimonials,
};