import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { BASE_URL } from "../../constants/urls";
import { FaShoppingCart, FaBolt, FaTag, FaStar, FaHeart, FaRegHeart } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../redux/addToCartSlice';
import { toggleWishlist } from "../../redux/wishlistSlice";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const fallbackImage = "/images/sunny.jpg";

const tokenize = (value = "") =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2);

const ProductDetails = () => {
  const { id: routeId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const stateProductId = location.state?.productId;
  const storedProductId = sessionStorage.getItem("selectedProductId");
  const productId = stateProductId || routeId || storedProductId;
  const [product, setProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedImage, setSelectedImage] = useState("");
  
  const wishlistItems = useSelector((state) => state.wishlist?.items || []);
  const user = useSelector((state) => state.auth.user);

  const isInWishlist = (id) => {
    if (!id) return false;
    return wishlistItems.some((item) => {
      const wishId = (item._id || item).toString();
      return wishId === id.toString();
    });
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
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
    if (stateProductId) {
      sessionStorage.setItem("selectedProductId", stateProductId);
    }
  }, [stateProductId]);

  useEffect(() => {
    if (!productId) {
      setError("Invalid product link. Please open from product list.");
      setLoading(false);
      return;
    }

    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${BASE_URL}/api/products/${productId}`);
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch product details");
        }

        setProduct(data);
        const imagesArr = Array.isArray(data.images) && data.images.length > 0 ? data.images : [data.image].filter(Boolean);
        setSelectedImage(imagesArr?.[0] || fallbackImage);

        const listRes = await fetch(`${BASE_URL}/api/products`);
        const listData = await listRes.json();
        if (listRes.ok && Array.isArray(listData)) {
          const currentNameTokens = new Set(tokenize(data.name));
          const currentPrice = Number(data.price) || 0;

          const ranked = listData
            .filter((item) => item?._id !== data?._id)
            .map((item) => {
              const itemTokens = tokenize(item.name);
              const commonTokenCount = itemTokens.filter((token) =>
                currentNameTokens.has(token)
              ).length;

              const priceGap = Math.abs((Number(item.price) || 0) - currentPrice);

              return {
                ...item,
                _score: commonTokenCount * 10 - priceGap / 100,
              };
            })
            .sort((a, b) => b._score - a._score)
            .slice(0, 4);

          setSimilarProducts(ranked);
        } else {
          setSimilarProducts([]);
        }

        setError("");
      } catch (err) {
        setError(err.message || "Unable to load product details.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8fff8]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#31885E]"></div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#f8fff8] p-4">
        <p className="text-red-600 font-semibold text-lg mb-4">{error || "Product not found"}</p>
        <button
          onClick={() => navigate("/seeds")}
          className="px-6 py-2 bg-[#31885E] text-white rounded-md hover:bg-[#256c48] transition"
        >
          Back to Products
        </button>
      </div>
    );
  }

  // Calculate discounted price for display (Mock calculation to show 'off' percentage)
  const originalPrice = Math.round(Number(product.price) * 1.25); 

  const handleAddToCart = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    const mainImage = (Array.isArray(product.images) && product.images.length > 0 ? product.images[0] : product.image) || fallbackImage;
    dispatch(addToCart({ ...product, image: mainImage }));
  };

  const handleBuyNow = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    navigate("/checkout", {
      state: {
        buyNowItem: {
          _id: product._id,
          name: product.name,
          image: (Array.isArray(product.images) && product.images.length > 0 ? product.images[0] : product.image) || "",
          price: Number(product.price),
          quantity: 1,
        },
      },
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-2 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto bg-white rounded-sm shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
          
          {/* Left Column: Image & Actions */}
          <div className="md:col-span-5 p-4 flex flex-col items-center border-r border-gray-100">
            <div className="w-full relative flex flex-col justify-center items-center p-4">
               <div className="h-[300px] w-full flex justify-center items-center mb-4">
                  <motion.img
                    key={selectedImage}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    src={selectedImage}
                    alt={product.name}
                    className="w-auto h-full object-contain max-h-[300px] rounded-md shadow-sm"
                   />
                </div>
                
                {/* Wishlist Button Overlay */}
                <button
                  onClick={handleToggleWishlist}
                  className="absolute top-6 right-6 p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg text-[#31885e] hover:bg-white hover:scale-110 transition duration-300 z-10 border border-gray-100"
                >
                  {isInWishlist(productId) ? (
                    <FaHeart className="text-red-500 text-xl" />
                  ) : (
                    <FaRegHeart className="text-xl" />
                  )}
                </button>

                {/* Thumbnail Gallery */}
               {Array.isArray(product.images) && product.images.length > 1 && (
                 <div className="flex gap-2 mt-4 overflow-x-auto pb-2 w-full justify-center no-scrollbar">
                   {product.images.map((img, idx) => (
                     <button
                       key={idx}
                       onClick={() => setSelectedImage(img)}
                       className={`h-16 w-16 flex-shrink-0 rounded-md border-2 transition-all p-1 ${
                         selectedImage === img ? "border-[#31885E] ring-2 ring-green-100" : "border-gray-200 hover:border-gray-300"
                       }`}
                     >
                       <img src={img} alt="" className="h-full w-full object-contain" />
                     </button>
                   ))}
                 </div>
               )}
            </div>
            
            <div className="flex gap-3 mt-4 w-full px-2">
               <button 
                 className="flex-1 flex items-center justify-center gap-2 border-2 border-[#31885E] text-[#31885E] py-3.5 rounded-sm font-semibold uppercase tracking-wide hover:bg-[#31885E] hover:text-white hover:shadow-md transition-all duration-200 text-sm sm:text-base"
                 onClick={handleAddToCart}
               >
                 <FaShoppingCart /> Add to Cart
               </button>
               <button 
                 className="flex-1 flex items-center justify-center gap-2 bg-[#0d542b] text-white py-3.5 rounded-sm font-semibold uppercase tracking-wide hover:bg-[#0a3f21] hover:shadow-md transition-all duration-200 text-sm sm:text-base"
                 onClick={handleBuyNow}
               >
                 <FaBolt /> Buy Now
               </button>
            </div>
          </div>

          {/* Right Column: Details */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col">
            <nav className="text-xs text-gray-500 mb-4 flex items-center gap-1">
               <span className="cursor-pointer hover:text-[#2874f0]" onClick={() => navigate('/')}>Home</span> 
               {' > '} 
               <span className="cursor-pointer hover:text-[#2874f0]" onClick={() => navigate('/seeds')}>Seeds</span>
               {' > '}
               <span className="text-gray-400 truncate max-w-[150px]">{product.name}</span>
            </nav>

            <h1 className="text-xl sm:text-2xl font-normal text-gray-900 mb-2">
              {product.name}
            </h1>

            <div className="flex items-center gap-3 mb-4">
              <span className="bg-[#388e3c] text-white text-xs font-bold px-2 py-0.5 rounded flex items-center gap-1">
                4.4 <FaStar size={10} />
              </span>
              <span className="text-gray-500 text-sm font-medium">1,234 Ratings & 156 Reviews</span>
            </div>

            <div className="mb-4 flex items-baseline gap-3">
               <span className="text-3xl font-medium text-gray-900">₹{Number(product.price).toLocaleString('en-IN')}</span>
               <span className="text-gray-500 line-through text-base mt-1">₹{originalPrice.toLocaleString('en-IN')}</span>
               <span className="text-[#388e3c] font-medium text-base mt-1">20% off</span>
            </div>
            <p className="mb-4 text-sm text-gray-600">
              Pack Size: {Number(product.quantity || 0)} {product.unit || "pcs"}
            </p>

            {/* Offers Section */}
            <div className="space-y-2 mb-6">
               <h3 className="font-semibold text-gray-900 text-sm">Available offers</h3>
               <div className="flex items-start gap-2 text-sm text-gray-800">
                  <FaTag className="text-[#388e3c] mt-1 shrink-0" />
                  <span><strong>Bank Offer</strong> 5% Unlimited Cashback on Hygenix Axis Bank Credit Card</span>
               </div>
               <div className="flex items-start gap-2 text-sm text-gray-800">
                  <FaTag className="text-[#388e3c] mt-1 shrink-0" />
                  <span><strong>Bank Offer</strong> 10% Off on Bank of Baroda Mastercard debit card first time transaction, Terms and Condition apply</span>
               </div>
               <div className="flex items-start gap-2 text-sm text-gray-800">
                  <FaTag className="text-[#388e3c] mt-1 shrink-0" />
                  <span><strong>Special Price</strong> Get extra 5% off (price inclusive of cashback/coupon)</span>
               </div>
            </div>

            {/* Description */}
            <div className="mt-2">
               <div className="flex gap-10 border-b border-gray-200 pb-2 mb-4">
                  <span className="font-semibold text-gray-900 border-b-2 border-[#2874f0] pb-2 -mb-2.5">Description</span>
               </div>
               <p className="text-gray-700 leading-relaxed whitespace-pre-line text-sm text-justify">
                 {product.description}
               </p>
            </div>
          </div>
        </div>
      </div>

      {similarProducts.length > 0 && (
        <div className="max-w-7xl mx-auto mt-8">
          <div className="bg-white rounded-sm shadow-sm p-6">
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-5">
              Similar Products
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {similarProducts.map((item) => (
                <motion.article
                  key={item._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35 }}
                  className="border border-gray-200 rounded-lg overflow-hidden bg-white"
                >
                  <button
                    onClick={() =>
                      navigate("/seeds/details", { state: { productId: item._id } })
                    }
                    className="w-full text-left"
                  >
                    <img
                      src={(Array.isArray(item.images) && item.images.length > 0 ? item.images[0] : item.image) || fallbackImage}
                      alt={item.name}
                      className="w-full h-40 object-contain bg-gray-50"
                    />
                  </button>
                  <div className="p-3">
                    <h3 className="font-semibold text-gray-900 line-clamp-2 min-h-[3rem]">
                      {item.name}
                    </h3>
                    <p className="text-[#0d542b] font-bold mt-2">
                      Rs. {Number(item.price || 0).toLocaleString("en-IN")}
                    </p>
                    <button
                      onClick={() =>
                        navigate("/seeds/details", { state: { productId: item._id } })
                      }
                      className="mt-3 w-full bg-[#0d542b] text-white py-2 rounded hover:bg-[#0a3f21] transition text-sm font-medium"
                    >
                      View Details
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
