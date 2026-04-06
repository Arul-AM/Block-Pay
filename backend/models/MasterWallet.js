const mongoose = require("mongoose");

const masterWalletSchema = new mongoose.Schema({
  totalINR: Number,
  totalCoins: Number
});

module.exports = mongoose.model("MasterWallet", masterWalletSchema);