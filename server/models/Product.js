import mongoose from "mongoose";

const productImageSchema = new mongoose.Schema(
  {
    url: {
      type: String,
      required: true,
    },
    publicId: {
      type: String,
      default: "",
    },
    alt: {
      type: String,
      default: "",
    },
  },
  { _id: false },
);

const productSchema = new mongoose.Schema(
  {
    // Common product information
    name: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      trim: true,
      lowercase: true,
    },

    // Dynamic category reference
    // Optional temporarily to preserve old banana records.
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      default: null,
      index: true,
    },

    // Legacy banana field - retained for old records
    bananaType: {
      type: String,
      default: "",
    },

    // Common product specifications
    weight: {
      type: String,
      default: "",
    },

    size: {
      type: String,
      default: "",
    },

    shelfLife: {
      type: String,
      default: "",
    },

    packagingType: {
      type: String,
      default: "",
    },

    minimumOrderQuantity: {
      type: String,
      default: "",
    },

    // Pricing
    price: {
      type: Number,
      min: 0,
      default: 0,
    },

    mrp: {
      type: Number,
      min: 0,
      default: 0,
    },

    unit: {
      type: String,
      default: "kg",
      trim: true,
    },

    // Inventory
    availableQuantity: {
      type: Number,
      min: 0,
      default: 0,
    },

    availability: {
      type: String,
      default: "Available",
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },

    // Images
    image: {
      type: String,
      default: "",
    },

    images: {
      type: [productImageSchema],
      default: [],
    },

    // Description and additional information
    description: {
      type: String,
      default: "",
    },

    origin: {
      type: String,
      default: "",
    },

    storageInstructions: {
      type: String,
      default: "",
    },

    // Category-specific dynamic specifications
    // Example: { variety: "Oyster", growingMethod: "Organic" }
    customFields: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },

    // Additional search tags
    tags: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  },
);

// Useful database indexes
productSchema.index({ category: 1, availability: 1 });
productSchema.index({ isActive: 1, isFeatured: 1 });
productSchema.index({ name: "text", description: "text" });

const Product = mongoose.model("Product", productSchema);

export default Product;
