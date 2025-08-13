const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
  try {
    // Thử kết nối MongoDB Atlas trước
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB Atlas Connected!");
  } catch (error) {
    console.error("MongoDB Atlas connection error:", error.message);
    console.log("Attempting to connect to local MongoDB...");
    
    try {
      // Fallback to local MongoDB
      await mongoose.connect("mongodb://localhost:27017/ImageReviewAppDb");
      console.log("Local MongoDB Connected!");
    } catch (localError) {
      console.error("Local MongoDB connection error:", localError.message);
      console.log("Please either:");
      console.log("1. Whitelist your IP in MongoDB Atlas");
      console.log("2. Install and start local MongoDB");
      console.log("3. Check your connection string");
      process.exit(1);
    }
  }
};

module.exports = connectDB;
