const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const contactRoutes = require('./routes/contact');

const app = express();

app.use(morgan('dev'));
app.use(express.json({ limit: '1mb' }));

app.use(cors());

app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.use('/api/contact', contactRoutes);

// 404
app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err, _req, res, _next) => {
  res.status(500).json({ error: err.message || 'Server error' });
});

module.exports = app;

