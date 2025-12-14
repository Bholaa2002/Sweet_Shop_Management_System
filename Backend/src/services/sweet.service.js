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

module.exports = {
    createSweet,
    listSweets,
    searchSweets,
    updateSweet,
    deleteSweet,
};
