const express = require("express");
const router = express.Router();

const User = require("../models/User");

// =====================================
// 💰 CHECK BALANCE (WITH PIN)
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

    // 🔐 PIN check (string safe)
    if (String(user.pin) !== String(pin)) {
      return res.status(401).json({
        message: "Invalid PIN"
      });
    }

    // 💰 FIX: ensure balance always exists
    const balance = user.balance ?? 0;

    console.log("BALANCE:", balance);

    res.json({
      balance
    });

  } catch (error) {
    console.log("BALANCE ERROR:", error);
    res.status(500).json({
      message: "Server Error"
    });
  }
});

module.exports = router;