const express = require("express");
const router = express.Router();

const User = require("../models/User");
const MasterWallet = require("../models/MasterWallet");

// =====================================
// 💰 CHECK WALLET (COINS + INR)
// =====================================
router.post("/balance", async (req, res) => {
  try {

    const { uid, pin } = req.body;

    console.log("BALANCE REQUEST:", req.body);

    // 🔍 Validate input
    if (!uid || !pin) {
      return res.status(400).json({
        message: "UID and PIN required"
      });
    }

    // 🔍 Find user
    const user = await User.findOne({ uid });

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    // 🔐 PIN check
    if (String(user.pin) !== String(pin)) {
      return res.status(401).json({
        message: "Invalid PIN"
      });
    }

    // =====================================
    // 🏦 MASTER WALLET
    // =====================================
    const master = await MasterWallet.findOne();

    if (!master) {
      return res.status(500).json({
        message: "Master wallet not found"
      });
    }

    const coinValue = master.totalINR / master.totalCoins;

    const coins = user.coins ?? 0;
    const balance = coins * coinValue;

    console.log("COINS:", coins);
    console.log("COIN VALUE:", coinValue);
    console.log("INR BALANCE:", balance);

    // =====================================
    // 📤 RESPONSE
    // =====================================
    res.json({
      coins,
      balance,
      coinValue
    });

  } catch (error) {
    console.log("BALANCE ERROR:", error);
    res.status(500).json({
      message: "Server Error"
    });
  }
});

module.exports = router;