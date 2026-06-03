const ContactMessage = require('../models/ContactMessage');

exports.createContactMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Basic validation
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: 'name, email, subject, message are required' });
    }

    const contactMessage = await ContactMessage.create({ name, email, subject, message });
    return res.status(201).json(contactMessage);
  } catch (err) {
    return res.status(500).json({ error: 'Failed to create contact message' });
  }
};

exports.getContactMessages = async (_req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 }).limit(200);
    return res.json(messages);
  } catch (err) {
    return res.status(500).json({ error: 'Failed to fetch contact messages' });
  }
};

