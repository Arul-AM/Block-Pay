const express = require("express");
const router = express.Router();

const Transaction = require("../models/Transaction");
const User = require("../models/User");

// =====================================
// 💸 PAY ROUTE (FIXED + SAFE)
// =====================================
router.post("/pay", async (req, res) => {
  try {

    const { senderUID, receiverUID, amount, pin } = req.body;

    console.log("PAY REQUEST:", req.body);

    // 🔍 Validate input
    if (!senderUID || !receiverUID || !amount || !pin) {
      return res.status(400).json({
        message: "All fields required"
      });
    }

    // 🔍 Find users
    const sender = await User.findOne({ uid: senderUID });
    const receiver = await User.findOne({ uid: receiverUID });

    if (!sender) {
      return res.status(404).json({ message: "Sender not found" });
    }

    if (!receiver) {
      return res.status(404).json({ message: "Receiver not found" });
    }

    // 🔐 FIX: safe PIN check
    if (String(sender.pin) !== String(pin)) {
      return res.status(401).json({ message: "Invalid PIN" });
    }

    const amt = Number(amount);

    if (isNaN(amt) || amt <= 0) {
      return res.status(400).json({ message: "Invalid amount" });
    }

    // 💰 FIX: safe balance check
    const senderBalance = sender.balance ?? 0;

    if (senderBalance < amt) {
      return res.status(400).json({
        message: "Insufficient balance"
      });
    }

    // 💸 UPDATE BALANCE
    sender.balance = senderBalance - amt;
    receiver.balance = (receiver.balance ?? 0) + amt;

    // 💾 SAVE BOTH
    await sender.save();
    await receiver.save();

    // 🧾 SAVE TRANSACTION
    const newTxn = new Transaction({
      sender: senderUID,
      receiver: receiverUID,
      amount: amt,
      createdAt: new Date() // ✅ ensure timestamp
    });

    await newTxn.save();

    res.json({
      message: "Transaction successful ✅"
    });

  } catch (error) {
    console.log("PAY ERROR:", error);
    res.status(500).json({
      message: "Server Error"
    });
  }
});

// =====================================
// 📜 GET TRANSACTIONS
// =====================================
router.get("/transactions/:uid", async (req, res) => {
  try {

    const { uid } = req.params;

    const data = await Transaction.find({
      $or: [
        { sender: uid },
        { receiver: uid }
      ]
    }).sort({ createdAt: -1 });

    res.json(data);

  } catch (error) {
    console.log("TRANSACTION ERROR:", error);
    res.status(500).json({
      message: "Server Error"
    });
  }
});

module.exports = router;