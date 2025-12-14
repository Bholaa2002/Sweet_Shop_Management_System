const request = require("supertest");
const app = require("../../app");
const Sweet = require("../../models/Sweet");
const User = require("../../models/User");
const generateToken = require("../../utils/generateToken");
const { hashPassword } = require("../../utils/password");

describe("Inventory | Restock Sweet", () => {
    let adminToken;
    let userToken;
    let sweetId;

    beforeEach(async () => {
        const admin = await User.create({
            name: "Admin",
            email: "admin@test.com",
            password: await hashPassword("admin123"),
            role: "admin",
        });

        const user = await User.create({
            name: "User",
            email: "user@test.com",
            password: await hashPassword("user123"),
            role: "user",
        });

        adminToken = generateToken(admin._id);
        userToken = generateToken(user._id);

        const sweet = await Sweet.create({
            name: "Barfi",
            category: "Dessert",
            price: 30,
            quantity: 5,
        });

        sweetId = sweet._id;
    });

    it("should allow admin to restock sweet", async () => {
        const res = await request(app)
            .post(`/api/sweets/${sweetId}/restock`)
            .set("Authorization", `Bearer ${adminToken}`)
            .send({ quantity: 10 });

        expect(res.statusCode).toBe(200);
        expect(res.body.quantity).toBe(15);
    });

    it("should not allow non-admin to restock", async () => {
        const res = await request(app)
            .post(`/api/sweets/${sweetId}/restock`)
            .set("Authorization", `Bearer ${userToken}`)
            .send({ quantity: 5 });

        expect(res.statusCode).toBe(403);
    });

    it("should fail if quantity is missing", async () => {
        const res = await request(app)
            .post(`/api/sweets/${sweetId}/restock`)
            .set("Authorization", `Bearer ${adminToken}`)
            .send({});

        expect(res.statusCode).toBe(400);
    });
});
