const User = require("../models/User");
const generateToken = require("../utils/generateToken");
const { comparePassword } = require("../utils/password");

// REGISTER (already refactored)
exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields required" });
        }

        const existing = await User.findOne({ email });
        if (existing) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashed = await require("../utils/password").hashPassword(password);
        const user = await User.create({ name, email, password: hashed });

        const token = generateToken(user._id);
        return res.status(201).json({ token });
    } catch (err) {
        return res.status(500).json({ message: "Server error" });
    }
};

// 🟢 LOGIN (NEW)
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // missing fields
        if (!email || !password) {
            return res.status(400).json({ message: "Email and password required" });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        const isMatch = await comparePassword(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        const token = generateToken(user._id);
        return res.status(200).json({ token });
    } catch (err) {
        return res.status(500).json({ message: "Server error" });
    }
};
