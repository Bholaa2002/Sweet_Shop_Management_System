const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

const {
    createSweet,
    listSweets,
    searchSweets,
    updateSweet,
    deleteSweet,
} = require("../controllers/sweet.controller");

// public
router.get("/", listSweets);
router.get("/search", searchSweets);

// admin only
router.post("/", auth, role("admin"), createSweet);
router.put("/:id", auth, role("admin"), updateSweet);
router.delete("/:id", auth, role("admin"), deleteSweet);

module.exports = router;
