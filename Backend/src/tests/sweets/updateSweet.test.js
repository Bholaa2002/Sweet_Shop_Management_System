const request = require("supertest");
const app = require("../../app");
const Sweet = require("../../models/Sweet");
const User = require("../../models/User");
const generateToken = require("../../utils/generateToken");

describe("Sweets | Update", () => {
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
            name: "Jalebi",
            category: "Dessert",
            price: 15,
            quantity: 20,
        });

        sweetId = sweet._id;
    });

    it("should allow admin to update sweet", async () => {
        const res = await request(app)
            .put(`/api/sweets/${sweetId}`)
            .set("Authorization", `Bearer ${adminToken}`)
            .send({ price: 18 });

        expect(res.statusCode).toBe(200);
        expect(res.body.price).toBe(18);
    });
});
