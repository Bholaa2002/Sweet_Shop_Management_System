const Sweet = require("../models/Sweet");

exports.createSweet = async (req, res) => {
    try {
        const { name, category, price, quantity } = req.body;

        if (!name || !category || price == null || quantity == null) {
            return res.status(400).json({ message: "All fields required" });
        }

        const sweet = await Sweet.create({
            name,
            category,
            price,
            quantity,
        });

        return res.status(201).json(sweet);
    } catch (error) {
        return res.status(500).json({ message: "Server error" });
    }
};
