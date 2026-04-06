const MasterWallet = require("../models/MasterWallet");

const getCoinValue = async () => {
  const wallet = await MasterWallet.findOne();

  return wallet.totalINR / wallet.totalCoins;
};

module.exports = { getCoinValue };