require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/database");
const Restaurant = require("../models/Restaurant");

const restaurantProfiles = [
  [
    "Mama's Kitchen",
    "Nigerian",
    "Homemade Nigerian meals and traditional soups in Port Harcourt.",
  ],
  [
    "Bonny Seafood House",
    "Seafood",
    "Fresh seafood dishes inspired by Bonny Island cuisine.",
  ],
  [
    "Lagos Jollof Corner",
    "Jollof",
    "Smoky party jollof rice served with delicious sides.",
  ],
  [
    "Abuja Grill Spot",
    "Suya and Grill",
    "Grilled meats and freshly prepared suya.",
  ],
  [
    "Calabar Soup Kitchen",
    "Swallow",
    "Traditional Calabar soups with assorted proteins.",
  ],
  [
    "PH Chop House",
    "Nigerian",
    "Affordable rice dishes and everyday Nigerian favourites.",
  ],
  [
    "Golden Spoon",
    "Continental",
    "A selection of continental meals and local favourites.",
  ],
  ["Sweet Cravings", "Desserts", "Cakes, pastries and sweet treats."],
  [
    "Garden Fresh Kitchen",
    "Healthy Food",
    "Fresh meals prepared with vegetables and wholesome ingredients.",
  ],
  [
    "The Pepper Pot",
    "Pepper Soup",
    "Spicy goat meat, fish and assorted pepper soup.",
  ],
  [
    "Lekki Food Lounge",
    "Continental",
    "Modern dining with a variety of continental dishes.",
  ],
  [
    "Rivers Bites",
    "Nigerian",
    "Local Rivers delicacies and freshly cooked meals.",
  ],
  ["Mama Efe's Kitchen", "Swallow", "Traditional soups, fufu and garri."],
  [
    "The Suya Station",
    "Suya and Grill",
    "Freshly grilled beef, chicken and spicy suya.",
  ],
  [
    "Owambe Kitchen",
    "Jollof",
    "Party jollof, fried rice and Nigerian celebration meals.",
  ],
  [
    "Uyo Fresh Meals",
    "Nigerian",
    "Freshly prepared local meals from Akwa Ibom.",
  ],
  ["The Seafood Pot", "Seafood", "Seafood platters and delicious fish dishes."],
  [
    "Naija Breakfast Spot",
    "Nigerian",
    "Nigerian breakfast favourites and quick meals.",
  ],
  [
    "Chop Life Restaurant",
    "Nigerian",
    "Everyday Nigerian meals for individuals and families.",
  ],
  [
    "Island Taste",
    "Seafood",
    "Island-inspired seafood and traditional dishes.",
  ],
  [
    "Spice Route Kitchen",
    "Continental",
    "Flavourful meals with Nigerian and continental influences.",
  ],
  [
    "Ada's Kitchen",
    "Swallow",
    "Traditional soups prepared with fresh ingredients.",
  ],
  [
    "Grill Republic",
    "Suya and Grill",
    "Grilled chicken, beef and assorted barbecue dishes.",
  ],
  [
    "The Rice Factory",
    "Jollof",
    "Jollof rice, coconut rice and fried rice combinations.",
  ],
  [
    "Sweet Tooth Bakery",
    "Desserts",
    "Fresh cakes, doughnuts and baked treats.",
  ],
  [
    "Port Harcourt Food Hub",
    "Nigerian",
    "A variety of popular Nigerian meals.",
  ],
  [
    "Abacha Village",
    "Nigerian",
    "Traditional African salads and local delicacies.",
  ],
  [
    "Calabar Kitchen",
    "Swallow",
    "Edikang ikong, afang soup and other local dishes.",
  ],
  [
    "The Chicken Yard",
    "Suya and Grill",
    "Grilled and roasted chicken with tasty sides.",
  ],
  ["Urban Plate", "Continental", "Contemporary meals for lunch and dinner."],
  [
    "Bonny Island Bites",
    "Seafood",
    "Fresh fish and seafood meals inspired by Bonny Island.",
  ],
  ["Jollof Junction", "Jollof", "Smoky jollof rice with chicken and plantain."],
  [
    "Healthy Harvest",
    "Healthy Food",
    "Balanced meals with fresh vegetables and lean proteins.",
  ],
  [
    "Pepper Soup Palace",
    "Pepper Soup",
    "Traditional pepper soup with different protein options.",
  ],
  ["The Snack Corner", "Desserts", "Small chops, pastries and sweet snacks."],
  [
    "Mama Nneka's Kitchen",
    "Nigerian",
    "Home-style Nigerian cooking and traditional recipes.",
  ],
  [
    "Delta Flavours",
    "Swallow",
    "Traditional Delta meals and locally prepared soups.",
  ],
  [
    "Grill Masters",
    "Suya and Grill",
    "Barbecue, grilled fish and spicy meat dishes.",
  ],
  [
    "The Continental Table",
    "Continental",
    "Continental dishes and international-inspired meals.",
  ],
  [
    "Fresh Catch Kitchen",
    "Seafood",
    "Fresh fish, prawns and seafood combinations.",
  ],
  [
    "Lagos Food Express",
    "Nigerian",
    "Popular Nigerian meals prepared for quick delivery.",
  ],
  [
    "The Plantain House",
    "Nigerian",
    "Plantain dishes, beans and other Nigerian favourites.",
  ],
  ["Sweet Moments", "Desserts", "Desserts, cupcakes and celebration cakes."],
  [
    "Aunty Bisi's Kitchen",
    "Swallow",
    "Traditional Nigerian soups and swallow.",
  ],
  [
    "Suya Central",
    "Suya and Grill",
    "Northern-style suya and freshly grilled meats.",
  ],
  [
    "The Family Pot",
    "Nigerian",
    "Family-sized portions of Nigerian home cooking.",
  ],
  [
    "Coastal Seafood Grill",
    "Seafood",
    "Grilled seafood and coastal Nigerian recipes.",
  ],
  [
    "Everyday Eats",
    "Continental",
    "Affordable everyday meals and lunch options.",
  ],
  [
    "The Jollof Kitchen",
    "Jollof",
    "Nigerian jollof rice with assorted accompaniments.",
  ],
  [
    "Green Bowl Kitchen",
    "Healthy Food",
    "Fresh salads and nutritious meal combinations.",
  ],
  [
    "Naija Delight",
    "Nigerian",
    "A selection of Nigerian dishes and local favourites.",
  ],
];

const seedRestaurants = restaurantProfiles.map(
  ([name, cuisine, description], index) => ({
    name,
    imageUrl: `https://placehold.co/600x400?text=Restaurant+${index + 1}`,
    cuisines: [cuisine],
    description,
    priceTier: (index % 4) + 1,
    rating: Number((3.5 + (index % 15) / 10).toFixed(1)),
    deliveryTime: 20 + ((index * 3) % 36),
    dietaryOptions:
      index % 3 === 0
        ? ["Vegetarian"]
        : index % 3 === 1
          ? ["Halal"]
          : ["Vegetarian", "Halal"],
    isOpen: index % 4 !== 0,
  }),
);

const seedDatabase = async () => {
  try {
    await connectDB();

    // Avoid inserting duplicate restaurant records when rerunning the script.
    const operations = seedRestaurants.map((restaurant) => ({
      updateOne: {
        filter: { name: restaurant.name },
        update: { $setOnInsert: restaurant },
        upsert: true,
      },
    }));

    const result = await Restaurant.bulkWrite(operations);

    console.log("Restaurant seeding completed.");
    console.log(`New restaurants inserted: ${result.upsertedCount}`);
    console.log(`Existing restaurants matched: ${result.matchedCount}`);
  } catch (error) {
    console.error("Restaurant seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log("Database connection closed.");
  }
};

seedDatabase();
