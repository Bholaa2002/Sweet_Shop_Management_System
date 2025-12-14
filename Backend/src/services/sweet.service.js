const Sweet = require("../models/Sweet");

const createSweet = async (data) => {
    return await Sweet.create(data);
};

const listSweets = async () => {
    return await Sweet.find();
};

const searchSweets = async (query) => {
    const { name, category, minPrice, maxPrice } = query;

    const filter = {};

    if (name) filter.name = new RegExp(name, "i");
    if (category) filter.category = category;

    if (minPrice || maxPrice) {
        filter.price = {};
        if (minPrice) filter.price.$gte = Number(minPrice);
        if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    return await Sweet.find(filter);
};

const updateSweet = async (id, data) => {
    return await Sweet.findByIdAndUpdate(id, data, { new: true });
};

const deleteSweet = async (id) => {
    return await Sweet.findByIdAndDelete(id);
};

const purchaseSweet = async (id) => {
    const sweet = await Sweet.findById(id);
    if (!sweet) throw new Error("Sweet not found");
    if (sweet.quantity <= 0) throw new Error("Out of stock");

    sweet.quantity -= 1;
    await sweet.save();
    return sweet;
};

const restockSweet = async (id, qty) => {
    if (qty == null || qty <= 0) throw new Error("Invalid quantity");

    const sweet = await Sweet.findById(id);
    if (!sweet) throw new Error("Sweet not found");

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
