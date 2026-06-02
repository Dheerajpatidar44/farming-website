import SoilTestRequest from "../models/SoilTestRequest.js";
import { sendSoilTestAdminNotification, sendSoilTestThankYouMail } from "../utils/soilTestEmail.js";
import { sendNotification } from "../config/sendNotification.js";

const createSoilTestRequest = async (req, res) => {
  try {
    const { name, phone, email, village, district, pincode, fullAddress, soilType, description } = req.body;

    const newRequest = new SoilTestRequest({
      name,
      phone,
      email,
      village,
      district,
      pincode,
      fullAddress,
      soilType,
      description,
      userId: req.user?._id,
    });
    await newRequest.save();

    await sendSoilTestAdminNotification(newRequest);
    await sendSoilTestThankYouMail(newRequest);
    await sendNotification({
      title: "New Soil Testing Request",
      message: `${newRequest.name} submitted a soil test request for ${newRequest.soilType} in ${newRequest.village}`,
      type: "soil-test",
      targetRole: "admin",
      meta: {
        requestId: newRequest._id,
        name: newRequest.name,
        phone: newRequest.phone,
        village: newRequest.village,
        district: newRequest.district,
      },
    });

    res.status(200).json({ message: "Request saved and emails sent" });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: "Failed to process request", error: error.message });
  }
};

const getAllRequests = async (req, res) => {
  try {
    const requests = await SoilTestRequest.find().sort({ createdAt: -1 });
    res.status(200).json(requests);
  } catch (error) {
    console.error("Error fetching requests:", error);
    res.status(500).json({ message: "Failed to fetch requests", error: error.message });
  }
};

const getSingleRequest = async (req, res) => {
  try {
    const { id } = req.params;

    const request = await SoilTestRequest.findById(id);
    res.status(200).json(request);
  } catch (error) {
    console.error("Error fetching requests:", error);
    res.status(500).json({ message: "Failed to fetch requests", error: error.message });
  }
};

const updateSoilStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updatedRequest = await SoilTestRequest.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    res.status(200).json(updatedRequest);
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: "Failed to update status", error: error.message });
  }
};

const deleteSoilRequest = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedRequest = await SoilTestRequest.findByIdAndDelete(id);

    if (!deletedRequest) {
      return res.status(404).json({ message: "Request not found" });
    }

    res.status(200).json({ message: "Request deleted successfully" });
  } catch (error) {
    console.error("Delete Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export { createSoilTestRequest, getAllRequests, updateSoilStatus, getSingleRequest, deleteSoilRequest };
