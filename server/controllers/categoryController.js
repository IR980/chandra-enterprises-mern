import mongoose from "mongoose";
import Category from "../models/Category.js";
import Product from "../models/Product.js";

// Convert category name into a URL-friendly slug.
const createSlug = (value) => {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
};

// Validate custom category fields.
const validateFields = (fields) => {
  if (fields === undefined) return true;
  if (!Array.isArray(fields)) return false;

  const allowedTypes = ["text", "number", "select", "boolean"];

  return fields.every((field) => {
    return (
      field.key &&
      field.label &&
      allowedTypes.includes(field.type || "text") &&
      (field.options === undefined || Array.isArray(field.options))
    );
  });
};

// GET /api/categories
// Public: return active categories.
export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find({
      isActive: true,
    }).sort({ sortOrder: 1, name: 1 });

    res.status(200).json({
      success: true,
      count: categories.length,
      categories,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET /api/categories/admin/all
// Admin: return active and inactive categories.
export const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({
      sortOrder: 1,
      name: 1,
    });

    res.status(200).json({
      success: true,
      count: categories.length,
      categories,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET /api/categories/:slug
// Public: get one active category by slug.
export const getCategoryBySlug = async (req, res) => {
  try {
    const category = await Category.findOne({
      slug: req.params.slug.toLowerCase(),
      isActive: true,
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    res.status(200).json({
      success: true,
      category,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// POST /api/categories
// Admin: create a new category.
export const createCategory = async (req, res) => {
  try {
    const { name, description, image, fields, sortOrder } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Category name is required",
      });
    }

    if (!validateFields(fields)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category custom fields",
      });
    }

    const slug = createSlug(req.body.slug || name);

    if (!slug) {
      return res.status(400).json({
        success: false,
        message: "A valid category slug is required",
      });
    }

    const existingCategory = await Category.findOne({
      $or: [{ name: name.trim() }, { slug }],
    });

    if (existingCategory) {
      return res.status(409).json({
        success: false,
        message: "Category name or slug already exists",
      });
    }

    const category = await Category.create({
      name: name.trim(),
      slug,
      description: description || "",
      image: image || "",
      fields: fields || [],
      sortOrder: Number(sortOrder) || 0,
    });

    res.status(201).json({
      success: true,
      message: "Category created successfully",
      category,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message:
        error.code === 11000 ? "Category slug already exists" : error.message,
    });
  }
};

// PUT /api/categories/:id
// Admin: update a category.
export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID",
      });
    }

    const category = await Category.findById(id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    const { name, description, image, fields, sortOrder, isActive } = req.body;

    if (name !== undefined) {
      if (!name.trim()) {
        return res.status(400).json({
          success: false,
          message: "Category name cannot be empty",
        });
      }

      category.name = name.trim();
    }

    if (req.body.slug !== undefined || name !== undefined) {
      category.slug = createSlug(req.body.slug || category.name);
    }

    if (!category.slug) {
      return res.status(400).json({
        success: false,
        message: "A valid category slug is required",
      });
    }

    if (description !== undefined) category.description = description;
    if (image !== undefined) category.image = image;
    if (sortOrder !== undefined) category.sortOrder = Number(sortOrder);

    if (fields !== undefined) {
      if (!validateFields(fields)) {
        return res.status(400).json({
          success: false,
          message: "Invalid category custom fields",
        });
      }

      category.fields = fields;
    }

    if (isActive !== undefined) {
      category.isActive = isActive === true || isActive === "true";
    }

    const duplicate = await Category.findOne({
      _id: { $ne: id },
      $or: [{ name: category.name }, { slug: category.slug }],
    });

    if (duplicate) {
      return res.status(409).json({
        success: false,
        message: "Another category already uses this name or slug",
      });
    }

    await category.save();

    res.status(200).json({
      success: true,
      message: "Category updated successfully",
      category,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message:
        error.code === 11000 ? "Category slug already exists" : error.message,
    });
  }
};

// DELETE /api/categories/:id
// Admin: safely deactivate a category instead of deleting it.
export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID",
      });
    }

    const category = await Category.findById(id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    // Do not deactivate a category that still has products.
    const productCount = await Product.countDocuments({
      category: category._id,
    });

    if (productCount > 0) {
      return res.status(409).json({
        success: false,
        message: `This category has ${productCount} products. Move or remove those products before deactivating it.`,
      });
    }

    category.isActive = false;
    await category.save();

    res.status(200).json({
      success: true,
      message: "Category deactivated successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
