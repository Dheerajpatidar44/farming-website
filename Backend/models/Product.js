import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    images: { type: [String], default: [] },
    price: { type: Number, required: true, min: 0 },
    quantity: { type: Number, required: true, min: 0 },
    unit: {
      type: String,
      enum: ["ml", "l", "g", "kg", "pcs", "pack"],
      default: "pcs",
    },
    category: {
      type: String,
      enum: [
        "Fruit Seeds",
        "Vegetable Seeds",
        "Fertilizers",
        "Pesticides",
        "Herbs",
        "Organic",
        "Tools & Equipment",
        "Other",
        // Legacy values kept for backward compatibility
        "Seeds",
        "Fruits",
        "Vegetables",
      ],
      default: "Fruit Seeds",
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
