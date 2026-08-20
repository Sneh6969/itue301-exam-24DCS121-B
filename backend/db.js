const mongoose = require("mongoose");

async function connectDB() {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    console.warn(
      "[DB] MONGO_URI not set in .env — MongoDB-backed routes (/api/v2/*) will not work until it is set."
    );
    return;
  }

  try {
    await mongoose.connect(uri);
    console.log("[DB] MongoDB connected successfully");
  } catch (err) {
    console.error("[DB] MongoDB connection error:", err.message);
  }
}

module.exports = connectDB;
