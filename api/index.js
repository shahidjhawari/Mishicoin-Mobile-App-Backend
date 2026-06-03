const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const connectDB = require("../src/config/db");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("../src/routes/authRoutes"));

app.get("/", (req, res) => {
  res.send("Mishicoin Backend Running");
});

const ensureDbConnection = async () => {
  if (mongoose.connection.readyState !== 1) {
    await connectDB();
  }
};

module.exports = async (req, res) => {
  try {
    await ensureDbConnection();
    return app(req, res);
  } catch (error) {
    console.error("Vercel DB connection error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};