import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useSelector } from "react-redux";
import { BASE_URL } from "../../constants/urls";

const Feedback = () => {
  const user = useSelector((state) => state.auth.user);
  const token = user?.token || "";

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    feedback: "",
    rating: 5,
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        name: user.name || "",
      }));
    }
  }, [user]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      setStatus("❌ Please login to submit feedback.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/api/feedbacks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        credentials: "include",
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        setStatus("✅ Feedback submitted successfully! It will appear on the home page after admin approval.");
        setFormData({ name: user?.name || "", location: "", feedback: "", rating: 5 });
      } else {
        setStatus(`❌ ${data.message || "Failed to submit feedback."}`);
      }
    } catch (error) {
      setStatus("❌ An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white pb-20 min-h-screen">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative h-64 md:h-80 w-full bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('/images/sunny.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 to-white/70 z-10"></div>
        <div className="relative z-20 text-center text-[#31885e] px-4">
          <h1 className="text-4xl md:text-5xl font-bold">Share Your Feedback</h1>
          <p className="mt-2 text-lg text-[#207d75]">We value your experience with Hygenix CropCare</p>
        </div>
      </motion.div>

      <div className="max-w-3xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-[#f9fdfb] rounded-2xl shadow-2xl p-8 border border-[#31885e]/10"
        >
          <h2 className="text-3xl font-bold text-[#31885e] text-center mb-8">Submit Your Review</h2>

          {status && (
            <div className={`text-center p-4 mb-6 rounded-lg ${status.includes("successfully") ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-700 border border-red-200"}`}>
              {status}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-[#31885e] mb-2">Your Name</label>
                <input
                  type="text"
                  id="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full border border-[#31885e]/30 rounded-xl px-4 py-3 text-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#31885e] transition-all"
                />
              </div>
              <div>
                <label htmlFor="location" className="block text-sm font-semibold text-[#31885e] mb-2">Your Location</label>
                <input
                  type="text"
                  id="location"
                  placeholder="City, State"
                  value={formData.location}
                  onChange={handleChange}
                  required
                  className="w-full border border-[#31885e]/30 rounded-xl px-4 py-3 text-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#31885e] transition-all"
                />
              </div>
            </div>

            <div>
              <label htmlFor="rating" className="block text-sm font-semibold text-[#31885e] mb-2">Rating</label>
              <select
                id="rating"
                value={formData.rating}
                onChange={handleChange}
                className="w-full border border-[#31885e]/30 rounded-xl px-4 py-3 text-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#31885e] transition-all"
              >
                <option value="5">⭐⭐⭐⭐⭐ (Excellent)</option>
                <option value="4">⭐⭐⭐⭐ (Very Good)</option>
                <option value="3">⭐⭐⭐ (Good)</option>
                <option value="2">⭐⭐ (Fair)</option>
                <option value="1">⭐ (Poor)</option>
              </select>
            </div>

            <div>
              <label htmlFor="feedback" className="block text-sm font-semibold text-[#31885e] mb-2">Your Feedback</label>
              <textarea
                id="feedback"
                rows="5"
                placeholder="Tell us about your experience..."
                value={formData.feedback}
                onChange={handleChange}
                required
                className="w-full border border-[#31885e]/30 rounded-xl px-4 py-3 text-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#31885e] transition-all resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full font-bold py-4 rounded-xl transition-all text-white text-xl shadow-lg shadow-[#31885e]/30 ${loading
                  ? "bg-[#9cc5ae] cursor-not-allowed"
                  : "bg-[#31885e] hover:bg-[#276746] hover:-translate-y-1"
                }`}
            >
              {loading ? "Submitting..." : "Submit Feedback"}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Feedback;
