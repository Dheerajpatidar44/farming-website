import mongoose from "mongoose";

const soilTestRequestSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String },
    village: { type: String, required: true },
    district: { type: String, required: true },
    pincode: { type: String },
    fullAddress: { type: String },
    soilType: { type: String, required: true },
    description: { type: String },
    status: {
      type: String,
      enum: ["pending", "working", "done"],
      default: "pending",
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },
  },
  { timestamps: true }
);

export default mongoose.model("SoilTestRequest", soilTestRequestSchema);
