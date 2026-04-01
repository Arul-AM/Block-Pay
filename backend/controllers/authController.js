const User = require("../models/User");

// ======================
// 🔐 REGISTER USER
// ======================
exports.registerUser = async (req, res) => {
  try {

    const { name, pin } = req.body;

    // ✅ validation
    if (!name || !pin) {
      return res.status(400).json({
        message: "Name and PIN required"
      });
    }

    // 🆔 generate UID
    const uid = "UID" + Math.floor(1000 + Math.random() * 9000);

    const newUser = new User({
      uid,
      name,
      pin,
      coins: 100
    });

    await newUser.save();

    res.json({
      message: "Registration successful",
      uid
    });

  } catch (error) {

    console.log("REGISTER ERROR:", error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};


// ======================
// 🔐 LOGIN USER
// ======================
exports.loginUser = async (req, res) => {
  try {

    const { uid, pin } = req.body;

    // 🔍 find user
    const user = await User.findOne({ uid });

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    // 🔐 check PIN
    if (user.pin !== pin) {
      return res.status(401).json({
        message: "Invalid PIN"
      });
    }

    res.json({
      message: "Login successful",
      uid: user.uid,
      name: user.name
    });

  } catch (error) {

    console.log("LOGIN ERROR:", error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};