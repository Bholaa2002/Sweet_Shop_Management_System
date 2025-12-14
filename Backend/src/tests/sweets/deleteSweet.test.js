const request = require("supertest");
const app = require("../../app");
const Sweet = require("../../models/Sweet");
const User = require("../../models/User");
const generateToken = require("../../utils/generateToken");

describe("Sweets | Delete", () => {
    let adminToken;
    let sweetId;

    beforeEach(async () => {
        const admin = await User.create({
            name: "Admin",
            email: "admin@test.com",
            password: "hashed",
            role: "admin",
        });

        adminToken = generateToken(admin._id);

        const sweet = await Sweet.create({
            name: "Peda",
            category: "Dessert",
            price: 25,
            quantity: 10,
        });

        sweetId = sweet._id;
    });

    it("should allow admin to delete sweet", async () => {
        const res = await request(app)
            .delete(`/api/sweets/${sweetId}`)
            .set("Authorization", `Bearer ${adminToken}`);

        expect(res.statusCode).toBe(200);
    });
});
