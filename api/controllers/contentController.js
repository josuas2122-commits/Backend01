const asyncHandler = require('express-async-handler');
const Content = require('../models/Content');

const getContent = asyncHandler(async (req, res) => {
  const content = await Content.findOne();
  if (!content) {
    res.status(404);
    throw new Error('Content not available yet');
  }
  res.json(content);
});

const updateContent = asyncHandler(async (req, res) => {
  const updateData = req.body;
  let content = await Content.findOne();

  if (!content) {
    content = await Content.create(updateData);
  } else {
    Object.assign(content, updateData);
    await content.save();
  }

  res.json(content);
});

module.exports = {
  getContent,
  updateContent,
};
