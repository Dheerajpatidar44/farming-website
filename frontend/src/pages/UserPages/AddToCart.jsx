import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { addToCart, removeFromCart, deleteFromCart, clearCart } from '../../redux/addToCartSlice';
import { FaShoppingCart, FaTrash, FaMinus, FaPlus, FaArrowLeft } from 'react-icons/fa';
import { motion } from 'framer-motion';

const AddToCart = () => {
  const cartItems = useSelector((state) => state.cart?.cartItems || []);
  const totalAmount = useSelector((state) => state.cart?.totalAmount || 0);
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
        <FaShoppingCart size={48} className="text-gray-200 mb-4" />
        <h2 className="text-2xl font-bold text-gray-700 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-6">Looks like you haven't added anything to your cart yet.</p>
        <Link to="/seeds" className="bg-[#31885E] text-white px-6 py-3 rounded-md font-semibold hover:bg-[#256c48] transition">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <motion.div
                layout
                key={item._id}
                className="bg-white p-4 rounded-lg shadow-sm flex flex-col sm:flex-row items-center gap-4"
              >
                <img
                  src={item.image || "/images/sunny.jpg"}
                  alt={item.name}
                  className="w-24 h-24 object-contain bg-gray-50 rounded-md"
                  onError={(e) => { e.target.src = "/images/sunny.jpg"; }}
                />

                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
                  <p className="mb-1 text-sm text-gray-600">
                    Pack Size: {item.packSize || "-"} {item.unit || "pcs"} × {item.quantity} pcs
                  </p>
                  <div className="mb-4 flex items-baseline gap-3">
                    <span className="text-lg font-semibold text-[#0d738d]">
                      ₹{Number(item.price).toLocaleString('en-IN')}
                    </span>
                    <span className="text-gray-500 line-through text-sm">
                      ₹{Math.round(Number(item.price) * 1.25).toLocaleString('en-IN')}
                    </span>
                    <span className="text-[#388e3c] font-medium text-sm">20% off</span>
                  </div>

                </div>

                <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg p-1">
                  <button
                    onClick={() => dispatch(removeFromCart(item._id))}
                    className="p-1.5 rounded bg-white shadow-sm hover:shadow text-gray-600 transition"
                  >
                    <FaMinus size={10} />
                  </button>
                  <span className="w-6 text-center text-sm font-bold text-gray-900">{item.quantity}</span>
                  <button
                    onClick={() => dispatch(addToCart(item))}
                    className="p-1.5 rounded bg-white shadow-sm hover:shadow text-gray-600 transition"
                  >
                    <FaPlus size={10} />
                  </button>
                </div>

                <div className="text-right min-w-[80px]">
                  <p className="font-bold text-gray-900">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                </div>

                <button
                  onClick={() => dispatch(deleteFromCart(item._id))}
                  className="text-red-500 hover:text-red-700 p-2 transition"
                >
                  <FaTrash />
                </button>
              </motion.div>
            ))}

            <button
              onClick={() => dispatch(clearCart())}
              className="text-red-600 text-sm font-medium hover:underline mt-4 inline-block"
            >
              Clear Cart
            </button>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-sm sticky top-24 border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

              {/* Coupon Code Input */}
              <div className="flex gap-2 mb-6">
                <input
                  type="text"
                  placeholder="Enter Coupon Code"
                  className="flex-1 border border-gray-300 rounded-sm px-3 py-2 text-sm focus:outline-none focus:border-[#31885E] transition-colors"
                />
                <button className="bg-gray-800 text-white px-4 py-2 rounded-sm text-sm font-semibold hover:bg-black transition-colors tracking-wide">
                  APPLY
                </button>
              </div>

              <div className="space-y-3 text-gray-600 border-b border-gray-200 pb-4 mb-4 text-sm">
                <div className="flex justify-between items-center">
                  <span>Subtotal</span>
                  <span className="font-medium text-gray-900">₹{totalAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Discount</span>
                  <span className="text-green-600 font-medium">- ₹0</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Estimated Tax</span>
                  <span className="font-medium text-gray-900">₹0</span>
                </div>
                <div className="flex justify-between items-center border-t border-dashed border-gray-200 pt-3 mt-3">
                  <span>Shipping & Handling</span>
                  <span className="text-green-600 font-medium">Free</span>
                </div>
              </div>

              <div className="flex justify-between items-center text-lg font-bold text-gray-900 mb-6">
                <span>Total</span>
                <span className="text-xl text-[#31885E]">₹{totalAmount.toLocaleString('en-IN')}</span>
              </div>

              <div className="mb-6 flex items-center justify-center gap-1.5 text-xs text-green-700 bg-green-50 py-2 px-3 rounded border border-green-100 font-medium">
                Your total savings on this order is ₹0
              </div>

              <Link
                to="/checkout"
                className="block w-full text-center bg-[#fb641b] text-white py-3.5 rounded-sm font-semibold uppercase tracking-wide hover:shadow-md transition shadow-sm"
              >
                Proceed to Payment
              </Link>

              <div className="mt-4 flex flex-col items-center gap-3">
                <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                  Safe and Secure Payments
                </div>
                <Link to="/seeds" className="text-[#2874f0] hover:underline text-sm font-medium flex items-center gap-1">
                  <FaArrowLeft size={12} /> Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddToCart;
