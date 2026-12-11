const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Restaurant name is required"],
      trim: true,
    },

    imageUrl: {
      type: String,
      required: true,
    },

    cuisines: {
      type: [String],
      required: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    priceTier: {
      type: Number,
      required: true,
      min: 1,
      max: 4,
    },

    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },

    deliveryTime: {
      type: Number,
      required: true,
      min: 1,
    },

    dietaryOptions: {
      type: [String],
      default: [],
    },

    isOpen: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

restaurantSchema.index({
  name: "text",
  cuisines: "text",
  description: "text",
});

// Export the Restaurant model
const Restaurant = mongoose.model("Restaurant", restaurantSchema);

module.exports = Restaurant;
