const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const User = require("../models/User"); // 🔥 ADD THIS

// =======================
// AUTH ROUTES
// =======================
router.post("/register", authController.registerUser);
router.post("/login", authController.loginUser);

// =======================
// 🔍 GET USER BY UID
// =======================
router.get("/user/:uid", async (req, res) => {
  try {

    const { uid } = req.params;

    console.log("Searching UID:", uid); // debug

    const user = await User.findOne({ uid });

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json({
      uid: user.uid,
      name: user.name
    });

  } catch (error) {
    console.log("USER FETCH ERROR:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;