import crypto from "crypto";
import razorpay from "../utils/razorpay.js";
import Order from "../models/Order.js";
import { sendNotification } from "../config/sendNotification.js";

export const getRazorpayKey = async (req, res) => {
  if (!process.env.RAZORPAY_KEY_ID) {
    return res.status(500).json({ success: false, message: "Razorpay key is not configured" });
  }

  return res.json({ success: true, key: process.env.RAZORPAY_KEY_ID });
};

// CREATE ORDER
export const createOrder = async (req, res) => {
  try {
    const { amount, userId, items = [], customerDetails = {} } = req.body;

    if (!amount || Number(amount) <= 0) {
      return res.status(400).json({ success: false, message: "Valid amount is required" });
    }

    const options = {
      amount: Math.round(Number(amount) * 100),
      currency: "INR",
      receipt: "order_" + Date.now(),
    };

    const order = await razorpay.orders.create(options);

    // DB save
    const savedOrder = await Order.create({
      userId,
      amount: Number(amount),
      orderId: order.id,
      items: Array.isArray(items)
        ? items.map((item) => ({
          productId: item?._id || item?.productId || "",
          name: item?.name || "",
          image: (Array.isArray(item?.images) ? item.images[0] : item?.image) || "",
          price: Number(item?.price || 0),
          quantity: Number(item?.quantity || 1),
        }))
        : [],
      customerDetails: {
        name: customerDetails?.name || "",
        email: customerDetails?.email || "",
        mobile: customerDetails?.mobile || "",
        addressLine1: customerDetails?.addressLine1 || "",
        addressLine2: customerDetails?.addressLine2 || "",
        city: customerDetails?.city || "",
        state: customerDetails?.state || "",
        pincode: customerDetails?.pincode || "",
        notes: customerDetails?.notes || "",
      },
    });

    try {
      const itemSummary =
        Array.isArray(savedOrder.items) && savedOrder.items.length > 0
          ? savedOrder.items
            .slice(0, 2)
            .map((item) => `${item.name} x${item.quantity}`)
            .join(", ")
          : "Products";

      const customerName = savedOrder.customerDetails?.name || "Customer";
      const customerMobile = savedOrder.customerDetails?.mobile || "N/A";

      await sendNotification({
        title: "New Order (Payment Pending)",
        message: `${customerName} initiated an order (${itemSummary}). Amount: Rs. ${Number(
          savedOrder.amount || 0
        ).toLocaleString("en-IN")} | Mobile: ${customerMobile}`,
        type: "order",
        targetRole: "admin",
        meta: {
          orderId: savedOrder.orderId,
          amount: savedOrder.amount,
          status: "pending",
        },
      });
    } catch (notifyError) {
      console.error("Pending order notification failed:", notifyError.message);
    }

    res.json({
      success: true,
      order,
      orderDbId: savedOrder._id,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// VERIFY PAYMENT
export const verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ success: false, message: "Payment verification fields are missing" });
    }

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature === razorpay_signature) {
      const existingOrder = await Order.findOne({ orderId: razorpay_order_id });
      const wasAlreadySuccessful = existingOrder?.status === "success";

      await Order.findOneAndUpdate(
        { orderId: razorpay_order_id },
        {
          paymentId: razorpay_payment_id,
          status: "success",
        }
      );

      if (!wasAlreadySuccessful && existingOrder) {
        const itemSummary =
          Array.isArray(existingOrder.items) && existingOrder.items.length > 0
            ? existingOrder.items
              .slice(0, 2)
              .map((item) => `${item.name} x${item.quantity}`)
              .join(", ")
            : "Products";

        const customerName = existingOrder.customerDetails?.name || "Customer";
        const customerMobile = existingOrder.customerDetails?.mobile || "N/A";

        await sendNotification({
          title: "New Order Received",
          message: `${customerName} placed an order (${itemSummary}). Amount: Rs. ${Number(
            existingOrder.amount || 0
          ).toLocaleString("en-IN")} | Mobile: ${customerMobile}`,
          type: "order",
          targetRole: "admin",
          meta: {
            orderId: existingOrder.orderId,
            paymentId: razorpay_payment_id,
            amount: existingOrder.amount,
          },
        });
      }

      res.json({ success: true, message: "Payment verified successfully" });
    } else {
      await Order.findOneAndUpdate(
        { orderId: razorpay_order_id },
        { status: "failed" }
      );
      res.status(400).json({ success: false, message: "Invalid payment signature" });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message || "Payment verification failed" });
  }
};


// FETCH MY ORDERS
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user?._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message || "Failed to fetch orders" });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({}).sort({ createdAt: -1 });
    return res.json(orders);
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message || "Failed to fetch orders" });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findOne({ orderId: req.params.id });
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }
    return res.json(order);
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message || "Failed to fetch order" });
  }
};


export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { id } = req.params;

    if (!status) {
      return res.status(400).json({ success: false, message: "Status is required" });
    }

    const order = await Order.findOneAndUpdate(
      { orderId: id },
      { 
        trackingStatus: status,
        $push: { 
          trackingHistory: { 
            status, 
            comment: `Status updated to ${status} by Admin`,
            timestamp: new Date()
          } 
        }
      },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    res.json({ 
      success: true, 
      message: "Order status updated successfully", 
      orderId: order.orderId,
      trackingStatus: order.trackingStatus 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message || "Failed to update order status" });
  }
};
