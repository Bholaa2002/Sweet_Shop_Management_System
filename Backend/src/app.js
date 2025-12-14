const express = require("express");
const connectDB = require("./config/db");

const app = express();

app.use(express.json());

// connect DB for tests + runtime
connectDB();

// routes
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/sweets", require("./routes/sweet.routes"));


module.exports = app;
