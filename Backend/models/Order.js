import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  userId: {
    type: String,
    default: "",
  },
  amount: {
    type: Number,
    required: true,
  },
  orderId: {
    type: String,
    required: true,
    unique: true,
  },
  paymentId: {
    type: String,
    default: "",
  },
  items: [
    {
      productId: { type: String, default: "" },
      name: { type: String, default: "" },
      image: { type: String, default: "" },
      price: { type: Number, default: 0 },
      quantity: { type: Number, default: 1 },
    },
  ],
  customerDetails: {
    name: { type: String, default: "" },
    email: { type: String, default: "" },
    mobile: { type: String, default: "" },
    addressLine1: { type: String, default: "" },
    addressLine2: { type: String, default: "" },
    city: { type: String, default: "" },
    state: { type: String, default: "" },
    pincode: { type: String, default: "" },
    notes: { type: String, default: "" },
  },
  status: {
    type: String,
    default: "pending",
  },
  trackingStatus: {
    type: String,
    enum: ["Pending", "Processing", "Shipped", "Out for Delivery", "Delivered", "Cancelled"],
    default: "Pending",
  },
  trackingHistory: [
    {
      status: String,
      comment: String,
      timestamp: { type: Date, default: Date.now },
    },
  ],
}, { timestamps: true });

export default mongoose.model("Order", orderSchema);
