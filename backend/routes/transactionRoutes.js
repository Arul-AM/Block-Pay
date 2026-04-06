const express = require("express");
const router = express.Router();

const Transaction = require("../models/Transaction");
const User = require("../models/User");
const MasterWallet = require("../models/MasterWallet");
const blockchain = require("../blockchain/blockchain");

// =====================================
// 💸 PAY ROUTE (MASTER WALLET VERSION)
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

    // 🔐 PIN check
    if (String(sender.pin) !== String(pin)) {
      return res.status(401).json({ message: "Invalid PIN" });
    }

    const amt = Number(amount);

    if (isNaN(amt) || amt <= 0) {
      return res.status(400).json({ message: "Invalid amount" });
    }

    // =====================================
    // 🏦 MASTER WALLET LOGIC
    // =====================================
    const master = await MasterWallet.findOne();

    if (!master) {
      return res.status(500).json({
        message: "Master wallet not initialized"
      });
    }

    const coinValue = master.totalINR / master.totalCoins;

    const coinsToSend = amt / coinValue;

    console.log("COIN VALUE:", coinValue);
    console.log("COINS TO SEND:", coinsToSend);

    // 💰 Check sender coins
    if ((sender.coins ?? 0) < coinsToSend) {
      return res.status(400).json({
        message: "Insufficient coins"
      });
    }

    // =====================================
    // 💸 UPDATE COINS
    // =====================================
    sender.coins = (sender.coins ?? 0) - coinsToSend;
    receiver.coins = (receiver.coins ?? 0) + coinsToSend;

    await sender.save();
    await receiver.save();

    // =====================================
    // 🔗 BLOCKCHAIN ENTRY
    // =====================================
    const block = blockchain.addBlock({
      sender: senderUID,
      receiver: receiverUID,
      amountINR: amt,
      coins: coinsToSend,
      coinValue
    });

    // =====================================
    // 🧾 SAVE TRANSACTION
    // =====================================
    const newTxn = new Transaction({
      sender: senderUID,
      receiver: receiverUID,
      amountINR: amt,
      coins: coinsToSend,
      txId: block.hash
    });

    await newTxn.save();

    res.json({
      message: "Transaction successful ✅",
      txId: block.hash,
      coins: coinsToSend,
      coinValue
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