import { useEffect, useMemo, useState } from "react";
import { getProducts } from "../../api/productApi";
import { motion } from "framer-motion";
import {
  FaWhatsapp,
  FaSearch,
  FaBoxOpen,
  FaLeaf,
  FaRedo,
} from "react-icons/fa";

const WHATSAPP_NUMBER = "919694578476";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ---------------------------------------
  // FETCH PRODUCTS
  // ---------------------------------------

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getProducts();

      // Support both old and new API response formats.
      const productList = Array.isArray(response)
        ? response
        : Array.isArray(response?.products)
          ? response.products
          : [];

      setProducts(productList);
    } catch (err) {
      console.error("Fetch products error:", err);
      setError(
        err.response?.data?.message ||
          "Unable to load products. Please try again.",
      );
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ---------------------------------------
  // DYNAMIC CATEGORIES
  // ---------------------------------------

  const categories = useMemo(() => {
    const uniqueCategories = new Map();

    products.forEach((product) => {
      const category = product.category;

      if (category && typeof category === "object") {
        uniqueCategories.set(category.slug || category._id, category.name);
      } else if (product.bananaType) {
        uniqueCategories.set("banana", "Banana");
      }
    });

    return ["All", ...Array.from(uniqueCategories.values())];
  }, [products]);

  // ---------------------------------------
  // SEARCH AND CATEGORY FILTER
  // ---------------------------------------

  const filteredProducts = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    return products.filter((product) => {
      const categoryName =
        typeof product.category === "object"
          ? product.category?.name || ""
          : "";

      const categorySlug =
        typeof product.category === "object"
          ? product.category?.slug || ""
          : "";

      const customFields =
        product.customFields && typeof product.customFields === "object"
          ? Object.values(product.customFields).join(" ")
          : "";

      const searchableText = [
        product.name,
        product.description,
        product.bananaType,
        categoryName,
        customFields,
        ...(Array.isArray(product.tags) ? product.tags : []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableText.includes(search);

      const matchesCategory =
        selectedCategory === "All" ||
        categoryName.toLowerCase() === selectedCategory.toLowerCase() ||
        categorySlug.toLowerCase() === selectedCategory.toLowerCase() ||
        (selectedCategory === "Banana" &&
          !product.category &&
          Boolean(product.bananaType));

      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, selectedCategory]);

  // ---------------------------------------
  // CATEGORY-SPECIFIC SPECIFICATIONS
  // ---------------------------------------

  const getSpecifications = (product) => {
    const specifications = [];

    const standardFields = [
      ["Weight", product.weight],
      ["Size", product.size],
      ["Shelf Life", product.shelfLife],
      ["Packaging", product.packagingType],
      ["Minimum Order", product.minimumOrderQuantity],
    ];

    standardFields.forEach(([label, value]) => {
      if (value) {
        specifications.push({ label, value });
      }
    });

    // Dynamic category-specific fields.
    if (product.customFields && typeof product.customFields === "object") {
      Object.entries(product.customFields).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          const label = key
            .replace(/([A-Z])/g, " $1")
            .replace(/^./, (letter) => letter.toUpperCase());

          specifications.push({
            label,
            value:
              typeof value === "boolean"
                ? value
                  ? "Yes"
                  : "No"
                : String(value),
          });
        }
      });
    }

    return specifications;
  };

  // ---------------------------------------
  // CATEGORY DISPLAY
  // ---------------------------------------

  const getCategoryName = (product) => {
    if (product.category && typeof product.category === "object") {
      return product.category.name || "Product";
    }

    if (product.bananaType) return "Banana";

    return "Product";
  };

  const getCategoryDetail = (product) => {
    if (product.bananaType) return product.bananaType;

    const customFields = product.customFields || {};

    return (
      customFields.variety ||
      customFields.productForm ||
      getCategoryName(product)
    );
  };

  // ---------------------------------------
  // WHATSAPP ENQUIRY
  // ---------------------------------------

  const handleWhatsAppEnquiry = (product) => {
    const message = `Hello Chandra Enterprises,

I am interested in your product:

Product: ${product.name}
Category: ${getCategoryName(product)}
${product.weight ? `Weight: ${product.weight}` : ""}

Please share the price, availability and order details.

Thank you.`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message,
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  // ---------------------------------------
  // IMAGE FALLBACK
  // ---------------------------------------

  const fallbackImage =
    "https://placehold.co/600x400/17251b/ffffff?text=Chandra+Enterprises";

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative py-24 bg-linear-to-b from-black via-black to-gray-950">
        <div className="absolute top-0 left-0 w-96 h-96 bg-green-500/10 blur-3xl rounded-full pointer-events-none" />

        <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-500/10 blur-3xl rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-yellow-400 text-sm font-semibold border border-white/10">
              <FaLeaf />
              Our Products
            </div>

            <h1 className="mt-5 text-3xl md:text-5xl font-extrabold leading-tight">
              Premium Fresh Products for Wholesale & Export
            </h1>

            <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-300 leading-relaxed">
              Chandra Enterprises supplies quality agricultural products with
              reliable packaging, storage and logistics support.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SEARCH AND FILTER SECTION */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          {/* SEARCH */}
          <div className="flex justify-center">
            <div className="relative w-full lg:w-137.5">
              <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                type="text"
                placeholder="Search bananas, mushrooms and products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-5 py-4 outline-none text-white focus:border-yellow-500 transition"
              />
            </div>
          </div>

          {/* CATEGORY FILTER */}
          {!loading && categories.length > 1 && (
            <div className="flex flex-wrap justify-center gap-3 mt-7">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-2 rounded-full border text-sm font-semibold transition ${
                    selectedCategory === category
                      ? "bg-yellow-500 text-black border-yellow-500"
                      : "bg-white/5 text-gray-300 border-white/10 hover:border-yellow-500 hover:text-yellow-400"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          )}

          {/* LOADING */}
          {loading && (
            <div className="text-center mt-16 text-yellow-400 text-xl">
              Loading Products...
            </div>
          )}

          {/* ERROR */}
          {!loading && error && (
            <div className="text-center mt-16">
              <p className="text-red-400 text-lg mb-5">{error}</p>

              <button
                onClick={fetchProducts}
                className="inline-flex items-center gap-2 bg-yellow-500 text-black px-6 py-3 rounded-xl font-semibold hover:bg-yellow-400 transition"
              >
                <FaRedo />
                Try Again
              </button>
            </div>
          )}

          {/* NO PRODUCTS */}
          {!loading && !error && filteredProducts.length === 0 && (
            <div className="text-center mt-20 py-12">
              <FaBoxOpen className="mx-auto text-5xl text-gray-600 mb-5" />

              <h2 className="text-2xl font-bold text-gray-300">
                No Products Found
              </h2>

              <p className="mt-3 text-gray-500">
                {products.length === 0
                  ? "Products will appear here once they are added."
                  : "Try another search term or category."}
              </p>

              {(searchTerm || selectedCategory !== "All") && (
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory("All");
                  }}
                  className="mt-5 text-yellow-400 hover:text-yellow-300 underline"
                >
                  Clear Filters
                </button>
              )}
            </div>
          )}

          {/* PRODUCT COUNT */}
          {!loading && !error && filteredProducts.length > 0 && (
            <div className="mt-10 mb-5 text-gray-400 text-sm">
              Showing {filteredProducts.length} of {products.length} products
            </div>
          )}

          {/* PRODUCT GRID */}
          {!loading && !error && filteredProducts.length > 0 && (
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProducts.map((product, index) => {
                const specifications = getSpecifications(product);

                return (
                  <motion.div
                    key={product._id || index}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.7,
                      delay: index * 0.08,
                    }}
                    viewport={{ once: true }}
                    className="group relative"
                  >
                    <div className="absolute inset-0 bg-linear-to-r from-green-500 to-yellow-500 opacity-0 group-hover:opacity-20 blur-2xl transition-all duration-500 rounded-3xl" />

                    <div className="relative h-full flex flex-col bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl hover:-translate-y-2 transition-all duration-500">
                      {/* PRODUCT IMAGE */}
                      <div className="overflow-hidden h-64 bg-gray-900">
                        <img
                          src={product.image || fallbackImage}
                          alt={product.name || "Product"}
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = fallbackImage;
                          }}
                          className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                        />
                      </div>

                      {/* PRODUCT CONTENT */}
                      <div className="p-5 flex flex-col flex-1">
                        {/* CATEGORY BADGE */}
                        <div className="inline-flex self-start items-center gap-2 bg-yellow-500/10 text-yellow-400 px-4 py-2 rounded-full text-sm border border-yellow-500/20">
                          <FaBoxOpen />

                          {getCategoryName(product)}
                        </div>

                        {/* PRODUCT NAME */}
                        <h3 className="mt-4 text-xl font-bold">
                          {product.name}
                        </h3>

                        {/* CATEGORY DETAIL */}
                        <p className="mt-2 text-sm text-green-400">
                          {getCategoryDetail(product)}
                        </p>

                        {/* DESCRIPTION */}
                        <p className="mt-3 text-gray-400 text-sm leading-relaxed line-clamp-3">
                          {product.description ||
                            "Quality agricultural product from Chandra Enterprises."}
                        </p>

                        {/* SPECIFICATIONS */}
                        {specifications.length > 0 && (
                          <div className="mt-5 space-y-3 text-gray-400 text-sm">
                            {specifications.map((specification) => (
                              <p
                                key={specification.label}
                                className="flex justify-between gap-3"
                              >
                                <span className="text-white font-semibold">
                                  {specification.label}:
                                </span>

                                <span className="text-right wrap-break-word">
                                  {specification.value}
                                </span>
                              </p>
                            ))}
                          </div>
                        )}

                        {/* PRICE */}
                        {Number(product.price) > 0 && (
                          <div className="mt-5 text-yellow-400 font-bold text-lg">
                            ₹{product.price}
                            {product.unit ? ` / ${product.unit}` : ""}
                          </div>
                        )}

                        {/* AVAILABILITY */}
                        <div className="mt-5 inline-block self-start bg-green-500/10 text-green-400 px-4 py-2 rounded-full text-sm border border-green-500/20">
                          {product.availability || "Available"}
                        </div>

                        {/* WHATSAPP BUTTON */}
                        <button
                          onClick={() => handleWhatsAppEnquiry(product)}
                          className="mt-6 w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white font-semibold py-3 rounded-xl transition-all duration-300"
                        >
                          <FaWhatsapp className="text-xl" />
                          Enquire on WhatsApp
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Products;
