import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaHeart, FaTrash, FaShoppingCart, FaArrowLeft } from "react-icons/fa";
import { fetchWishlist, toggleWishlist } from "../../redux/wishlistSlice";
import { addToCart } from "../../redux/addToCartSlice";
import { toast, ToastContainer } from "react-toastify";

const WishlistPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, loading } = useSelector((state) => state.wishlist);
  const user = useSelector((state) => state.auth.user);

  useEffect(() => {
    if (user) {
      dispatch(fetchWishlist());
    } else {
      navigate("/login");
    }
  }, [dispatch, user, navigate]);

  const handleRemove = (productId) => {
    dispatch(toggleWishlist(productId)).then((res) => {
      if (res.meta.requestStatus === 'fulfilled') {
        toast.success("Removed from wishlist");
        dispatch(fetchWishlist());
      }
    });
  };

  const handleAddToCart = (product) => {
    dispatch(addToCart({
      _id: product._id,
      name: product.name,
      price: product.price,
      image: (Array.isArray(product.images) && product.images.length > 0) ? product.images[0] : product.image
    }));
    // Remove from wishlist after adding to cart
    dispatch(toggleWishlist(product._id));
    toast.success(`${product.name} added to cart & removed from wishlist!`);
  };

  if (items.length === 0 && !loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
        <FaHeart size={48} className="text-gray-200 mb-4" />
        <h2 className="text-2xl font-bold text-gray-700 mb-2">Your wishlist is empty</h2>
        <p className="text-gray-500 mb-6">Save items you like to see them here.</p>
        <Link to="/seeds" className="bg-[#31885E] text-white px-6 py-3 rounded-md font-semibold hover:bg-[#256c48] transition">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <ToastContainer position="top-right" autoClose={2000} />
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 border-b border-gray-200 pb-4">My Wishlist ({items.length})</h1>

        {loading && items.length === 0 ? (
          <div className="py-20 text-center">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#31885E] mx-auto"></div>
          </div>
        ) : (
          <div className="space-y-4">
            <AnimatePresence>
              {items.map((product) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  key={product._id}
                  className="bg-white p-4 rounded-lg shadow-sm flex flex-col sm:flex-row items-center gap-6"
                >
                  <Link to="/seeds/details" state={{ productId: product._id }} className="shrink-0">
                    <img
                      src={(Array.isArray(product.images) && product.images.length > 0 ? product.images[0] : product.image) || "/images/sunny.jpg"}
                      alt={product.name}
                      className="w-24 h-24 object-contain bg-gray-50 rounded-md"
                    />
                  </Link>

                  <div className="flex-1 text-center sm:text-left">
                    <Link to="/seeds/details" state={{ productId: product._id }}>
                      <h3 className="text-lg font-bold text-gray-800 hover:text-[#31885E] transition">{product.name}</h3>
                    </Link>
                    <p className="text-gray-500 text-sm line-clamp-1 mb-1">{product.description}</p>
                    <p className="text-[#31885E] font-bold text-lg">₹{Number(product.price).toLocaleString('en-IN')}</p>
                  </div>

                  <div className="flex items-center gap-4 w-full sm:w-auto mt-4 sm:mt-0">
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-[#ff9f00] text-white px-6 py-2.5 rounded shadow-sm font-bold hover:shadow-md transition"
                    >
                      <FaShoppingCart size={14} /> Add to Cart
                    </button>

                    <button
                      onClick={() => handleRemove(product._id)}
                      className="p-3 text-red-500 hover:bg-red-50 rounded-full transition"
                      title="Remove"
                    >
                      <FaTrash size={18} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            <div className="mt-8">
              <Link to="/seeds" className="text-[#2874f0] font-medium hover:underline flex items-center gap-2">
                <FaArrowLeft size={12} /> Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
