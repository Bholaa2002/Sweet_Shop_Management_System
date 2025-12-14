const request = require("supertest");
const app = require("../../app");

describe("Auth | Register", () => {

    it("should register a user and return JWT token", async () => {
        const res = await request(app)
            .post("/api/auth/register")
            .send({
                name: "Amit",
                email: "amit@test.com",
                password: "password123"
            });

        expect(res.statusCode).toBe(201);
        expect(res.body).toHaveProperty("token");
    });

    it("should not allow duplicate email", async () => {
        await request(app)
            .post("/api/auth/register")
            .send({
                name: "Amit",
                email: "amit@test.com",
                password: "password123"
            });

        const res = await request(app)
            .post("/api/auth/register")
            .send({
                name: "Amit",
                email: "amit@test.com",
                password: "password123"
            });

        expect(res.statusCode).toBe(400);
    });

});
