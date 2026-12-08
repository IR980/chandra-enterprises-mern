import dotenv from "dotenv";
import mongoose from "mongoose";
import dns from "dns";
import connectDB from "../config/db.js";
import Category from "../models/Category.js";
import Product from "../models/Product.js";
dns.setServers(["8.8.8.8", "8.8.4.4"]);
dotenv.config();

const categories = [
  {
    name: "Banana",
    slug: "banana",
    description:
      "Fresh farm-quality bananas for domestic and commercial supply.",
    sortOrder: 1,
    isActive: true,
    fields: [
      {
        key: "bananaType",
        label: "Banana Variety",
        type: "select",
        required: true,
        options: ["Cavendish", "Robusta", "Other"],
      },
      {
        key: "grade",
        label: "Product Grade",
        type: "select",
        required: false,
        options: ["A", "B", "C"],
      },
      {
        key: "size",
        label: "Banana Size",
        type: "text",
        required: false,
      },
    ],
  },

  {
    name: "Mushroom",
    slug: "mushroom",
    description: "Fresh and processed mushroom products for commercial supply.",
    sortOrder: 2,
    isActive: true,
    fields: [
      {
        key: "variety",
        label: "Mushroom Variety",
        type: "select",
        required: true,
        options: ["Button", "Oyster", "Milky", "Shiitake", "Other"],
      },
      {
        key: "growingMethod",
        label: "Growing Method",
        type: "select",
        required: false,
        options: ["Indoor", "Organic", "Other"],
      },
      {
        key: "storageTemperature",
        label: "Storage Temperature",
        type: "text",
        required: false,
      },
      {
        key: "productForm",
        label: "Product Form",
        type: "select",
        required: false,
        options: ["Fresh", "Dried", "Powder", "Pickle", "Other"],
      },
    ],
  },
];

const seedCategories = async () => {
  try {
    await connectDB();

    console.log("\nStarting category seeding...\n");

    const categoryMap = {};

    // 1. Create or update categories
    for (const categoryData of categories) {
      const category = await Category.findOneAndUpdate(
        { slug: categoryData.slug },
        { $set: categoryData },
        {
          returnDocument: "after",
          upsert: true,
          runValidators: true,
        },
      );

      categoryMap[categoryData.slug] = category._id;

      console.log(`Category ready: ${category.name}`);
    }

    // 2. Connect existing banana products to Banana category.
    // Use the raw collection so legacy string values like
    // "banana" can safely be migrated to an ObjectId.
    const bananaMigration = await Product.collection.updateMany(
      {
        $or: [
          { category: { $exists: false } },
          { category: null },
          { category: "banana" },
        ],
      },
      {
        $set: {
          category: categoryMap.banana,
        },
      },
    );

    console.log(`\nBanana products matched: ${bananaMigration.matchedCount}`);

    console.log(`Banana products updated: ${bananaMigration.modifiedCount}`);

    console.log("\nCategory seeding completed successfully!");
  } catch (error) {
    console.error("\nCategory seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB connection closed.");
  }
};

seedCategories();
