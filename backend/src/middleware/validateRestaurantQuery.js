const validateRestaurantQuery = (req, res, next) => {
  const {
    page,
    limit,
    priceTier,
    minRating,
    openNow,
    sortBy,
    cuisine,
    dietaryOption,
  } = req.query;

  const errors = [];

  // Validate page
  if (page !== undefined) {
    if (!/^[1-9]\d*$/.test(page)) {
      errors.push("Page must be a positive integer.");
    }
  }

  // Validate limit
  if (limit !== undefined) {
    if (!/^[1-9]\d*$/.test(limit) || Number(limit) > 50) {
      errors.push("Limit must be an integer between 1 and 50.");
    }
  }

  // Validate price tier
  if (priceTier !== undefined) {
    if (!["1", "2", "3", "4"].includes(priceTier)) {
      errors.push("Price tier must be between 1 and 4.");
    }
  }

  // Validate minimum rating
  if (minRating !== undefined) {
    const rating = Number(minRating);

    if (
      minRating.trim() === "" ||
      !Number.isFinite(rating) ||
      rating < 0 ||
      rating > 5
    ) {
      errors.push("Minimum rating must be between 0 and 5.");
    }
  }

  // Validate open status
  if (openNow !== undefined && !["true", "false"].includes(openNow)) {
    errors.push("Open now must be true or false.");
  }

  // Validate sorting
  const allowedSortOptions = ["rating", "deliveryTime", "price"];

  if (sortBy !== undefined && !allowedSortOptions.includes(sortBy)) {
    errors.push("Sort must be rating, deliveryTime or price.");
  }

  // Validate cuisine
  const allowedCuisines = [
    "Nigerian",
    "Seafood",
    "Suya and Grill",
    "Swallow",
    "Jollof",
    "Continental",
    "Desserts",
    "Healthy Food",
    "Pepper Soup",
  ];

  if (cuisine !== undefined) {
    const selectedCuisines = cuisine.split(",").map((item) => item.trim());

    if (
      selectedCuisines.some((item) => !item || !allowedCuisines.includes(item))
    ) {
      errors.push("One or more cuisine filters are invalid.");
    }
  }

  // Validate dietary option
  const allowedDietaryOptions = ["Vegetarian", "Halal"];

  if (
    dietaryOption !== undefined &&
    !allowedDietaryOptions.includes(dietaryOption)
  ) {
    errors.push("Dietary option must be Vegetarian or Halal.");
  }

  // Return validation errors
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid query parameters.",
      errors,
    });
  }

  next();
};

module.exports = validateRestaurantQuery;
