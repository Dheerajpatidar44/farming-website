import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { FaHeart, FaRegHeart, FaStar } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { toggleWishlist } from "../../redux/wishlistSlice";
import { BASE_URL } from "../../constants/urls";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const fallbackImage = "/images/sunny.jpg";

const CATEGORIES = [
  "All Categories",
  "Fruit Seeds",
  "Vegetable Seeds",
  "Fertilizers",
  "Pesticides",
  "Herbs",
  "Organic",
  "Tools & Equipment",
  "Other",
];

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const wishlistItems = useSelector((state) => state.wishlist?.items || []);
  const user = useSelector((state) => state.auth.user);

  const isInWishlist = (id) => {
    if (!id) return false;
    return wishlistItems.some((item) => {
      const wishId = (item._id || item).toString();
      return wishId === id.toString();
    });
  };

  const handleToggleWishlist = (e, productId) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      navigate("/login");
      return;
    }
    dispatch(toggleWishlist(productId)).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        toast.success(res.payload.message || "Wishlist updated");
      } else {
        toast.error(res.payload || "Failed to update wishlist");
      }
    });
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${BASE_URL}/api/products`);
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch products");
        }

        setProducts(Array.isArray(data) ? data : []);
        setError("");
      } catch (err) {
        setError(err.message || "Unable to load products right now.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts =
    selectedCategory === "All Categories"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-white text-[#222222] min-h-screen">
      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {/* Mobile Filter Toggle */}
        <div className="md:hidden mb-4">
          <button
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="w-full flex items-center justify-between bg-[#f0fdf4] border border-[#2b5d39]/20 text-[#2b5d39] font-semibold px-4 py-3 rounded-xl"
          >
            <span>Category: {selectedCategory}</span>
            <svg className={`w-5 h-5 transition-transform ${mobileFilterOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {mobileFilterOpen && (
            <div className="mt-2 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setMobileFilterOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-3 text-sm transition-colors ${selectedCategory === cat
                    ? "bg-[#2b5d39] text-white font-semibold"
                    : "text-gray-700 hover:bg-[#f0fdf4]"
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex gap-8">
          {/* Left Sidebar - Desktop */}
          <aside className="hidden md:block w-64 flex-shrink-0">
            <div className="sticky top-28 bg-white border border-gray-200 rounded-2xl shadow-md overflow-hidden">
              <div className="bg-[#2b5d39] px-5 py-4">
                <h3 className="text-white font-bold text-lg">Categories</h3>
              </div>
              <div className="py-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`block w-full text-left px-5 py-3 text-sm font-medium transition-all ${selectedCategory === cat
                      ? "bg-[#e6f2ea] text-[#2b5d39] border-l-4 border-[#2b5d39] font-semibold"
                      : "text-gray-700 hover:bg-[#f0fdf4] hover:text-[#2b5d39] border-l-4 border-transparent"
                      }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {selectedCategory === "All Categories" ? "All Products" : selectedCategory}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""} found
                </p>
              </div>
            </div>

            {loading ? (
              <p className="text-center text-gray-600 py-10">Loading products...</p>
            ) : error ? (
              <p className="text-center text-red-600 py-10">{error}</p>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-gray-500 text-lg">No products available in this category.</p>
                <button
                  onClick={() => setSelectedCategory("All Categories")}
                  className="mt-4 text-[#2b5d39] font-semibold hover:underline"
                >
                  View all products
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <motion.div
                    key={product._id}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="bg-[#f9f9f9] rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden group relative"
                  >
                    <Link to="/seeds/details" state={{ productId: product._id }} className="block overflow-hidden">
                      <img
                        src={(Array.isArray(product.images) && product.images.length > 0 ? product.images[0] : product.image) || fallbackImage}
                        alt={product.name}
                        className="w-full h-52 object-contain bg-gray-50 cursor-pointer group-hover:scale-110 transition-transform duration-500 ease-in-out"
                      />
                    </Link>

                    {/* Wishlist Button Overlay */}
                    <button
                      onClick={(e) => handleToggleWishlist(e, product._id)}
                      className="absolute top-3 right-3 p-2.5 bg-white/80 backdrop-blur-sm rounded-full shadow-md text-[#31885e] hover:bg-white hover:scale-110 transition duration-300 z-10"
                    >
                      {isInWishlist(product._id) ? (
                        <FaHeart className="text-red-500 text-lg" />
                      ) : (
                        <FaRegHeart className="text-lg" />
                      )}
                    </button>

                    <div className="p-5">
                      <Link to="/seeds/details" state={{ productId: product._id }}>
                        <h2 className="text-xl font-bold text-[#31885e] mb-1 hover:underline cursor-pointer line-clamp-2 min-h-[3.5rem]">
                          {product.name}
                        </h2>
                      </Link>
                      {/* <p className="text-gray-600 mb-3">{product.description}</p> */}
                      <p className="text-sm font-bold text-gray-500 mb-3">
                        {Number(product.quantity || 0)} {product.unit || "pcs"}
                      </p>
                      <div className="flex items-center gap-3 mb-4">
                        <span className="bg-[#388e3c] text-white text-xs font-bold px-2 py-0.5 rounded flex items-center gap-1">
                          4.4 <FaStar size={10} />
                        </span>
                        <span className="text-gray-500 text-sm font-medium">(1,234 Ratings)</span>
                      </div>
                      <div className="mb-4 flex items-baseline gap-3">
                        <span className="text-lg font-semibold text-[#0d738d]">
                          ₹{Number(product.price).toLocaleString('en-IN')}
                        </span>
                        <span className="text-gray-500 line-through text-sm">
                          ₹{Math.round(Number(product.price) * 1.25).toLocaleString('en-IN')}
                        </span>
                        <span className="text-[#388e3c] font-medium text-sm">20% off</span>
                      </div>
                      <div className="flex justify-center items-center">
                        <Link
                          to="/seeds/details"
                          state={{ productId: product._id }}
                          className="bg-[#0d542b] text-white px-4 py-2 rounded hover:bg-[#0a3f21] transition inline-block text-center w-3/4"
                        >
                          Buy Now
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductList;
