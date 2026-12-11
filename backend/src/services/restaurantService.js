const Restaurant = require("../models/Restaurant");
const Review = require("../models/Review");

const getRestaurants = async ({
  search,
  cuisines,
  priceTier,
  minRating,
  dietaryOption,
  openNow,
  page,
  limit,
  sortBy,
}) => {
  const filter = {};

  // Search by restaurant name, cuisine or description
  if (search && search.trim()) {
    filter.$text = { $search: search.trim() };
  }

  // Filter by one or multiple cuisines
  if (cuisines && cuisines.length > 0) {
    filter.cuisines = { $in: cuisines };
  }

  // Filter by price tier
  if (priceTier !== undefined) {
    filter.priceTier = priceTier;
  }

  // Filter by minimum rating
  if (minRating !== undefined) {
    filter.rating = { $gte: minRating };
  }

  // Filter by dietary option
  if (dietaryOption) {
    filter.dietaryOptions = dietaryOption;
  }

  // Filter restaurants that are currently open
  if (openNow === true) {
    filter.isOpen = true;
  }

  // Sorting options
  const sortOptions = {
    rating: { rating: -1 },
    deliveryTime: { deliveryTime: 1 },
    price: { priceTier: 1 },
  };

  const sort = sortOptions[sortBy] || { createdAt: -1 };

  const skip = (page - 1) * limit;

  const [restaurants, totalRestaurants] = await Promise.all([
    Restaurant.find(filter).sort(sort).skip(skip).limit(limit).lean(),

    Restaurant.countDocuments(filter),
  ]);

  return {
    restaurants,
    totalRestaurants,
    currentPage: page,
    totalPages: Math.ceil(totalRestaurants / limit),
  };
};

const getRestaurantById = async (id) => {
  const restaurant = await Restaurant.findById(id).lean();

  if (!restaurant) {
    return null;
  }

  const reviews = await Review.find({ restaurant: id })
    .populate("user", "name")
    .sort({ createdAt: -1 })
    .lean();

  return {
    ...restaurant,
    reviews,
  };
};

module.exports = {
  getRestaurants,
  getRestaurantById
};
