const request = require("supertest");
const app = require("../../app");
const Sweet = require("../../models/Sweet");
const User = require("../../models/User");
const generateToken = require("../../utils/generateToken");
const { hashPassword } = require("../../utils/password");

describe("Inventory | Purchase Sweet", () => {
    let userToken;
    let sweetId;

    beforeEach(async () => {
        const user = await User.create({
            name: "User",
            email: "user@test.com",
            password: await hashPassword("user123"),
            role: "user",
        });

        userToken = generateToken(user._id);

        const sweet = await Sweet.create({
            name: "Rasgulla",
            category: "Dessert",
            price: 20,
            quantity: 5,
        });

        sweetId = sweet._id;
    });

    it("should allow user to purchase a sweet and reduce quantity", async () => {
        const res = await request(app)
            .post(`/api/sweets/${sweetId}/purchase`)
            .set("Authorization", `Bearer ${userToken}`);

        expect(res.statusCode).toBe(200);
        expect(res.body.quantity).toBe(4);
    });

    it("should not allow purchase if quantity is zero", async () => {
        await Sweet.findByIdAndUpdate(sweetId, { quantity: 0 });

        const res = await request(app)
            .post(`/api/sweets/${sweetId}/purchase`)
            .set("Authorization", `Bearer ${userToken}`);

        expect(res.statusCode).toBe(400);
    });

    it("should not allow unauthenticated purchase", async () => {
        const res = await request(app)
            .post(`/api/sweets/${sweetId}/purchase`);

        expect(res.statusCode).toBe(401);
    });
});
