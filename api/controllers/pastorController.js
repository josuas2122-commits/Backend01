const asyncHandler = require('express-async-handler');
const Pastor = require('../models/Pastor');

const getPastors = asyncHandler(async (req, res) => {
  const pastors = await Pastor.find().sort({ type: 1, name: 1 });
  res.json(pastors);
});

const updatePastors = asyncHandler(async (req, res) => {
  const pastors = req.body.pastors;
  if (!Array.isArray(pastors)) {
    res.status(400);
    throw new Error('Pastors must be an array');
  }

  await Pastor.deleteMany({});
  const created = await Pastor.create(pastors);
  res.json(created);
});

module.exports = {
  getPastors,
  updatePastors,
};