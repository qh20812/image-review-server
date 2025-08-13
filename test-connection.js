const mongoose = require("mongoose");
require("dotenv").config();

async function testConnection() {
  try {
    console.log("Testing MongoDB connection...");
    console.log("Connection string:", process.env.MONGODB_URI.replace(/:[^:]*@/, ":****@"));
    
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ MongoDB connection successful!");
    
    // Test basic operations
    const testSchema = new mongoose.Schema({ test: String });
    const TestModel = mongoose.model("Test", testSchema);
    
    const doc = new TestModel({ test: "connection test" });
    await doc.save();
    console.log("✅ Database write test successful!");
    
    await TestModel.deleteOne({ test: "connection test" });
    console.log("✅ Database delete test successful!");
    
    await mongoose.connection.close();
    console.log("✅ Connection closed successfully!");
    
  } catch (error) {
    console.error("❌ Connection failed:");
    console.error("Error:", error.message);
    
    if (error.message.includes("IP")) {
      console.log("\n🔧 Solution: Add your IP to MongoDB Atlas whitelist:");
      console.log("1. Go to https://cloud.mongodb.com/");
      console.log("2. Select your cluster");
      console.log("3. Go to Network Access");
      console.log("4. Click 'Add IP Address'");
      console.log("5. Add current IP or use 0.0.0.0/0 for development");
    }
    
    if (error.message.includes("authentication")) {
      console.log("\n🔧 Solution: Check username/password in connection string");
    }
  }
}

testConnection();
