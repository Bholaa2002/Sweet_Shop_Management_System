const request = require("supertest");
const app = require("../../app");
const User = require("../../models/User");
const generateToken = require("../../utils/generateToken");
const { hashPassword } = require("../../utils/password");

describe("Sweets | Create", () => {
    let adminToken;
    let userToken;

    beforeEach(async () => {
        // admin user
        const admin = await User.create({
            name: "Admin",
            email: "admin@test.com",
            password: await hashPassword("admin123"),
            role: "admin",
        });

        // normal user
        const user = await User.create({
            name: "User",
            email: "user@test.com",
            password: await hashPassword("user123"),
            role: "user",
        });

        adminToken = generateToken(admin._id);
        userToken = generateToken(user._id);
    });

    it("should allow admin to create a sweet", async () => {
        const res = await request(app)
            .post("/api/sweets")
            .set("Authorization", `Bearer ${adminToken}`)
            .send({
                name: "Rasgulla",
                category: "Dessert",
                price: 20,
                quantity: 50,
            });

        expect(res.statusCode).toBe(201);
        expect(res.body).toHaveProperty("name", "Rasgulla");
    });

    it("should not allow unauthenticated user", async () => {
        const res = await request(app)
            .post("/api/sweets")
            .send({
                name: "Ladoo",
                category: "Dessert",
                price: 10,
                quantity: 30,
            });

        expect(res.statusCode).toBe(401);
    });

    it("should not allow non-admin user", async () => {
        const res = await request(app)
            .post("/api/sweets")
            .set("Authorization", `Bearer ${userToken}`)
            .send({
                name: "Barfi",
                category: "Dessert",
                price: 25,
                quantity: 20,
            });

        expect(res.statusCode).toBe(403);
    });

    it("should fail if required fields are missing", async () => {
        const res = await request(app)
            .post("/api/sweets")
            .set("Authorization", `Bearer ${adminToken}`)
            .send({
                name: "Jalebi",
            });

        expect(res.statusCode).toBe(400);
    });
});
