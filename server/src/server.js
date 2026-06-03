require('dotenv').config();

const mongoose = require('mongoose');
const app = require('./app');
const { PORT, MONGO_URI } = require('./config/env');

async function start() {
  await mongoose.connect(MONGO_URI);
  // eslint-disable-next-line no-console
  console.log('MongoDB connected');

  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`API listening on port ${PORT}`);
  });
}

start().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exit(1);
});

