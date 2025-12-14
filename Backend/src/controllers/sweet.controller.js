const sweetService = require("../services/sweet.service");

/**
 * CREATE Sweet (Admin)
 */
exports.createSweet = async (req, res) => {
    try {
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
    } catch (err) {
        return res.status(err.statusCode || 500).json({
            message: err.message || "Server error",
        });
    }
};

/**
 * LIST all sweets (Public)
 */
exports.listSweets = async (req, res) => {
    try {
        const sweets = await sweetService.listSweets();
        return res.status(200).json(sweets);
    } catch (err) {
        return res.status(500).json({ message: "Server error" });
    }
};

/**
 * SEARCH sweets (Public)
 */
exports.searchSweets = async (req, res) => {
    try {
        const sweets = await sweetService.searchSweets(req.query);
        return res.status(200).json(sweets);
    } catch (err) {
        return res.status(500).json({ message: "Server error" });
    }
};

/**
 * UPDATE sweet (Admin)
 */
exports.updateSweet = async (req, res) => {
    try {
        const sweet = await sweetService.updateSweet(
            req.params.id,
            req.body
        );

        return res.status(200).json(sweet);
    } catch (err) {
        return res.status(err.statusCode || 400).json({
            message: err.message,
        });
    }
};

/**
 * DELETE sweet (Admin)
 */
exports.deleteSweet = async (req, res) => {
    try {
        await sweetService.deleteSweet(req.params.id);
        return res.status(200).json({ message: "Sweet deleted" });
    } catch (err) {
        return res.status(err.statusCode || 400).json({
            message: err.message,
        });
    }
};

/**
 * PURCHASE sweet (User)
 */
exports.purchaseSweet = async (req, res) => {
    try {
        const sweet = await sweetService.purchaseSweet(req.params.id);
        return res.status(200).json(sweet);
    } catch (err) {
        return res.status(err.statusCode || 400).json({
            message: err.message,
        });
    }
};

/**
 * RESTOCK sweet (Admin)
 */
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
        return res.status(err.statusCode || 400).json({
            message: err.message,
        });
    }
};
