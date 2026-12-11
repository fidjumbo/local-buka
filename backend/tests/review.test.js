
const request = require("supertest");
const jwt = require("jsonwebtoken");

jest.mock("../src/models/Restaurant", () => ({
  findById: jest.fn(),
}));

jest.mock("../src/models/Review", () => ({
  create: jest.fn(),
  findById: jest.fn(),
}));

const Restaurant = require("../src/models/Restaurant");
const Review = require("../src/models/Review");
const app = require("../src/server");

const restaurantId = "64b000000000000000000001";

const token = jwt.sign(
  { userId: "64b000000000000000000002" },
  process.env.JWT_SECRET,
);

describe("POST /api/reviews/:restaurantId", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("rejects unauthenticated users", async () => {
    const response = await request(app)
      .post(`/api/reviews/${restaurantId}`)
      .send({ rating: 5, comment: "Excellent food!" });

    expect(response.status).toBe(401);
  });

  test("rejects ratings outside 1 to 5", async () => {
    const response = await request(app)
      .post(`/api/reviews/${restaurantId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ rating: 6, comment: "Excellent food!" });

    expect(response.status).toBe(400);
    expect(response.body.message).toContain("Rating");
  });

  test("rejects comments shorter than 3 characters", async () => {
    const response = await request(app)
      .post(`/api/reviews/${restaurantId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ rating: 5, comment: "OK" });

    expect(response.status).toBe(400);
    expect(response.body.message).toContain("Comment");
  });

  test("successfully creates an authenticated review", async () => {
    const savedReview = {
      _id: "64b000000000000000000003",
      restaurant: restaurantId,
      rating: 5,
      comment: "Excellent food!",
      user: { name: "Test User" },
    };

    Restaurant.findById.mockResolvedValue({ _id: restaurantId });

    Review.create.mockResolvedValue({ _id: savedReview._id });

    Review.findById.mockReturnValue({
      populate: jest.fn().mockReturnThis(),
      select: jest.fn().mockResolvedValue(savedReview),
    });

    const response = await request(app)
      .post(`/api/reviews/${restaurantId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ rating: 5, comment: "Excellent food!" });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.rating).toBe(5);
    expect(Review.create).toHaveBeenCalledWith(
      expect.objectContaining({
        restaurant: restaurantId,
        rating: 5,
        comment: "Excellent food!",
      }),
    );
  });
});
