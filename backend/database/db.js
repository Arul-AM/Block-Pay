const mongoose = require("mongoose");

const connectDB = async () => {
  try {

    await mongoose.connect(
  "mongodb+srv://blockpay:blockpay123@blockpay.5aaudcl.mongodb.net/?appName=blockpay"
);

    console.log("✅ MongoDB Atlas Connected");

  } catch (error) {

    console.log("❌ DB ERROR:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;