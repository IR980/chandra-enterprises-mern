import express from "express";

import {
  getCategories,
  getAllCategories,
  getCategoryBySlug,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../controllers/categoryController.js";

import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// 1. ADMIN ROUTE
// Get all categories, including inactive categories
router.get("/admin/all", protect, getAllCategories); 
// adminOnly
// 2. PUBLIC ROUTES
// Get all active categories
router.get("/", getCategories);

// Get one active category using its slug
router.get("/:slug", getCategoryBySlug);

// 3. ADMIN ROUTES
// Create category
router.post("/", protect, adminOnly, createCategory);

// Update category
router.put("/:id", protect, adminOnly, updateCategory);

// Deactivate category
router.delete("/:id", protect, adminOnly, deleteCategory);

export default router;
