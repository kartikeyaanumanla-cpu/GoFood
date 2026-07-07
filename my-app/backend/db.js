const mongoose = require("mongoose");

const mongoUri =
  "mongodb+srv://kartikeyaanumanla_db_user:ZF1yzP1fi9E1WhlL@cluster0.1redunn.mongodb.net/GoFood?retryWrites=true&w=majority&appName=Cluster0";
const mongoDB = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(mongoUri);
    console.log("✅ Connected to MongoDB");

    // Access the collections
    const db = mongoose.connection.db;

    // Fetch data
    const foodItems = await db.collection("food_items").find({}).toArray();
    const foodCategory = await db.collection("foodCategory").find({}).toArray();

    if (!foodItems.length || !foodCategory.length) {
      console.log("⚠️ One or both collections are empty");
    } else {
      // Store globally
      global.food_items = foodItems;
      global.foodCategory = foodCategory;
      console.log("🍽️ Data fetched and stored globally");
    }

  } catch (err) {
    console.error("❌ MongoDB connection failed:", err);
  }
};

module.exports = mongoDB;
