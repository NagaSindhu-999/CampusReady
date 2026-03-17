const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    console.warn(`=========================================
⚠️  WARNING: MongoDB is NOT connected!
1. If using Local MongoDB, ensure the 'MongoDB' service is running.
2. If using Cloud MongoDB, ensure your MONGO_URI is correct in .env
=========================================`);
  }
};

module.exports = connectDB;
