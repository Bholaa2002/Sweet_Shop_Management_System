const Sweet = require("../models/Sweet");

// CREATE (already exists)
exports.createSweet = async (req, res) => {
    try {
        const { name, category, price, quantity } = req.body;

        if (!name || !category || price == null || quantity == null) {
            return res.status(400).json({ message: "All fields required" });
        }

        const sweet = await Sweet.create({ name, category, price, quantity });
        return res.status(201).json(sweet);
    } catch (err) {
        return res.status(500).json({ message: "Server error" });
    }
};

// 🟢 LIST
exports.listSweets = async (req, res) => {
    const sweets = await Sweet.find();
    return res.status(200).json(sweets);
};

// 🟢 SEARCH
exports.searchSweets = async (req, res) => {
    const { name, category, minPrice, maxPrice } = req.query;

    const filter = {};
    if (name) filter.name = new RegExp(name, "i");
    if (category) filter.category = category;
    if (minPrice || maxPrice) {
        filter.price = {};
        if (minPrice) filter.price.$gte = Number(minPrice);
        if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    const sweets = await Sweet.find(filter);
    return res.status(200).json(sweets);
};

// 🟢 UPDATE (admin)
exports.updateSweet = async (req, res) => {
    const sweet = await Sweet.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    return res.status(200).json(sweet);
};

// 🟢 DELETE (admin)
exports.deleteSweet = async (req, res) => {
    await Sweet.findByIdAndDelete(req.params.id);
    return res.status(200).json({ message: "Sweet deleted" });
};
