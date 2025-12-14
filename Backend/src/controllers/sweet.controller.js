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

exports.purchaseSweet = async (req, res) => {
    try {
        const sweet = await sweetService.purchaseSweet(req.params.id);
        return res.status(200).json(sweet);
    } catch (err) {
        return res.status(400).json({ message: err.message });
    }
};

// 🟢 RESTOCK (admin)
exports.restockSweet = async (req, res) => {
    try {
        const { quantity } = req.body;
        if (quantity == null) {
            return res.status(400).json({ message: "Quantity required" });
        }

        const sweet = await sweetService.restockSweet(
            req.params.id,
            Number(quantity)
        );
        return res.status(200).json(sweet);
    } catch (err) {
        // role middleware already handles 403
        return res.status(400).json({ message: err.message });
    }
};