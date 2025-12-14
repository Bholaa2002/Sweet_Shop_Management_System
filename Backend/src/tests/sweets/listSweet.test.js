const request = require("supertest");
const app = require("../../app");
const Sweet = require("../../models/Sweet");

describe("Sweets | List", () => {
    beforeEach(async () => {
        await Sweet.create([
            { name: "Rasgulla", category: "Dessert", price: 20, quantity: 10 },
            { name: "Ladoo", category: "Snack", price: 10, quantity: 30 },
        ]);
    });

    it("should list all sweets", async () => {
        const res = await request(app).get("/api/sweets");

        expect(res.statusCode).toBe(200);
        expect(res.body.length).toBe(2);
    });
});
