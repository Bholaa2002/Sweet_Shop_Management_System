const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config(); // 🔥 THIS IS THE KEY FIX

const connectDB = require("./config/db");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// connect DB
connectDB();

// routes
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/sweets", require("./routes/sweet.routes"));

module.exports = app;
