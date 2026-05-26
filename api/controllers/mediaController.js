const asyncHandler = require('express-async-handler');
const Media = require('../models/Media');

const getMedia = asyncHandler(async (req, res) => {
  const media = await Media.findOne();
  if (!media) {
    res.status(404);
    throw new Error('Media not available yet');
  }
  res.json(media);
});

const updateMedia = asyncHandler(async (req, res) => {
  const updateData = req.body;
  let media = await Media.findOne();

  if (!media) {
    media = await Media.create(updateData);
  } else {
    Object.assign(media, updateData);
    await media.save();
  }

  res.json(media);
});

module.exports = {
  getMedia,
  updateMedia,
};
