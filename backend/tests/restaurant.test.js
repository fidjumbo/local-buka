const request = require("supertest");

jest.mock("../src/services/restaurantService", () => ({
  getRestaurants: jest.fn(),
  getRestaurantById: jest.fn(),
}));

const restaurantService = require("../src/services/restaurantService");
const app = require("../src/server");

describe("GET /api/restaurants", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("returns restaurants successfully", async () => {
    restaurantService.getRestaurants.mockResolvedValue({
      restaurants: [{ _id: "restaurant1", name: "Mama's Kitchen" }],
      totalRestaurants: 1,
      currentPage: 1,
      totalPages: 1,
    });

    const response = await request(app).get("/api/restaurants");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.count).toBe(1);
    expect(response.body.data[0].name).toBe("Mama's Kitchen");
  });

  test("passes search and multiple cuisine filters to the service", async () => {
    restaurantService.getRestaurants.mockResolvedValue({
      restaurants: [],
      totalRestaurants: 0,
      currentPage: 1,
      totalPages: 0,
    });

    await request(app).get("/api/restaurants").query({
      search: "jollof",
      cuisine: "Nigerian,Seafood",
      priceTier: 2,
      minRating: 4,
      sortBy: "rating",
    });

    expect(restaurantService.getRestaurants).toHaveBeenCalledWith(
      expect.objectContaining({
        search: "jollof",
        cuisines: ["Nigerian", "Seafood"],
        priceTier: 2,
        minRating: 4,
        sortBy: "rating",
      }),
    );
  });

  test("rejects invalid price tier", async () => {
    const response = await request(app)
      .get("/api/restaurants")
      .query({ priceTier: 8 });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(restaurantService.getRestaurants).not.toHaveBeenCalled();
  });

  test("rejects invalid cuisine", async () => {
    const response = await request(app)
      .get("/api/restaurants")
      .query({ cuisine: "InvalidCuisine" });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });
});
