const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
  sender: String,
  receiver: String,
  amount: Number
}, { timestamps: true }); // ✅ ADD THIS

module.exports = mongoose.model("Transaction", transactionSchema);