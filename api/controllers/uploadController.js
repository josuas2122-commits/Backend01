const asyncHandler = require('express-async-handler');

const uploadFile = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error('No file uploaded');
  }

  const type = req.query.type;
  let publicUrl = `/uploads/${req.file.filename}`;
  if (type === 'pastor') {
    publicUrl = `/uploads/pastor/${req.file.filename}`;
  } else if (type === 'cofounder') {
    publicUrl = `/uploads/cofounder/${req.file.filename}`;
  }

  res.json({ url: publicUrl, filename: req.file.filename });
});

module.exports = {
  uploadFile,
};
