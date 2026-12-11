const mongoose = require("mongoose");
const Review = require("../models/Review");
const Restaurant = require("../models/Restaurant");

const createReview = async (req, res) => {
  try {
    const { restaurantId } = req.params;
    const { rating, comment } = req.body;

    // Validate restaurant ID
    if (!mongoose.Types.ObjectId.isValid(restaurantId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid restaurant ID.",
      });
    }

    // Validate rating
    if (
      rating === undefined ||
      typeof rating !== "number" ||
      !Number.isInteger(rating) ||
      rating < 1 ||
      rating > 5
    ) {
      return res.status(400).json({
        success: false,
        message: "Rating must be a whole number between 1 and 5.",
      });
    }

    // Validate comment
    if (
      typeof comment !== "string" ||
      comment.trim().length < 3 ||
      comment.trim().length > 1000
    ) {
      return res.status(400).json({
        success: false,
        message: "Comment must be between 3 and 1000 characters.",
      });
    }

    // Check whether restaurant exists
    const restaurant = await Restaurant.findById(restaurantId);

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: "Restaurant not found.",
      });
    }

    // Save review
    const review = await Review.create({
      restaurant: restaurantId,
      user: req.userId,
      rating,
      comment: comment.trim(),
    });

    // Return review with reviewer information
    const populatedReview = await Review.findById(review._id)
      .populate("user", "name")
      .select("-__v");

    return res.status(201).json({
      success: true,
      message: "Review submitted successfully.",
      data: populatedReview,
    });
  } catch (error) {
    console.error("Create review error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to submit review.",
    });
  }
};

module.exports = { createReview };