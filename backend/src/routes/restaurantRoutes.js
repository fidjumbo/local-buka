const express = require("express");
const router = express.Router();

const { getRestaurants, getRestaurantById, } = require("../controllers/restaurantController");

const validateRestaurantQuery = require("../middleware/validateRestaurantQuery");

// Validate requests before reaching the controller
router.get("/", validateRestaurantQuery, getRestaurants);
router.get("/:id", getRestaurantById);

module.exports = router;
