const request = require("supertest");
const app = require("../app");  // Changed from "./app" to "../app"

describe("Create User API", () => {
  it("should create a user", async () => {
    const res = await request(app)
      .post("/user")
      .send({
        name: "Test",
        email: "test123@gmail.com",
        age: 22
      });

    expect(res.statusCode).toBe(201);
  });
});