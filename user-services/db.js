const mongoose = require("mongoose");

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("User Service: MongoDB connected");
  } catch (err) {
    console.error("User Service: MongoDB connection error:", err.message);
    process.exit(1);
  }
}

module.exports = connectDB;
