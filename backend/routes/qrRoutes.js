const express = require("express");
const router = express.Router();

const { generateQR } = require("../controllers/qrController");

router.get("/qr/:uid", generateQR);

module.exports = router;