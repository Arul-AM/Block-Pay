const Blockchain = require("../../blockchain/blockchain");

const chain = new Blockchain();

exports.getBlockchain = (req, res) => {
    res.json(chain.chain);
};