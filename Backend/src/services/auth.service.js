const User = require("../models/User");
const { hashPassword } = require("../utils/password");

const createUser = async ({ name, email, password }) => {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        throw new Error("User already exists");
    }

    const hashedPassword = await hashPassword(password);

    return await User.create({
        name,
        email,
        password: hashedPassword,
    });
};

module.exports = {
    createUser,
};
