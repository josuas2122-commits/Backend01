const asyncHandler = require('express-async-handler');
const Prayer = require('../models/Prayer');

exports.getPrayers = asyncHandler(async (req, res) => {
  const prayers = await Prayer.find().sort({ createdAt: -1 });
  res.status(200).json(prayers);
});

exports.createPrayer = asyncHandler(async (req, res) => {
  const { name, email, type, request } = req.body;
  if (!name || !email || !request) {
    return res.status(400).json({ message: 'Missing required fields' });
  }
  const prayer = await Prayer.create({ name, email, type, request });
  res.status(201).json(prayer);
});

exports.updatePrayer = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const prayer = await Prayer.findByIdAndUpdate(id, req.body, { new: true });
  if (!prayer) return res.status(404).json({ message: 'Prayer not found' });
  res.status(200).json(prayer);
});

exports.deletePrayer = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const prayer = await Prayer.findByIdAndDelete(id);
  if (!prayer) return res.status(404).json({ message: 'Prayer not found' });
  res.status(200).json({ message: 'Prayer deleted' });
});
