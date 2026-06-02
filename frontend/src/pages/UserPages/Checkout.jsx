import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, Navigate, useLocation } from "react-router-dom";
import PaymentButton from "../../component/user/PaymentButton";
import { FaArrowLeft } from "react-icons/fa";

const Checkout = () => {
  const location = useLocation();
  const { cartItems, totalAmount } = useSelector((state) => state.cart);
  const user = useSelector((state) => state.auth.user);
  const buyNowItem = location.state?.buyNowItem || null;

  const isBuyNowFlow = Boolean(buyNowItem);
  const checkoutItems = isBuyNowFlow ? [buyNowItem] : cartItems;
  const checkoutTotal = isBuyNowFlow
    ? Number(buyNowItem?.price || 0) * Number(buyNowItem?.quantity || 1)
    : totalAmount;

  const [customerDetails, setCustomerDetails] = useState({
    name: "",
    email: "",
    mobile: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    pincode: "",
    notes: "",
  });

  useEffect(() => {
    if (!user) return;
    setCustomerDetails((prev) => ({
      ...prev,
      name: user?.name || "",
      email: user?.email || "",
      mobile: user?.mobile || "",
    }));
  }, [user]);

  const updateField = (key, value) => {
    setCustomerDetails((prev) => ({ ...prev, [key]: value }));
  };

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (checkoutItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-700 mb-2">Your cart is empty</h2>
        <Link to="/seeds" className="text-[#31885E] hover:underline flex items-center gap-2">
          <FaArrowLeft /> Go back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f4f8f5] py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">Order Summary</h2>
            <div className="space-y-4 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
              {checkoutItems.map((item) => (
                <div key={item._id} className="flex gap-4 items-center border-b border-gray-50 pb-4 last:border-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-md border"
                  />
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-500">Qty: {item.quantity} x Rs. {item.price}</p>
                  </div>
                  <div className="font-semibold text-gray-900">
                    Rs. {Number(item.price) * Number(item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-200 flex justify-between items-center text-lg font-bold text-gray-900">
              <span>Total Payable</span>
              <span>Rs. {checkoutTotal.toLocaleString("en-IN")}</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">Delivery Details</h2>

            <div className="grid grid-cols-1 gap-3 mb-6 text-gray-700">
              <input
                type="text"
                placeholder="Full Name"
                value={customerDetails.name}
                onChange={(e) => updateField("name", e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#31885E]"
              />
              <input
                type="email"
                placeholder="Email"
                value={customerDetails.email}
                onChange={(e) => updateField("email", e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#31885E]"
              />
              <input
                type="text"
                placeholder="Mobile Number"
                value={customerDetails.mobile}
                onChange={(e) => updateField("mobile", e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#31885E]"
              />
              <input
                type="text"
                placeholder="Address Line 1"
                value={customerDetails.addressLine1}
                onChange={(e) => updateField("addressLine1", e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#31885E]"
              />
              <input
                type="text"
                placeholder="Address Line 2 (Optional)"
                value={customerDetails.addressLine2}
                onChange={(e) => updateField("addressLine2", e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#31885E]"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="City"
                  value={customerDetails.city}
                  onChange={(e) => updateField("city", e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#31885E]"
                />
                <input
                  type="text"
                  placeholder="State"
                  value={customerDetails.state}
                  onChange={(e) => updateField("state", e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#31885E]"
                />
              </div>
              <input
                type="text"
                placeholder="Pincode"
                value={customerDetails.pincode}
                onChange={(e) => updateField("pincode", e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#31885E]"
              />
              <textarea
                placeholder="Order Notes (Optional)"
                value={customerDetails.notes}
                onChange={(e) => updateField("notes", e.target.value)}
                rows={3}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#31885E]"
              />
            </div>

            <PaymentButton
              amount={checkoutTotal}
              items={checkoutItems}
              clearCartOnSuccess={!isBuyNowFlow}
              customerDetails={customerDetails}
            />
            <p className="text-xs text-center text-gray-400 mt-3">
              Secure payment via Razorpay
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
