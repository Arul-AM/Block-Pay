const users = require("../models/userModel");
console.log(users);
const Blockchain = require("../../blockchain/blockchain");
const chain = new Blockchain();

exports.sendPayment = (req, res) => {

    const { senderUID, receiverUID, amount, pin } = req.body;

    const sender = users.find(user => user.uid === senderUID);
    const receiver = users.find(user => user.uid === receiverUID);

    if (!sender) return res.status(404).json({ message: "Sender not found" });
    if (!receiver) return res.status(404).json({ message: "Receiver not found" });

    if (sender.pin !== pin) {
        return res.status(401).json({ message: "Invalid PIN" });
    }

    if (sender.balance < amount) {
        return res.status(400).json({ message: "Insufficient balance" });
    }

    sender.balance -= amount;
    receiver.balance += amount;

    const transaction = {
        sender: senderUID,
        receiver: receiverUID,
        amount: amount,
        date: new Date()
    };

    sender.transactions.push(transaction);
    receiver.transactions.push(transaction);

    res.json({
        message: "Transaction successful",
        transaction
    });
    chain.addBlock(transaction);
};

exports.getTransactions = (req, res) => {

    const { uid } = req.params;

    const user = users.find(u => u.uid === uid);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    res.json(user.transactions);
};