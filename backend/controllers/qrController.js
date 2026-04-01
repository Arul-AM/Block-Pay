const QRCode = require("qrcode");

exports.generateQR = async (req, res) => {

    const { uid } = req.params;

    try {

        const qrData = `blockpay:${uid}`;

        const qrImage = await QRCode.toDataURL(qrData);

        res.json({
            uid,
            qr: qrImage
        });

    } catch (error) {

        res.status(500).json({
            message: "QR generation failed"
        });

    }
};