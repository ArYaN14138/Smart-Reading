const mongoose = require('mongoose');

async function connectDatabase() {
  if (!process.env.MONGODB_URI) {
    throw new Error(
      'MONGODB_URI is missing. Create server/.env from server/.env.example and set a valid MongoDB connection string.',
    );
  }

  await mongoose.connect(process.env.MONGODB_URI);
  console.log('MongoDB connected');
}

module.exports = connectDatabase;
