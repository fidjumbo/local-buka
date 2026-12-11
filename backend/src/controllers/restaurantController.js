const restaurantService = require("../services/restaurantService");

const getRestaurants = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const result = await restaurantService.getRestaurants({
      search: req.query.search,
      cuisines: req.query.cuisine
        ? req.query.cuisine.split(",").map((item) => item.trim())
        : [],
      priceTier: req.query.priceTier ? Number(req.query.priceTier) : undefined,
      minRating: req.query.minRating ? Number(req.query.minRating) : undefined,
      dietaryOption: req.query.dietaryOption,
      openNow: req.query.openNow === "true",
      page,
      limit,
      sortBy: req.query.sortBy,
    });

    res.status(200).json({
      success: true,
      count: result.restaurants.length,
      totalRestaurants: result.totalRestaurants,
      currentPage: result.currentPage,
      totalPages: result.totalPages,
      data: result.restaurants,
    });
  } catch (error) {
    console.error("Get restaurants error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve restaurants",
    });
  }
};


const getRestaurantById = async (req, res) => {
  try {
    const restaurant = await restaurantService.getRestaurantById(
      req.params.id
    );

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: "Restaurant not found.",
      });
    }

    res.status(200).json({
      success: true,
      data: restaurant,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid restaurant ID.",
      });
    }

    console.error("Get restaurant details error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve restaurant details.",
    });
  }
};


module.exports = {
  getRestaurants,
  getRestaurantById,
};
