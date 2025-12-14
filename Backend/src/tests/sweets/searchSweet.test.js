const request = require("supertest");
const app = require("../../app");
const Sweet = require("../../models/Sweet");

describe("Sweets | Search", () => {
    beforeEach(async () => {
        await Sweet.create([
            { name: "Rasgulla", category: "Dessert", price: 20, quantity: 10 },
            { name: "Barfi", category: "Dessert", price: 30, quantity: 5 },
        ]);
    });

    it("should search sweets by category", async () => {
        const res = await request(app).get("/api/sweets/search?category=Dessert");

        expect(res.statusCode).toBe(200);
        expect(res.body.length).toBe(2);
    });

    it("should search sweets by price range", async () => {
        const res = await request(app).get("/api/sweets/search?minPrice=25");

        expect(res.statusCode).toBe(200);
        expect(res.body.length).toBe(1);
    });
});
