const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");
const { createSweet } = require("../controllers/sweet.controller");

router.post("/", auth, role("admin"), createSweet);

module.exports = router;
