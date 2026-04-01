const express = require("express");
const router = express.Router();

const { getBlockchain } = require("../controllers/blockchainController");

router.get("/blockchain", getBlockchain);

module.exports = router;