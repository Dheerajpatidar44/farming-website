import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../../constants/urls";
import { 
  FaShoppingBag, 
  FaHistory, 
  FaBoxOpen,
  FaCheckCircle,
  FaClock,
  FaTimesCircle,
  FaArrowLeft,
  FaChevronRight,
  FaMapMarkerAlt
} from "react-icons/fa";
import { motion } from "framer-motion";
import { toast, ToastContainer } from "react-toastify";

const MyOrders = () => {
  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${BASE_URL}/api/payment/my-orders`, {
        headers: { Authorization: `Bearer ${user?.token}` },
        credentials: "include",
      });
      const data = await res.json();
      if (res.ok) {
        setOrders(data);
      } else {
        throw new Error(data.message || "Failed to fetch orders");
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Pending': return 'bg-yellow-50 text-yellow-600 border-yellow-100';
      case 'Processing': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'Shipped': return 'bg-indigo-50 text-indigo-600 border-indigo-100';
      case 'Out for Delivery': return 'bg-cyan-50 text-cyan-600 border-cyan-100';
      case 'Delivered': return 'bg-green-50 text-green-600 border-green-100';
      case 'Cancelled': return 'bg-red-50 text-red-600 border-red-100';
      default: return 'bg-gray-50 text-gray-500 border-gray-100';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Pending': return <FaClock />;
      case 'Processing': return <FaHistory size={10} />;
      case 'Shipped': return <FaBoxOpen size={10} />;
      case 'Out for Delivery': return <FaMapMarkerAlt size={10} />;
      case 'Delivered': return <FaCheckCircle />;
      case 'Cancelled': return <FaTimesCircle />;
      default: return <FaClock />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f8faf9] py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <ToastContainer position="top-right" autoClose={3000} />
      
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
            <button 
              onClick={() => navigate('/profile')}
              className="flex items-center gap-2 text-gray-500 hover:text-gray-900 font-bold transition-colors group"
            >
              <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" /> Back to Profile
            </button>
            <h1 className="text-3xl font-black text-gray-900">My Orders</h1>
        </div>

        {loading ? (
          <div className="py-20 text-center">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#31885E] mx-auto"></div>
            <p className="mt-4 text-gray-500 font-semibold text-sm">Loading your orders...</p>
          </div>
        ) : orders.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-16 text-center bg-white rounded-2xl shadow-lg border border-gray-100"
          >
            <FaBoxOpen className="mx-auto text-6xl text-gray-100 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-1">No orders yet</h3>
            <p className="text-sm text-gray-500 mb-6 max-w-xs mx-auto">Looks like you haven't placed any orders with us yet.</p>
            <button 
              onClick={() => navigate('/seeds')} 
              className="px-6 py-2.5 bg-[#31885E] text-white font-bold rounded-xl hover:bg-[#26704c] transition shadow-md"
            >
              Start Shopping
            </button>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, idx) => (
              <motion.div
                key={order._id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-5 hover:shadow-md transition-all duration-300 group relative"
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative z-10">
                  <div className="flex gap-4 items-center flex-1">
                    <div className="h-20 w-20 bg-gray-50 rounded-xl flex-shrink-0 flex items-center justify-center p-2 border border-gray-100 group-hover:scale-105 transition-transform duration-300 shadow-sm">
                      {order.items?.[0]?.image ? (
                        <img src={order.items[0].image} alt="Product" className="max-h-full max-w-full rounded-md object-contain" />
                      ) : (
                        <FaShoppingBag className="text-gray-200 text-2xl" />
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-[10px] bg-blue-50 text-blue-600 font-bold px-2 py-0.5 rounded border border-blue-100">
                           #{order.orderId.slice(-8).toUpperCase()}
                        </span>
                        {/* Corrected to show trackingStatus */}
                        <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${getStatusStyle(order.trackingStatus || "Pending")}`}>
                          {getStatusIcon(order.trackingStatus || "Pending")} {order.trackingStatus || "Pending"}
                        </span>
                      </div>

                      
                      <h4 className="text-base font-bold text-gray-900 mb-0.5 truncate pr-4">
                        {order.items?.[0]?.name} {order.items?.length > 1 ? `& ${order.items.length - 1} more items` : ""}
                      </h4>
                      
                      <div className="flex items-center gap-3 text-xs text-gray-500 font-semibold">
                        <span className="flex items-center gap-1.5 uppercase tracking-wide">
                          <FaHistory size={10} className="text-gray-300" /> {new Date(order.createdAt).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}
                        </span>
                        <span>•</span>
                        <span className="text-gray-400 font-medium">{order.items?.length || 0} items</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-row md:flex-col items-center md:items-end justify-between w-full md:w-auto gap-4 md:gap-3 md:pl-6 md:border-l border-gray-100">
                    <div className="md:text-right">
                       <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none mb-1">Grand Total</p>
                       <p className="text-lg font-bold text-[#31885E]">₹{order.amount.toLocaleString()}</p>
                    </div>
                    
                    <button
                      onClick={() => navigate(`/track-order/${order.orderId}`)}
                      className="flex items-center gap-2 px-5 py-2 bg-gray-900 text-white font-bold rounded-lg hover:bg-black transition-all duration-300 shadow-sm text-xs group/btn"
                    >
                      Track Order <FaChevronRight size={10} className="group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default MyOrders;
