const request = require("supertest");
const app = require("../../app");
const User = require("../../models/User");
const { hashPassword } = require("../../utils/password");

describe("Auth | Login", () => {

    beforeEach(async () => {
        const hashed = await hashPassword("password123");

        await User.create({
            name: "Amit",
            email: "amit@test.com",
            password: hashed,
        });
    });

    it("should login successfully and return JWT token", async () => {
        const res = await request(app)
            .post("/api/auth/login")
            .send({
                email: "amit@test.com",
                password: "password123",
            });

        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty("token");
    });

    it("should fail if password is incorrect", async () => {
        const res = await request(app)
            .post("/api/auth/login")
            .send({
                email: "amit@test.com",
                password: "wrongpassword",
            });

        expect(res.statusCode).toBe(401);
    });

    it("should fail if user does not exist", async () => {
        const res = await request(app)
            .post("/api/auth/login")
            .send({
                email: "nouser@test.com",
                password: "password123",
            });

        expect(res.statusCode).toBe(401);
    });

    it("should fail if fields are missing", async () => {
        const res = await request(app)
            .post("/api/auth/login")
            .send({
                email: "amit@test.com",
            });

        expect(res.statusCode).toBe(400);
    });

});
