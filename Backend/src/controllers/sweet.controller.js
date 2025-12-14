const sweetService = require("../services/sweet.service");

// CREATE
exports.createSweet = async (req, res) => {
    const { name, category, price, quantity } = req.body;

    if (!name || !category || price == null || quantity == null) {
        return res.status(400).json({ message: "All fields required" });
    }

    const sweet = await sweetService.createSweet({
        name,
        category,
        price,
        quantity,
    });

    return res.status(201).json(sweet);
};

// LIST
exports.listSweets = async (req, res) => {
    const sweets = await sweetService.listSweets();
    return res.status(200).json(sweets);
};

// SEARCH
exports.searchSweets = async (req, res) => {
    const sweets = await sweetService.searchSweets(req.query);
    return res.status(200).json(sweets);
};

// UPDATE
exports.updateSweet = async (req, res) => {
    const sweet = await sweetService.updateSweet(
        req.params.id,
        req.body
    );

    return res.status(200).json(sweet);
};

// DELETE
exports.deleteSweet = async (req, res) => {
    await sweetService.deleteSweet(req.params.id);
    return res.status(200).json({ message: "Sweet deleted" });
};
