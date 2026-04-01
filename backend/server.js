const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const transactionRoutes = require("./routes/transactionRoutes");
const walletRoutes = require("./routes/walletRoutes");
const blockchainRoutes = require("./routes/blockchainRoutes");
const qrRoutes = require("./routes/qrRoutes");

const connectDB = require("./database/db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api", transactionRoutes);
app.use("/api", blockchainRoutes);
app.use("/api", walletRoutes);
app.use("/api", qrRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Block-Pay Backend Running...");
});

// Start server AFTER DB connects
const PORT = 5000;

const startServer = async () => {
  try {

    await connectDB();

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });

  } catch (error) {
    console.log("❌ Server failed:", error.message);
  }
};

startServer();