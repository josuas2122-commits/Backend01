const asyncHandler = require('express-async-handler');
const Contact = require('../models/Contact');

const createContact = asyncHandler(async (req, res) => {
  const { name, phone, email, prayerType, sendVia, message } = req.body;

  if (!name || !phone) {
    res.status(400);
    throw new Error('Name and phone are required');
  }

  const contact = await Contact.create({
    name,
    phone,
    email,
    prayerType,
    sendVia,
    message,
  });

  res.status(201).json({ message: 'Contact request submitted', contact });
});

const getContacts = asyncHandler(async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 });
  res.json(contacts);
});

module.exports = {
  createContact,
  getContacts,
};
