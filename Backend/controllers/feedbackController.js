import Feedback from "../models/Feedback.js";
import { sendNotification } from "../config/sendNotification.js";

// @desc    Submit feedback (User)
// @route   POST /api/feedbacks
// @access  Public (or Private if we want to enforce login)
export const submitFeedback = async (req, res) => {
  try {
    const { name, location, feedback, rating } = req.body;
    const userId = req.user ? req.user._id : null;

    const newFeedback = new Feedback({
      user: userId,
      name,
      location,
      feedback,
      rating: rating || 5,
    });

    await newFeedback.save();

    // Create notification for admin
    await sendNotification({
      title: "New Feedback Received",
      message: `${name || "A user"} submitted new feedback for review.`,
      type: "feedback",
      targetRole: "admin",
      meta: {
        feedbackId: newFeedback._id,
        name,
        location,
      },
    });

    res.status(201).json({ message: "Feedback submitted successfully. It will be visible after admin approval." });
  } catch (error) {
    res.status(500).json({ message: "Error submitting feedback", error: error.message });
  }
};

// @desc    Get accepted feedbacks for home page
// @route   GET /api/feedbacks/public
// @access  Public
export const getPublicFeedbacks = async (req, res) => {
  try {
    const feedbacks = await Feedback.find({ status: "accepted" }).sort({ createdAt: -1 });
    res.status(200).json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: "Error fetching feedbacks", error: error.message });
  }
};

// @desc    Get all feedbacks (Admin)
// @route   GET /api/feedbacks
// @access  Private/Admin
export const getAllFeedbacks = async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    res.status(200).json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: "Error fetching feedbacks", error: error.message });
  }
};

// @desc    Update feedback status (Admin)
// @route   PUT /api/feedbacks/:id
// @access  Private/Admin
export const updateFeedbackStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!["accepted", "rejected", "pending"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const feedback = await Feedback.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!feedback) {
      return res.status(404).json({ message: "Feedback not found" });
    }

    res.status(200).json({ message: `Feedback ${status}`, feedback });
  } catch (error) {
    res.status(500).json({ message: "Error updating feedback status", error: error.message });
  }
};

// @desc    Delete feedback (Admin)
// @route   DELETE /api/feedbacks/:id
// @access  Private/Admin
export const deleteFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.findByIdAndDelete(req.params.id);
    if (!feedback) {
      return res.status(404).json({ message: "Feedback not found" });
    }
    res.status(200).json({ message: "Feedback deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting feedback", error: error.message });
  }
};
