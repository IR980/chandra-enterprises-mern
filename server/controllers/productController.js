import mongoose from "mongoose";
import Product from "../models/Product.js";
import Category from "../models/Category.js";

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

const createSlug = (value = "") => {
  return value
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

const parseBoolean = (value, defaultValue = false) => {
  if (value === undefined || value === null || value === "") {
    return defaultValue;
  }

  if (typeof value === "boolean") return value;

  return ["true", "1", "yes"].includes(String(value).toLowerCase());
};

const parseJsonField = (value, fallback = {}) => {
  if (value === undefined || value === null || value === "") {
    return fallback;
  }

  if (typeof value === "object") {
    return value;
  }

  try {
    return JSON.parse(value);
  } catch {
    throw new Error("Invalid JSON data received.");
  }
};

const parseTags = (value) => {
  if (!value) return [];

  if (Array.isArray(value)) return value;

  try {
    const parsed = JSON.parse(value);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Allow comma-separated tags.
  }

  return String(value)
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
};

const parseNumberField = (value, fieldName) => {
  if (value === undefined || value === null || value === "") {
    return undefined;
  }

  const number = Number(value);

  if (!Number.isFinite(number) || number < 0) {
    throw new Error(`${fieldName} must be a valid non-negative number.`);
  }

  return number;
};

const resolveCategory = async (value) => {
  if (!value) return null;

  let category = null;

  if (mongoose.isValidObjectId(value)) {
    category = await Category.findById(value);
  } else {
    category = await Category.findOne({
      slug: createSlug(value),
    });
  }

  if (!category || !category.isActive) {
    throw new Error("Selected category does not exist or is inactive.");
  }

  return category;
};

const generateProductSlug = async (name, excludeId = null) => {
  const baseSlug = createSlug(name);

  if (!baseSlug) {
    throw new Error("Product name cannot generate a valid slug.");
  }

  let slug = baseSlug;
  let counter = 1;

  while (true) {
    const query = { slug };

    if (excludeId) {
      query._id = { $ne: excludeId };
    }

    const existingProduct = await Product.findOne(query).select("_id");

    if (!existingProduct) return slug;

    slug = `${baseSlug}-${counter}`;
    counter++;
  }
};

// --------------------------------------------------
// CATEGORY FIELD VALIDATION
// --------------------------------------------------

const standardProductFields = new Set([
  "bananaType",
  "weight",
  "size",
  "shelfLife",
  "packagingType",
  "minimumOrderQuantity",
  "price",
  "mrp",
  "unit",
  "availableQuantity",
  "origin",
  "storageInstructions",
]);

const validateCategoryFields = (category, body, customFields) => {
  if (!category || !Array.isArray(category.fields)) return;

  for (const field of category.fields) {
    if (!field.required) continue;

    const value = standardProductFields.has(field.key)
      ? body[field.key]
      : customFields[field.key];

    if (value === undefined || value === null || value === "") {
      throw new Error(`${field.label || field.key} is required.`);
    }
  }
};

// --------------------------------------------------
// PUBLIC: GET ALL PRODUCTS
// --------------------------------------------------

export const getProducts = async (req, res) => {
  try {
    const {
      category,
      search,
      featured,
      availability,
      page = 1,
      limit = 20,
    } = req.query;

    const filter = {
      isActive: true,
    };

    if (category) {
      const selectedCategory = await resolveCategory(category);

      if (!selectedCategory) {
        return res.status(400).json({
          success: false,
          message: "Invalid category.",
        });
      }

      filter.category = selectedCategory._id;
    }

    if (search) {
      const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.$or = [
        { name: { $regex: escapedSearch, $options: "i" } },
        { description: { $regex: escapedSearch, $options: "i" } },
      ];
    }

    if (featured !== undefined) {
      filter.isFeatured = parseBoolean(featured);
    }

    if (availability) {
      filter.availability = availability;
    }

    const currentPage = Math.max(1, Number(page) || 1);
    const perPage = Math.min(100, Math.max(1, Number(limit) || 20));
    const skip = (currentPage - 1) * perPage;

    const [products, total] = await Promise.all([
      Product.find(filter)
        .populate("category", "name slug image")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(perPage),

      Product.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      count: products.length,
      total,
      page: currentPage,
      totalPages: Math.ceil(total / perPage),
      products,
    });
  } catch (error) {
    console.error("Get products error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch products.",
    });
  }
};

// --------------------------------------------------
// PUBLIC: GET PRODUCT BY ID
// --------------------------------------------------

export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID.",
      });
    }

    const product = await Product.findOne({
      _id: id,
      isActive: true,
    }).populate("category", "name slug image fields");

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    return res.status(200).json({
      success: true,
      product,
    });
  } catch (error) {
    console.error("Get product error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch product.",
    });
  }
};

// --------------------------------------------------
// ADMIN: CREATE PRODUCT
// --------------------------------------------------

export const createProduct = async (req, res) => {
  try {
    const {
      name,
      category: categoryValue,
      bananaType,
      weight,
      size,
      shelfLife,
      packagingType,
      minimumOrderQuantity,
      price,
      mrp,
      unit,
      availableQuantity,
      availability,
      description,
      origin,
      storageInstructions,
      isFeatured,
      isActive,
    } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Product name is required.",
      });
    }

    // Resolve selected category.
    // Legacy Banana products can still use bananaType.
    let category = null;

    if (categoryValue) {
      category = await resolveCategory(categoryValue);
    } else if (bananaType) {
      category = await resolveCategory("banana");
    }

    if (!category) {
      return res.status(400).json({
        success: false,
        message: "Please select a product category.",
      });
    }

    const customFields = parseJsonField(req.body.customFields, {});

    if (
      !customFields ||
      typeof customFields !== "object" ||
      Array.isArray(customFields)
    ) {
      return res.status(400).json({
        success: false,
        message: "Custom fields must be an object.",
      });
    }

    validateCategoryFields(category, req.body, customFields);

    const parsedPrice = parseNumberField(price, "Price");
    const parsedMrp = parseNumberField(mrp, "MRP");
    const parsedQuantity = parseNumberField(
      availableQuantity,
      "Available quantity",
    );

    const tags = parseTags(req.body.tags);

    const image = req.file?.path || req.body.image || "";

    const slug = await generateProductSlug(name);

    const product = await Product.create({
      name: name.trim(),
      slug,
      category: category._id,

      bananaType: bananaType || "",

      weight: weight || "",
      size: size || "",
      shelfLife: shelfLife || "",
      packagingType: packagingType || "",
      minimumOrderQuantity: minimumOrderQuantity || "",

      price: parsedPrice ?? 0,
      mrp: parsedMrp ?? 0,
      unit: unit || "kg",

      availableQuantity: parsedQuantity ?? 0,
      availability: availability || "Available",

      description: description || "",
      origin: origin || "",
      storageInstructions: storageInstructions || "",

      customFields,
      tags,

      image,

      isFeatured: parseBoolean(isFeatured),
      isActive: parseBoolean(isActive, true),
    });

    await product.populate("category", "name slug image");

    return res.status(201).json({
      success: true,
      message: "Product created successfully.",
      product,
    });
  } catch (error) {
    console.error("Create product error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Failed to create product.",
    });
  }
};

// --------------------------------------------------
// ADMIN: UPDATE PRODUCT
// --------------------------------------------------

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID.",
      });
    }

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    const body = req.body;

    if (body.name !== undefined) {
      if (!body.name.trim()) {
        return res.status(400).json({
          success: false,
          message: "Product name cannot be empty.",
        });
      }

      product.name = body.name.trim();
      product.slug = await generateProductSlug(body.name, product._id);
    }

    // Update category only when supplied.
    if (body.category !== undefined && body.category !== "") {
      const category = await resolveCategory(body.category);
      product.category = category._id;
    }

    const currentCategory = product.category
      ? await Category.findById(product.category)
      : null;

    if (!currentCategory || !currentCategory.isActive) {
      return res.status(400).json({
        success: false,
        message: "Product must have an active category.",
      });
    }

    const stringFields = [
      "bananaType",
      "weight",
      "size",
      "shelfLife",
      "packagingType",
      "minimumOrderQuantity",
      "unit",
      "availability",
      "description",
      "origin",
      "storageInstructions",
    ];

    stringFields.forEach((field) => {
      if (body[field] !== undefined) {
        product[field] = body[field];
      }
    });

    const numericFields = [
      ["price", "Price"],
      ["mrp", "MRP"],
      ["availableQuantity", "Available quantity"],
    ];

    numericFields.forEach(([field, label]) => {
      if (body[field] !== undefined) {
        const value = parseNumberField(body[field], label);

        if (value !== undefined) {
          product[field] = value;
        }
      }
    });

    if (body.isFeatured !== undefined) {
      product.isFeatured = parseBoolean(body.isFeatured);
    }

    if (body.isActive !== undefined) {
      product.isActive = parseBoolean(body.isActive);
    }

    if (body.customFields !== undefined) {
      const customFields = parseJsonField(body.customFields, {});

      if (
        !customFields ||
        typeof customFields !== "object" ||
        Array.isArray(customFields)
      ) {
        return res.status(400).json({
          success: false,
          message: "Custom fields must be an object.",
        });
      }

      product.customFields = customFields;
    }

    if (body.tags !== undefined) {
      product.tags = parseTags(body.tags);
    }

    if (req.file?.path) {
      product.image = req.file.path;
    } else if (body.image !== undefined) {
      product.image = body.image;
    }

    validateCategoryFields(
      currentCategory,
      {
        ...product.toObject(),
        ...body,
      },
      product.customFields || {},
    );

    await product.save();
    await product.populate("category", "name slug image");

    return res.status(200).json({
      success: true,
      message: "Product updated successfully.",
      product,
    });
  } catch (error) {
    console.error("Update product error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Failed to update product.",
    });
  }
};

// --------------------------------------------------
// ADMIN: DELETE PRODUCT (SOFT DELETE)
// --------------------------------------------------

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID.",
      });
    }

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    product.isActive = false;
    await product.save();

    return res.status(200).json({
      success: true,
      message: "Product deleted successfully.",
    });
  } catch (error) {
    console.error("Delete product error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete product.",
    });
  }
};
