const users = require("../models/userModel");

exports.getWalletBalance = (req, res) => {

    const { uid } = req.params;

    const user = users.find(u => u.uid === uid);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    res.json({
        uid: user.uid,
        name: user.name,
        balance: user.balance
    });
};