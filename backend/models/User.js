const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  uid: String,
  name: String,
  pin: String,

  balance: {               // ✅ FIXED
    type: Number,
    default: 1000          // 💰 default money
  }
});

module.exports = mongoose.model("User", userSchema);