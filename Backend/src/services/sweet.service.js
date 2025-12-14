const Sweet = require("../models/Sweet");
const AppError = require("../utils/errors");

/**
 * Helper: find sweet or throw error
 */
const findSweetOrFail = async (id) => {
    const sweet = await Sweet.findById(id);
    if (!sweet) {
        throw new AppError("Sweet not found", 404);
    }
    return sweet;
};

/**
 * CREATE
 */
const createSweet = async (data) => {
    return await Sweet.create(data);
};

/**
 * LIST
 */
const listSweets = async () => {
    return await Sweet.find();
};

/**
 * SEARCH
 */
const searchSweets = async (query) => {
    const { name, category, minPrice, maxPrice } = query;
    const filter = {};

    if (name) {
        filter.name = new RegExp(name, "i");
    }

    if (category) {
        filter.category = category;
    }

    if (minPrice || maxPrice) {
        filter.price = {};
        if (minPrice) filter.price.$gte = Number(minPrice);
        if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    return await Sweet.find(filter);
};

/**
 * UPDATE
 */
const updateSweet = async (id, data) => {
    const sweet = await findSweetOrFail(id);
    Object.assign(sweet, data);
    await sweet.save();
    return sweet;
};

/**
 * DELETE
 */
const deleteSweet = async (id) => {
    const sweet = await findSweetOrFail(id);
    await sweet.deleteOne();
};

/**
 * PURCHASE (Inventory ↓)
 */
const purchaseSweet = async (id) => {
    const sweet = await findSweetOrFail(id);

    if (sweet.quantity <= 0) {
        throw new AppError("Out of stock", 400);
    }

    sweet.quantity -= 1;
    await sweet.save();
    return sweet;
};

/**
 * RESTOCK (Inventory ↑)
 */
const restockSweet = async (id, qty) => {
    if (!Number.isInteger(qty) || qty <= 0) {
        throw new AppError("Invalid quantity", 400);
    }

    const sweet = await findSweetOrFail(id);
    sweet.quantity += qty;
    await sweet.save();
    return sweet;
};

module.exports = {
    createSweet,
    listSweets,
    searchSweets,
    updateSweet,
    deleteSweet,
    purchaseSweet,
    restockSweet,
};
