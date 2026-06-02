import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaSeedling,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaLeaf,
  FaCommentDots,
  FaCheckCircle,
  FaMicroscope,
  FaTruck,
  FaFileAlt,
} from "react-icons/fa";
import { MdPerson } from "react-icons/md";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BASE_URL } from "../../constants/urls";
import { getStoredUser } from '../../utils/authStorage';

const SoilTestingForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    village: "",
    district: "",
    pincode: "",
    fullAddress: "",
    soilType: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);

  const soilTypes = [
    "Alluvial Soil",
    "Black Soil (Regur)",
    "Red and Yellow Soil",
    "Laterite Soil",
    "Arid / Desert Soil",
    "Mountain / Forest Soil",
    "Peaty / Marshy Soil",
    "Other",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const storedUser = getStoredUser();

    try {
      const res = await fetch(`${BASE_URL}/api/soil-testing`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${storedUser?.token}`,
        },
        body: JSON.stringify(formData),
        credentials: "include",
      });

      if (res.ok) {
        toast.success("✅ Request submitted successfully! Our team will contact you soon.");
        setFormData({
          name: "",
          phone: "",
          email: "",
          village: "",
          district: "",
          pincode: "",
          fullAddress: "",
          soilType: "",
          description: "",
        });
      } else {
        toast.error("Submission failed. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Something went wrong. Please try later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fff8]">
      <ToastContainer position="top-right" autoClose={5000} />

      {/* How it Works Section */}
      <div className="bg-[#f8fff8] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Our Simple 4-Step Process</h2>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
              {[
                { name: 'Request Submission', icon: FaFileAlt },
                { name: 'Sample Collection', icon: FaTruck },
                { name: 'Lab Analysis', icon: FaMicroscope },
                { name: 'Expert Report', icon: FaCheckCircle },
              ].map((step, idx) => (
                <div key={idx} className="flex flex-col items-center text-center">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#31885E] text-white shadow-lg shadow-green-900/10">
                    <step.icon className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <dt className="text-base font-semibold leading-7 text-gray-900">{step.name}</dt>
                  <dd className="mt-1 flex flex-auto flex-col text-base leading-7 text-gray-600">
                    <p className="flex-auto lowercase">{step.desc}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <div id="request-form" className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          variants={{
            hidden: { opacity: 0, scale: 0.95 },
            visible: { opacity: 1, scale: 1 }
          }}
          className="bg-white rounded-3xl shadow-2xl grid md:grid-cols-5 gap-12 p-8 md:p-14 items-stretch"
        >
          {/* Left Section - Support Image (2 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 relative overflow-hidden rounded-2xl min-h-[500px] flex items-end"
          >
            <img
              src="/images/soiltesting.jpg"
              alt="Soil Testing Laboratory"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            <div className="relative z-10 p-8 text-white">
              <h2 className="text-3xl font-bold mb-4">
                Science-Backed <span className="text-green-400">Yield</span>
              </h2>
              <div className="space-y-4 mb-8 text-sm opacity-90">
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-green-400" />
                  <p>In-depth NPK & pH Analysis</p>
                </div>
                <div className="flex items-center gap-3">
                  <FaTruck className="text-green-400" />
                  <p>Hassle-free Sample Collection</p>
                </div>
                <div className="flex items-center gap-3">
                  <FaMicroscope className="text-green-400" />
                  <p>Advanced Laboratory Testing</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-1 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 text-[10px] font-bold tracking-wider">
                  HIGH YIELD
                </div>
                <div className="flex items-center gap-1 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 text-[10px] font-bold tracking-wider">
                  SOIL HEALTH
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Section - Form (3 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="md:col-span-3 bg-white rounded-2xl p-2 md:p-4"
          >
            <div className="mb-10">
              <h3 className="text-3xl font-extrabold text-[#31885E] flex items-center gap-2">
                Request Soil Test
              </h3>
              <p className="text-gray-500 mt-2">Please provide the details below for soil analysis.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Info Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 text-left">
                  <label className="text-sm font-semibold text-gray-700">Name <span className="text-red-500">*</span></label>
                  <input type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="Enter your full name"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all" />
                </div>
                <div className="space-y-2 text-left">
                  <label className="text-sm font-semibold text-gray-700">Phone Number <span className="text-red-500">*</span></label>
                  <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} placeholder="Enter mobile number"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all" />
                </div>
              </div>

              {/* Email Row */}
              <div className="space-y-2 text-left">
                <label className="text-sm font-semibold text-gray-700">Email Address (Optional)</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter email address"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all" />
              </div>

              {/* Village & District Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 text-left">
                  <label className="text-sm font-semibold text-gray-700">Village / City <span className="text-red-500">*</span></label>
                  <input type="text" name="village" required value={formData.village} onChange={handleChange} placeholder="Village name"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all" />
                </div>
                <div className="space-y-2 text-left">
                  <label className="text-sm font-semibold text-gray-700">District <span className="text-red-500">*</span></label>
                  <input type="text" name="district" required value={formData.district} onChange={handleChange} placeholder="District"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all" />
                </div>
              </div>

              {/* Pincode & Address Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2 text-left">
                  <label className="text-sm font-semibold text-gray-700">Pincode</label>
                  <input type="text" name="pincode" value={formData.pincode} onChange={handleChange} placeholder="6-digit PIN"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all" />
                </div>
                <div className="space-y-2 md:col-span-2 text-left">
                  <label className="text-sm font-semibold text-gray-700">Full Address (Optional)</label>
                  <input type="text" name="fullAddress" value={formData.fullAddress} onChange={handleChange} placeholder="Landmark / House No."
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all" />
                </div>
              </div>

              {/* Soil Type Row */}
              <div className="space-y-2 text-left">
                <label className="text-sm font-semibold text-gray-700">Soil Type <span className="text-red-500">*</span></label>
                <div className="relative">
                  <select name="soilType" required value={formData.soilType} onChange={handleChange}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all appearance-none cursor-pointer">
                    <option value="" disabled>Select your Soil Type</option>
                    {soilTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                </div>
              </div>

              {/* Description Row */}
              <div className="space-y-2 text-left">
                <label className="text-sm font-semibold text-gray-700">Description / Notes (Optional)</label>
                <textarea name="description" rows="3" value={formData.description} onChange={handleChange} placeholder="Additional details about your crop or soil..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all resize-none" />
              </div>

              <motion.button
                whileTap={{ scale: 0.98 }}
                whileHover={{ scale: 1.01 }}
                type="submit"
                disabled={loading}
                className="w-full bg-[#31885E] text-white font-bold py-4 rounded-2xl transition-all hover:bg-[#26704c] shadow-xl shadow-green-900/10 flex items-center justify-center gap-2 tracking-wide mt-4"
              >
                {loading ? (
                  <div className="animate-spin h-5 w-5 border-2 border-white/30 border-t-white rounded-full"></div>
                ) : (
                  <>Submit Request</>
                )}
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default SoilTestingForm;
