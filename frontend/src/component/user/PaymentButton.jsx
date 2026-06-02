import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { BASE_URL } from "../../constants/urls";
import { clearCart } from "../../redux/addToCartSlice";

const PaymentButton = ({
  amount,
  items = null,
  clearCartOnSuccess = true,
  customerDetails = null,
}) => {
  const user = useSelector((state) => state.auth.user);
  const cartItems = useSelector((state) => state.cart?.cartItems || []);
  const orderItems = Array.isArray(items) && items.length > 0 ? items : cartItems;
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [processing, setProcessing] = useState(false);

  const loadScript = (src) =>
    new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const handlePayment = async () => {
    if (processing) return;

    try {
      if (!amount || Number(amount) <= 0) {
        toast.error("Invalid payment amount.");
        return;
      }

      if (
        !customerDetails?.name ||
        !customerDetails?.mobile ||
        !customerDetails?.addressLine1 ||
        !customerDetails?.city ||
        !customerDetails?.state ||
        !customerDetails?.pincode
      ) {
        toast.error("Please fill delivery details before payment.");
        return;
      }

      setProcessing(true);

      const sdkLoaded = await loadScript("https://checkout.razorpay.com/v1/checkout.js");
      if (!sdkLoaded) {
        toast.error("Razorpay SDK failed to load. Are you online?");
        return;
      }

      const keyResponse = await fetch(`${BASE_URL}/api/payment/key`);
      const keyData = await keyResponse.json();
      if (!keyResponse.ok || !keyData?.key) {
        toast.error(keyData.message || "Unable to fetch payment key.");
        return;
      }

      const orderResponse = await fetch(`${BASE_URL}/api/payment/create-order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          amount: Number(amount),
          userId: user?._id || "",
          items: orderItems,
          customerDetails,
        }),
      });

      const orderData = await orderResponse.json();
      if (!orderResponse.ok || !orderData?.order?.id) {
        toast.error(orderData.message || "Server error while creating order.");
        return;
      }

      const options = {
        key: keyData.key,
        amount: orderData.order.amount,
        currency: "INR",
        name: "Hygenix Crop Care",
        description: "Purchase of Seeds/Products",
        image: "/images/hygenix-logo.png",
        order_id: orderData.order.id,
        handler: async (response) => {
          const verifyResponse = await fetch(`${BASE_URL}/api/payment/verify`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(response),
            credentials: "include"
          });

          const verifyData = await verifyResponse.json();
          if (!verifyResponse.ok || !verifyData.success) {
            toast.error(verifyData.message || "Payment verification failed.");
            return;
          }

          if (clearCartOnSuccess) {
            dispatch(clearCart());
          }
          toast.success("Payment successful!");
          navigate("/seeds");
        },
        prefill: {
          name: customerDetails?.name || user?.name || "",
          email: customerDetails?.email || user?.email || "",
          contact: customerDetails?.mobile || user?.mobile || "",
        },
        notes: {
          address: "Hygenix Corporate Office",
        },
        theme: {
          color: "#31885E",
        },
        modal: {
          ondismiss: () => {
            toast.info("Payment cancelled.");
          },
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.on("payment.failed", (response) => {
        const reason = response?.error?.description || "Payment failed. Please try again.";
        toast.error(reason);
      });
      razorpay.open();
    } catch (error) {
      console.error("Payment Error:", error);
      toast.error("Something went wrong during payment.");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <button
      onClick={handlePayment}
      disabled={processing}
      className="w-full bg-[#31885E] text-white font-bold py-3 rounded-md hover:bg-[#256c48] transition duration-300 shadow-md disabled:cursor-not-allowed disabled:opacity-70"
    >
      {processing ? "Processing..." : `Pay Now (\u20B9${amount})`}
    </button>
  );
};

export default PaymentButton;
