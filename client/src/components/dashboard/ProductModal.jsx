import { useEffect, useState } from "react";
import { FaTimes } from "react-icons/fa";
import toast from "react-hot-toast";

import {
  createProduct,
  updateProduct,
  getCategories,
} from "../../api/productApi";

// Initial form values
const initialFormData = {
  name: "",
  category: "",
  bananaType: "",
  weight: "",
  size: "48 x 38 x 24",
  shelfLife: "",
  packagingType: "",
  availability: "Available",
  minimumOrderQuantity: "",
  description: "",
  customFields: {},
};

// Default Banana fields
const bananaDefaultFields = [
  {
    key: "bananaType",
    label: "Banana Variety",
    type: "select",
    required: true,
    options: [
      "Cavendish Banana",
      "Raw Banana",
      "Green Banana",
      "Premium Banana",
      "Robusta",
      "Other",
    ],
  },
  {
    key: "weight",
    label: "Weight",
    type: "text",
    required: true,
    unit: "KG",
  },
  {
    key: "size",
    label: "Banana Size",
    type: "text",
  },
  {
    key: "shelfLife",
    label: "Shelf Life",
    type: "text",
    required: true,
  },
  {
    key: "packagingType",
    label: "Packaging Type",
    type: "text",
    required: true,
  },
  {
    key: "minimumOrderQuantity",
    label: "Minimum Order Quantity",
    type: "text",
    required: true,
  },
];

// Standard product fields stored directly in Product model
const rootProductFields = [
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
];

const ProductModal = ({ isOpen, onClose, refreshProducts, editProduct }) => {
  const [formData, setFormData] = useState(initialFormData);

  const [categories, setCategories] = useState([]);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  const [loading, setLoading] = useState(false);
  const [loadingCategories, setLoadingCategories] = useState(false);

  // Load active categories
  useEffect(() => {
    if (!isOpen) return;

    const fetchCategories = async () => {
      try {
        setLoadingCategories(true);

        const response = await getCategories();

        setCategories(
          Array.isArray(response?.categories) ? response.categories : [],
        );
      } catch (error) {
        console.error("Category loading error:", error);

        toast.error(
          error.response?.data?.message || "Unable to load product categories",
        );
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, [isOpen]);

  // Prepare form when adding or editing
  useEffect(() => {
    if (!isOpen) return;

    if (editProduct) {
      const categoryId =
        typeof editProduct.category === "object"
          ? editProduct.category?._id
          : editProduct.category || "";

      setFormData({
        ...initialFormData,
        ...editProduct,
        category: categoryId,
        customFields: editProduct.customFields || {},
      });

      setPreview(editProduct.image || editProduct.images?.[0]?.url || "");

      setImage(null);
    } else {
      setFormData(initialFormData);
      setPreview("");
      setImage(null);
    }
  }, [editProduct, isOpen]);

  // Select default category for new products
  useEffect(() => {
    if (!isOpen || editProduct || categories.length === 0) {
      return;
    }

    setFormData((prev) => {
      if (prev.category) return prev;

      const bananaCategory = categories.find(
        (category) => category.slug === "banana",
      );

      return {
        ...prev,
        category: bananaCategory?._id || categories[0]._id,
      };
    });
  }, [categories, editProduct, isOpen]);

  // Selected category
  const selectedCategory = categories.find(
    (category) => category._id === formData.category,
  );

  const isBanana = selectedCategory?.slug === "banana";

  // Category-specific fields
  const getCategoryFields = () => {
    const configuredFields = selectedCategory?.fields || [];

    if (!isBanana) {
      return configuredFields;
    }

    const configuredKeys = configuredFields.map((field) => field.key);

    const missingDefaults = bananaDefaultFields.filter(
      (field) => !configuredKeys.includes(field.key),
    );

    return [...configuredFields, ...missingDefaults];
  };

  const categoryFields = getCategoryFields();

  // General input handler
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Category change handler
  const handleCategoryChange = (e) => {
    const categoryId = e.target.value;

    setFormData((prev) => ({
      ...prev,
      category: categoryId,
      bananaType: "",
      weight: "",
      size: "",
      shelfLife: "",
      packagingType: "",
      minimumOrderQuantity: "",
      customFields: {},
    }));
  };

  // Dynamic category field handler
  const handleDynamicFieldChange = (key, value) => {
    setFormData((prev) => {
      if (rootProductFields.includes(key)) {
        return {
          ...prev,
          [key]: value,
        };
      }

      return {
        ...prev,
        customFields: {
          ...prev.customFields,
          [key]: value,
        },
      };
    });
  };

  // Image upload handler
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image");
      e.target.value = "";
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  // Get current value of a dynamic field
  const getFieldValue = (field) => {
    if (rootProductFields.includes(field.key)) {
      return formData[field.key] ?? "";
    }

    return formData.customFields?.[field.key] ?? "";
  };

  // Render category-specific input
  const renderDynamicField = (field) => {
    const value = getFieldValue(field);

    const commonClass =
      "w-full min-w-0 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-yellow-400";

    return (
      <div key={field.key} className="min-w-0">
        <label className="block text-white mb-2">
          {field.label}
          {field.unit ? ` (${field.unit})` : ""}
          {field.required && <span className="text-red-400 ml-1">*</span>}
        </label>

        {field.type === "select" ? (
          <select
            value={value}
            onChange={(e) =>
              handleDynamicFieldChange(field.key, e.target.value)
            }
            className={commonClass}
            required={field.required}
            disabled={loading}
          >
            <option value="">Select {field.label}</option>

            {(field.options || []).map((option, index) => {
              const optionValue =
                typeof option === "object" ? option.value : option;

              const optionLabel =
                typeof option === "object" ? option.label : option;

              return (
                <option key={index} value={optionValue}>
                  {optionLabel}
                </option>
              );
            })}
          </select>
        ) : field.type === "boolean" ? (
          <label className="flex items-center gap-3 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white">
            <input
              type="checkbox"
              checked={Boolean(value)}
              onChange={(e) =>
                handleDynamicFieldChange(field.key, e.target.checked)
              }
              className="w-5 h-5 accent-yellow-400"
              disabled={loading}
            />

            <span>{field.label}</span>
          </label>
        ) : (
          <input
            type={field.type === "number" ? "number" : "text"}
            value={value}
            onChange={(e) =>
              handleDynamicFieldChange(field.key, e.target.value)
            }
            placeholder={`Enter ${field.label}`}
            className={commonClass}
            required={field.required}
            disabled={loading}
          />
        )}
      </div>
    );
  };

  // Submit product
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.category) {
      toast.error("Please select a product category");
      return;
    }

    if (!formData.name.trim()) {
      toast.error("Please enter product name");
      return;
    }

    if (!formData.description.trim()) {
      toast.error("Please enter product description");
      return;
    }

    if (!editProduct && !image) {
      toast.error("Please select a product image");
      return;
    }

    try {
      setLoading(true);

      const data = new FormData();

      // Send standard product fields
      Object.keys(formData).forEach((key) => {
        if (key === "customFields" || key === "category") {
          return;
        }

        data.append(key, formData[key] ?? "");
      });

      // Send category ID
      data.append("category", formData.category);

      // Send dynamic fields as JSON
      data.append("customFields", JSON.stringify(formData.customFields || {}));

      // Send image
      if (image) {
        data.append("image", image);
      }

      let response;

      if (editProduct) {
        response = await updateProduct(editProduct._id, data);

        toast.success(response.message || "Product updated successfully");
      } else {
        response = await createProduct(data);

        toast.success(response.message || "Product added successfully");
      }

      setFormData(initialFormData);
      setImage(null);
      setPreview("");

      await refreshProducts();

      onClose();
    } catch (error) {
      console.error("Product save error:", error);

      toast.error(
        error.response?.data?.message ||
          (editProduct ? "Failed to update product" : "Failed to add product"),
      );
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    // FULL SCREEN OVERLAY
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm overflow-y-auto overscroll-contain">
      {/* RESPONSIVE MODAL POSITION */}
      <div className="min-h-full flex justify-center items-start sm:items-center p-2 sm:p-5">
        {/* MODAL CONTAINER */}
        <div className="bg-slate-900 w-full max-w-3xl rounded-2xl sm:rounded-3xl border border-slate-700 shadow-2xl flex flex-col max-h-[calc(100vh-1rem)] sm:max-h-[calc(100dvh-2.5rem)] overflow-hidden">
          {/* HEADER */}
          <div className="flex justify-between items-center px-5 sm:px-8 py-4 sm:py-6 border-b border-slate-700 shrink-0">
            <div>
              <h2 className="text-xl sm:text-3xl font-bold text-white">
                {editProduct ? "Edit Product" : "Add Product"}
              </h2>

              <p className="text-gray-400 mt-1 sm:mt-2 text-xs sm:text-sm">
                Add or update a product in your catalogue.
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-red-600 hover:bg-red-700 flex justify-center items-center text-white shrink-0 disabled:opacity-50"
              aria-label="Close product form"
            >
              <FaTimes />
            </button>
          </div>

          {/* SCROLLABLE FORM */}
          <form
            onSubmit={handleSubmit}
            className="p-5 sm:p-8 space-y-6 overflow-y-auto flex-1 min-h-0 overscroll-contain"
          >
            {/* CATEGORY */}
            <div>
              <label className="block text-white mb-2">
                Product Category *
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleCategoryChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-yellow-400"
                required
                disabled={loadingCategories || loading}
              >
                <option value="">
                  {loadingCategories
                    ? "Loading categories..."
                    : "Select Category"}
                </option>

                {categories.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.name}
                  </option>
                ))}
              </select>

              {!loadingCategories && categories.length === 0 && (
                <p className="text-red-400 text-sm mt-2">
                  No active categories found. Please check your category
                  settings.
                </p>
              )}
            </div>

            {/* PRODUCT NAME */}
            <div>
              <label className="block text-white mb-2">Product Name *</label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter product name"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-yellow-400"
                required
                disabled={loading}
              />
            </div>

            {/* CATEGORY-SPECIFIC FIELDS */}
            {selectedCategory && (
              <div className="border border-slate-700 rounded-2xl p-4 sm:p-5 space-y-5">
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-white">
                    {selectedCategory.name} Details
                  </h3>

                  <p className="text-sm text-gray-400 mt-1">
                    Enter the information required for this category.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                  {categoryFields.map((field) => renderDynamicField(field))}
                </div>
              </div>
            )}

            {/* AVAILABILITY */}
            <div>
              <label className="block text-white mb-2">Availability</label>

              <select
                name="availability"
                value={formData.availability}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-yellow-400"
                disabled={loading}
              >
                <option value="Available">Available</option>
                <option value="Out of Stock">Out of Stock</option>
                <option value="Coming Soon">Coming Soon</option>
              </select>
            </div>

            {/* DESCRIPTION */}
            <div>
              <label className="block text-white mb-2">Description *</label>

              <textarea
                rows="5"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter product description..."
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-yellow-400 resize-y"
                required
                disabled={loading}
              />
            </div>

            {/* IMAGE UPLOAD */}
            <div>
              <label className="block text-white mb-3">
                Product Image {!editProduct && "*"}
              </label>

              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/jpg"
                onChange={handleImageChange}
                className="w-full min-w-0 bg-slate-800 border border-slate-700 rounded-xl px-3 sm:px-4 py-3 text-white file:mr-3 file:bg-yellow-400 file:text-black file:border-0 file:rounded-lg file:px-3 file:py-2"
                required={!editProduct}
                disabled={loading}
              />

              {editProduct && (
                <p className="text-gray-400 text-xs mt-2">
                  Leave empty to keep the existing product image.
                </p>
              )}
            </div>

            {/* IMAGE PREVIEW */}
            {preview && (
              <div>
                <label className="block text-white mb-3">Image Preview</label>

                <img
                  src={preview}
                  alt="Product Preview"
                  className="w-36 h-36 sm:w-52 sm:h-52 object-cover rounded-2xl border-2 border-yellow-400"
                />
              </div>
            )}

            {/* ACTION BUTTONS */}
            <div className="sticky bottom-0 flex flex-col-reverse sm:flex-row justify-end gap-3 sm:gap-4 pt-4 pb-1 bg-slate-900 border-t border-slate-700">
              <button
                type="button"
                onClick={onClose}
                disabled={loading}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-700 hover:bg-slate-600 text-white transition disabled:opacity-60"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading || loadingCategories || !selectedCategory}
                className="w-full sm:w-auto px-8 py-3 rounded-xl bg-yellow-400 hover:bg-yellow-500 text-black font-semibold transition disabled:opacity-60"
              >
                {loading
                  ? "Saving..."
                  : editProduct
                    ? "Update Product"
                    : "Save Product"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
