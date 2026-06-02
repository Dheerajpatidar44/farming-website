import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { BASE_URL } from "../../constants/urls";
import { 
  FaArrowLeft, 
  FaBox, 
  FaTruck, 
  FaWarehouse, 
  FaCheckCircle, 
  FaShoppingBag,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaInfoCircle,
  FaCheck
} from "react-icons/fa";
import { motion } from "framer-motion";
import { toast, ToastContainer } from "react-toastify";

const TrackOrder = () => {
  const { orderId } = useParams();
  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrderDetails();
  }, [orderId]);

  const fetchOrderDetails = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${BASE_URL}/api/payment/order/${orderId}`, {
        headers: { Authorization: `Bearer ${user?.token}` },
        credentials: "include",
      });
      const data = await res.json();
      if (res.ok) {
        setOrder(data);
      } else {
        throw new Error(data.message || "Failed to fetch order details");
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { status: "Ordered", icon: <FaShoppingBag />, label: "Order Placed" },
    { status: "Processing", icon: <FaWarehouse />, label: "Processing" },
    { status: "Shipped", icon: <FaTruck />, label: "Shipped" },
    { status: "Out for Delivery", icon: <FaMapMarkerAlt />, label: "Out for Delivery" },
    { status: "Delivered", icon: <FaCheckCircle />, label: "Delivered" },
  ];

  const getStatusIndex = (status) => {
    return steps.findIndex(step => step.status.toLowerCase() === status?.toLowerCase());
  };

  const currentStepIndex = getStatusIndex(order?.trackingStatus || "Ordered");

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8fff8]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#31885E]"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8fff8] p-4 text-center">
        <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-gray-100 max-w-sm">
           <p className="text-red-500 font-bold mb-4">Order not found!</p>
           <button onClick={() => navigate('/my-orders')} className="px-6 py-2 bg-[#31885E] text-white rounded-full">Back to Orders</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8faf9] py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <ToastContainer position="top-right" autoClose={3000} />
      
      <div className="max-w-4xl mx-auto space-y-4">
        <div className="flex items-center justify-between">
            <button 
              onClick={() => navigate('/my-orders')}
              className="flex items-center gap-2 text-gray-500 hover:text-gray-900 font-bold transition-colors group text-sm"
            >
              <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" /> Back to My Orders
            </button>
            <h1 className="text-2xl font-black text-gray-900 hidden sm:block">Track Order</h1>
        </div>

        {/* Order Info Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[2rem] shadow-xl border border-gray-100 overflow-hidden"
        >
          <div className="p-4 sm:p-8 border-b border-gray-50 flex flex-col sm:flex-row justify-between gap-4 bg-gray-50/50">
             <div>
                <p className="text-[9px] uppercase font-black tracking-widest text-[#31885E] mb-1">Order Tracking ID</p>
                <h2 className="text-xl font-black text-gray-900 uppercase">#{order.orderId}</h2>
             </div>
             <div className="text-left sm:text-right">
                <p className="text-[9px] uppercase font-black tracking-widest text-gray-400 mb-1">Total Amount</p>
                <p className="text-xl font-black text-gray-900">₹{order.amount.toLocaleString()}</p>
             </div>
          </div>

          <div className="p-4 sm:p-8">
            {/* Stepper */}
            <div className="relative mb-8 px-4">
              {/* Connector Lines */}
              <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 rounded-full hidden sm:block"></div>
              <div 
                className="absolute top-1/2 left-0 h-1 bg-[#31885E] -translate-y-1/2 rounded-full transition-all duration-1000 hidden sm:block"
                style={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
              ></div>

              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 sm:gap-2 relative z-10">
                {steps.map((step, index) => {
                  const isCompleted = index < currentStepIndex;
                  const isActive = index === currentStepIndex;
                  
                  return (
                    <div key={index} className="flex sm:flex-col items-center gap-3 sm:gap-3 flex-1 text-center w-full">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 border-4 ${
                        isCompleted ? 'bg-[#31885E] border-green-200 text-white' : 
                        isActive ? 'bg-white border-[#31885E] text-[#31885E] scale-110 shadow-xl shadow-green-900/10' : 
                        'bg-white border-gray-100 text-gray-300'
                      }`}>
                        {isCompleted ? <FaCheck size={14} /> : step.icon}
                      </div>
                      <div className="text-left sm:text-center">
                        <p className={`text-[9px] sm:text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full inline-block mb-1 ${
                           isActive ? 'bg-[#31885E] text-white' : 'text-gray-400'
                        }`}>
                           {step.status}
                        </p>
                        <h4 className={`text-[11px] sm:text-xs font-bold block ${isActive ? 'text-gray-900' : 'text-gray-500'}`}>
                          {step.label}
                        </h4>
                      </div>
                      
                      {/* Mobile Connectors */}
                      {index < steps.length - 1 && (
                        <div className="sm:hidden absolute left-5 ml-0.5 mt-10 w-0.5 h-6 bg-gray-100"></div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Layout Container */}
            <div className="max-w-3xl mx-auto space-y-6">
              
              {/* Delivery Info */}
              <div className="relative">
                 <div className="flex items-center gap-3 mb-3">
                    <div className="h-6 w-1.5 bg-[#31885E] rounded-full"></div>
                    <h3 className="text-lg font-extrabold text-gray-900 uppercase tracking-tight">Delivery Details</h3>
                 </div>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50/80 backdrop-blur-sm rounded-[2rem] p-5 sm:p-6 border border-gray-100 shadow-inner">
                    <div className="space-y-4">
                       <div className="flex items-start gap-3">
                          <div className="p-2.5 bg-white rounded-xl text-[#31885E] shadow-sm">
                             <FaMapMarkerAlt size={16} />
                          </div>
                          <div>
                             <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Shipping Address</p>
                             <p className="text-sm font-extrabold text-gray-900 mb-0.5">{order.customerDetails.name}</p>
                             <p className="text-[13px] text-gray-600 font-medium leading-relaxed">
                                {order.customerDetails.addressLine1}, {order.customerDetails.addressLine2 && `${order.customerDetails.addressLine2}, `}
                                {order.customerDetails.city}, {order.customerDetails.state} - {order.customerDetails.pincode}
                             </p>
                          </div>
                       </div>
                    </div>

                    <div className="space-y-4">
                       <div className="flex items-start gap-3">
                          <div className="p-2.5 bg-white rounded-xl text-[#31885E] shadow-sm">
                             <FaCalendarAlt size={16} />
                          </div>
                          <div>
                             <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Estimated Delivery</p>
                             <p className="text-sm font-extrabold text-gray-900">
                                {new Date(new Date(order.createdAt).getTime() + 5*24*60*60*1000).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' })}
                             </p>
                             <p className="text-[11px] text-gray-500 font-medium mt-0.5">Your package is on its way!</p>
                          </div>
                       </div>
                    </div>

                    <div className="md:col-span-2 pt-4 border-t border-gray-200/60 mt-1">
                       <div className="flex items-center gap-3 bg-white/60 p-4 rounded-xl border border-white shadow-sm group hover:shadow-md transition-shadow">
                          <div className="p-1.5 bg-green-50 rounded-lg text-[#31885E]">
                             <FaInfoCircle size={14} />
                          </div>
                          <p className="text-[11px] sm:text-xs text-gray-700 font-bold leading-snug">
                             Need help with this order? Our support team is available 24/7 to assist you.
                          </p>
                       </div>
                    </div>
                 </div>
              </div>
            </div>


          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TrackOrder;
