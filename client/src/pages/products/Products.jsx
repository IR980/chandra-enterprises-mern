import { useEffect, useMemo, useState } from "react";
import { getProducts } from "../../api/productApi";
import { motion } from "framer-motion";

import {
  FaWhatsapp,
  FaSearch,
  FaBoxOpen,
  FaLeaf,
  FaRedo,
  FaArrowRight,
  FaCheckCircle,
  FaStar,
  FaTimes,
} from "react-icons/fa";

const WHATSAPP_NUMBER = "919694578476";

const FALLBACK_IMAGE =
  "https://placehold.co/600x450/17251b/ffffff?text=Chandra+Enterprises";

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
  // CATEGORY HELPERS
  // ---------------------------------------

  const getCategoryName = (product) => {
    if (product.category && typeof product.category === "object") {
      return product.category.name || "Product";
    }

    if (
      typeof product.category === "string" &&
      product.category.toLowerCase() === "banana"
    ) {
      return "Banana";
    }

    if (product.bananaType) {
      return "Banana";
    }

    return "Product";
  };

  const getCategorySlug = (product) => {
    if (product.category && typeof product.category === "object") {
      return product.category.slug || "";
    }

    if (product.bananaType) return "banana";

    return "";
  };

  const getCategoryDetail = (product) => {
    if (product.bananaType) {
      return product.bananaType;
    }

    const customFields = product.customFields || {};

    return (
      customFields.variety ||
      customFields.productForm ||
      getCategoryName(product)
    );
  };

  // ---------------------------------------
  // DYNAMIC CATEGORIES
  // ---------------------------------------

  const categories = useMemo(() => {
    const uniqueCategories = new Map();

    products.forEach((product) => {
      const categoryName = getCategoryName(product);
      const categorySlug = getCategorySlug(product);

      if (categoryName !== "Product") {
        uniqueCategories.set(
          categorySlug || categoryName.toLowerCase(),
          categoryName,
        );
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
      const categoryName = getCategoryName(product);
      const categorySlug = getCategorySlug(product);

      const customFields =
        product.customFields && typeof product.customFields === "object"
          ? Object.values(product.customFields)
              .map((value) =>
                typeof value === "object"
                  ? JSON.stringify(value)
                  : String(value),
              )
              .join(" ")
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
        categorySlug.toLowerCase() === selectedCategory.toLowerCase();

      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, selectedCategory]);

  // ---------------------------------------
  // PRODUCT SPECIFICATIONS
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
      if (value !== undefined && value !== null && value !== "") {
        specifications.push({ label, value });
      }
    });

    // Dynamic category-specific fields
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
  // PRODUCT IMAGE
  // ---------------------------------------

  const getProductImage = (product) => {
    return product.image || product.images?.[0]?.url || FALLBACK_IMAGE;
  };

  // ---------------------------------------
  // AVAILABILITY STYLE
  // ---------------------------------------

  const getAvailabilityStyle = (availability) => {
    switch (availability) {
      case "Available":
        return "bg-green-500/10 text-green-400 border-green-500/20";

      case "Out of Stock":
        return "bg-red-500/10 text-red-400 border-red-500/20";

      case "Coming Soon":
        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";

      default:
        return "bg-gray-500/10 text-gray-400 border-gray-500/20";
    }
  };

  // ---------------------------------------
  // WHATSAPP ENQUIRY
  // ---------------------------------------

  const handleWhatsAppEnquiry = (product) => {
    const message = `Hello Chandra Enterprises,

I am interested in your product.

Product: ${product.name}
Category: ${getCategoryName(product)}
${product.weight ? `Weight: ${product.weight}` : ""}
${product.minimumOrderQuantity ? `Minimum Order: ${product.minimumOrderQuantity}` : ""}

Please share the price, availability and order details.

Thank you.`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message,
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  // ---------------------------------------
  // RESET FILTERS
  // ---------------------------------------

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All");
  };

  // ---------------------------------------
  // RENDER
  // ---------------------------------------

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* ================= HERO SECTION ================= */}

      <section className="relative py-12 md:py-20 bg-linear-to-b from-black via-black to-gray-950 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-green-500/10 blur-3xl rounded-full pointer-events-none" />

        <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-500/10 blur-3xl rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 px-5 py-2 rounded-full text-yellow-400 text-sm font-semibold border border-white/10">
              <FaLeaf />
              Our Products
            </div>

            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              Premium Fresh Products For  
              <span className=" text-yellow-400 mt-2">
                  Wholesale & Export
              </span>
            </h1>

            <p className="mt-2 max-w-3xl mx-auto text-base md:text-lg text-gray-300 leading-relaxed">
              Chandra Enterprises supplies quality agricultural products with
              reliable packaging, storage and logistics support.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mt-4">
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <FaCheckCircle className="text-green-400" />
                Quality Products
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-300">
                <FaCheckCircle className="text-green-400" />
                Wholesale Supply
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-300">
                <FaCheckCircle className="text-green-400" />
                Reliable Logistics
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= PRODUCT SECTION ================= */}

      <section className="py-2 md:py-3">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-10">
          {/* SECTION HEADING */}

          <div className="text-center mb-4">
            <p className="text-yellow-400 uppercase tracking-[0.25em] text-sm font-bold">
              Explore Our Collection
            </p>
          </div>

          {/* SEARCH */}

          <div className="flex justify-center">
            <div className="relative w-full max-w-2xl">
              <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                type="text"
                placeholder="Search bananas, mushrooms and products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-12 py-3 outline-none text-white focus:border-yellow-500 transition"
              />

              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                  aria-label="Clear search"
                >
                  <FaTimes />
                </button>
              )}
            </div>
          </div>

          {/* CATEGORY FILTER */}

          {!loading && categories.length > 1 && (
            <div className="flex flex-wrap justify-center gap-3 mt-4">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2.5 rounded-full border text-sm font-semibold transition-all duration-300 ${
                    selectedCategory === category
                      ? "bg-yellow-500 text-black border-yellow-500 shadow-lg shadow-yellow-500/20"
                      : "bg-white/5 text-gray-300 border-white/10 hover:border-yellow-500 hover:text-yellow-400"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          )}

          {/* PRODUCT COUNT */}

          {!loading && !error && (
            <div className="flex flex-wrap items-center justify-between gap-3 mt-4 mb-3">
              <p className="text-gray-400 text-sm">
                Showing{" "}
                <span className="text-yellow-400 font-bold">
                  {filteredProducts.length}
                </span>{" "}
                of {products.length} products
              </p>

              {(searchTerm || selectedCategory !== "All") && (
                <button
                  onClick={clearFilters}
                  className="text-yellow-400 hover:text-yellow-300 text-sm flex items-center gap-2"
                >
                  <FaTimes />
                  Clear Filters
                </button>
              )}
            </div>
          )}

          {/* LOADING */}

          {loading && (
            <div className="text-center py-24">
              <div className="w-12 h-12 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin mx-auto" />

              <p className="text-yellow-400 mt-5">Loading Products...</p>
            </div>
          )}

          {/* ERROR */}

          {!loading && error && (
            <div className="text-center py-20">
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
            <div className="text-center py-24">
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
                  onClick={clearFilters}
                  className="mt-5 text-yellow-400 hover:text-yellow-300 underline"
                >
                  Clear Filters
                </button>
              )}
            </div>
          )}

          {/* ================= PRODUCT GRID ================= */}

          {!loading && !error && filteredProducts.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
              {filteredProducts.map((product, index) => {
                const specifications = getSpecifications(product);

                const availability = product.availability || "Available";

                return (
                  <motion.div
                    key={product._id || index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: Math.min(index * 0.06, 0.3),
                    }}
                    viewport={{ once: true }}
                    className="group relative"
                  >
                    {/* HOVER GLOW */}

                    <div className="absolute inset-0 bg-linear-to-r from-green-500 to-yellow-500 opacity-0 group-hover:opacity-20 blur-2xl transition-all duration-500 rounded-3xl" />

                    {/* CARD */}

                    <div className="relative h-full flex flex-col bg-[#101510] border border-white/10 rounded-3xl overflow-hidden hover:border-yellow-500/40 transition-all duration-300">
                      {/* IMAGE */}

                      <div className="relative overflow-hidden h-60 sm:h-64 bg-gray-900">
                        <img
                          src={getProductImage(product)}
                          alt={product.name || "Product"}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = FALLBACK_IMAGE;
                          }}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />

                        {/* IMAGE OVERLAY */}

                        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent pointer-events-none" />

                        {/* CATEGORY BADGE */}

                        <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md text-yellow-400 px-4 py-2 rounded-full text-xs font-semibold border border-yellow-500/20">
                          <span className="flex items-center gap-2">
                            <FaLeaf />
                            {getCategoryName(product)}
                          </span>
                        </div>

                        {/* FEATURED BADGE */}

                        {product.isFeatured && (
                          <div className="absolute top-4 right-4 bg-yellow-500 text-black px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1">
                            <FaStar />
                            Featured
                          </div>
                        )}

                        {/* AVAILABILITY */}

                        <div className="absolute bottom-4 left-4">
                          <span
                            className={`px-3 py-1.5 rounded-full text-xs font-semibold border backdrop-blur-md ${getAvailabilityStyle(
                              availability,
                            )}`}
                          >
                            {availability}
                          </span>
                        </div>
                      </div>

                      {/* CONTENT */}

                      <div className="p-5 flex flex-col flex-1">
                        {/* CATEGORY DETAIL */}

                        <p className="text-green-400 text-xs font-semibold uppercase tracking-wider">
                          {getCategoryDetail(product)}
                        </p>

                        {/* PRODUCT NAME */}

                        <h3 className="mt-2 text-xl font-bold text-white leading-snug">
                          {product.name}
                        </h3>

                        {/* DESCRIPTION */}

                        <p className="mt-3 text-gray-400 text-sm leading-relaxed line-clamp-3">
                          {product.description ||
                            "Quality agricultural product from Chandra Enterprises."}
                        </p>

                        {/* SPECIFICATIONS */}

                        {specifications.length > 0 && (
                          <div className="mt-5 pt-4 border-t border-white/10 space-y-3">
                            {specifications.map((specification) => (
                              <div
                                key={specification.label}
                                className="flex justify-between items-start gap-3 text-sm"
                              >
                                <span className="text-gray-400 shrink-0">
                                  {specification.label}
                                </span>

                                <span className="text-white font-medium text-right wrap-break-word">
                                  {specification.value}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* PRICE */}

                        {Number(product.price) > 0 && (
                          <div className="mt-5">
                            <p className="text-xs text-gray-500">
                              Product Price
                            </p>

                            <p className="text-yellow-400 font-bold text-xl mt-1">
                              ₹{Number(product.price).toLocaleString("en-IN")}
                              {product.unit ? ` / ${product.unit}` : ""}
                            </p>
                          </div>
                        )}

                        {/* ENQUIRY BUTTON */}

                        <div className="mt-auto pt-6">
                          <button
                            onClick={() => handleWhatsAppEnquiry(product)}
                            className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white font-semibold py-3.5 rounded-xl transition-all duration-300 cursor-pointer"
                          >
                            <FaWhatsapp className="text-xl" />
                            Enquire on WhatsApp
                            <FaArrowRight className="text-sm ml-1" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ================= BUSINESS ENQUIRY SECTION ================= */}

      <section className="py-16 bg-linear-to-b from-gray-950 to-black border-t border-white/10">
        <div className="max-w-5xl mx-auto px-5 text-center">
          <div className="inline-flex items-center gap-2 text-yellow-400 text-sm font-semibold">
            <FaLeaf />
            CHANDRA ENTERPRISES
          </div>

          <h2 className="text-2xl md:text-3xl font-bold mt-4">
            Looking for Bulk Agricultural Supply?
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto leading-relaxed">
            Contact our team for product availability, wholesale pricing,
            packaging requirements and logistics support.
          </p>

          <button
            onClick={() => {
              const message =
                "Hello Chandra Enterprises, I am interested in your wholesale agricultural products. Please share your catalogue and pricing details.";

              window.open(
                `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
                "_blank",
                "noopener,noreferrer",
              );
            }}
            className="mt-7 inline-flex items-center justify-center gap-3 bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-8 py-4 rounded-xl transition-all"
          >
            <FaWhatsapp className="text-xl" />
            Contact for Wholesale Enquiry
          </button>
        </div>
      </section>
    </div>
  );
};

export default Products;
