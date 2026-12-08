import API from "../api/axios";

// Get all active products
export const getProducts = async () => {
  const response = await API.get("/products");
  return response.data;
};


// Get all products for Admin Dashboard
export const getAllProducts = async () => {
  const response = await API.get("/products");

  return Array.isArray(response.data)
    ? response.data
    : response.data?.products || [];
};


// Get product by ID
export const getProductById = async (id) => {
  const response = await API.get(`/products/${id}`);
  return response.data;
};

// Get active categories
export const getCategories = async () => {
  const response = await API.get("/categories");
  return response.data;
};

// Create product
export const createProduct = async (productData) => {
  const response = await API.post("/products", productData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

// Update product
export const updateProduct = async (id, productData) => {
  const response = await API.put(`/products/${id}`, productData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

// Delete product
export const deleteProduct = async (id) => {
  const response = await API.delete(`/products/${id}`);
  return response.data;
};
