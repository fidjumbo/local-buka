const express = require("express");
const { createReview } = require("../controllers/reviewController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/:restaurantId", protect, createReview);

module.exports = router;