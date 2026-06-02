import React, { useState } from "react";
import { motion } from "framer-motion";
import { BASE_URL } from "../../constants/urls"; // adjust path based on your structure

const MOBILE_REGEX = /^\d{10}$/;

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        mobile: "",
        message: "",
    });

    const [status, setStatus] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { id, value } = e.target;

        if (id === "mobile") {
            const onlyDigits = value.replace(/\D/g, "").slice(0, 10);
            setFormData({ ...formData, mobile: onlyDigits });
            return;
        }

        setFormData({ ...formData, [id]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!MOBILE_REGEX.test(formData.mobile)) {
            setStatus("Please enter a valid 10-digit mobile number.");
            return;
        }

        setLoading(true); // disable button
        try {
            const res = await fetch(`${BASE_URL}/api/contact`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
                credentials: "include",
            });

            if (res.ok) {
                setStatus("✅ Message sent successfully!");
                setFormData({ name: "", email: "", mobile: "", message: "" });
            } else {
                setStatus("❌ Failed to send message. Please try again.");
            }
        } catch (error) {
            setStatus("❌ An error occurred. Please try again.");
        } finally {
            setLoading(false); // re-enable button
        }
    };

    return (
        <div className="bg-white pb-20 min-h-screen">
            {/* Hero Section */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="relative h-72 md:h-96 w-full bg-cover bg-center flex items-center justify-center"
                style={{ backgroundImage: "url('/images/sunny.jpg')" }}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-white/90 to-white/70 z-10"></div>
                <div className="relative z-20 text-center text-[#31885e] px-4">
                    <h1 className="text-4xl md:text-6xl font-bold">
                        Contact Hygenix CropCare
                    </h1>
                    {/* <p className="mt-3 text-lg md:text-xl text-[#207d75]">
                        <a href="/" className="hover:underline">
                            Home
                        </a>{" "}
                        / Contact Us
                    </p> */}
                </div>
            </motion.div>

            {/* Contact Info + Form */}
            <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-10">
                {/* Office Info */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="bg-[#f9fdfb] rounded-xl shadow-xl p-8 space-y-6 text-[#1c7a7a]"
                >
                    <h2 className="text-3xl font-bold text-[#31885e] mb-4">
                        Head Office
                    </h2>
                    <address className="not-italic leading-relaxed space-y-1 text-[#336854]">
                        <p>Hygenix CropCare Pvt. Ltd.</p>
                        <p>4th Floor, GreenTech Tower,</p>
                        <p>Sector 21, Hitech City,</p>
                        <p>Hyderabad, Telangana - 500081</p>
                    </address>
                    <p className="text-[#33895c] font-semibold">
                        📞 +91 91234 56789
                    </p>
                    <p className="text-[#33895c] font-semibold">
                        ✉️{" "}
                        <a
                            href="mailto:contact@hygenixcropcare.com"
                            className="hover:underline"
                        >
                            contact@hygenixcropcare.com
                        </a>
                    </p>
                    <p className="italic mt-6 text-[#207d75]">
                        We are here to assist you Monday to Saturday, 9:00 AM to
                        6:00 PM.
                    </p>
                </motion.div>

                {/* Form */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="bg-[#f9fdfb] rounded-xl shadow-xl p-8 text-[#1c7a7a]"
                >
                    <h2 className="text-3xl font-bold text-[#31885e] text-center mb-6">
                        Send Us a Message
                    </h2>
                    {status && (
                        <p
                            className={`text-center mb-4 ${
                                status.includes("successfully")
                                    ? "text-[#207d75]"
                                    : "text-[#d94a4a]"
                            }`}
                        >
                            {status}
                        </p>
                    )}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <input
                            type="text"
                            id="name"
                            placeholder="Your Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full border border-[#31885e] rounded px-4 py-3 text-lg bg-white text-[#207d75] placeholder-[#31885e] focus:outline-none focus:ring-2 focus:ring-[#0d738d]"
                        />
                        <input
                            type="email"
                            id="email"
                            placeholder="Your Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full border border-[#31885e] rounded px-4 py-3 text-lg bg-white text-[#207d75] placeholder-[#31885e] focus:outline-none focus:ring-2 focus:ring-[#0d738d]"
                        />
                        <input
                            type="tel"
                            id="mobile"
                            placeholder="Mobile Number"
                            value={formData.mobile}
                            onChange={handleChange}
                            required
                            maxLength={10}
                            pattern="\d{10}"
                            inputMode="numeric"
                            className="w-full border border-[#31885e] rounded px-4 py-3 text-lg bg-white text-[#207d75] placeholder-[#31885e] focus:outline-none focus:ring-2 focus:ring-[#0d738d]"
                        />
                        <textarea
                            id="message"
                            rows="5"
                            placeholder="Your Message"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            className="w-full border border-[#31885e] rounded px-4 py-3 text-lg bg-white text-[#207d75] placeholder-[#31885e] focus:outline-none focus:ring-2 focus:ring-[#0d738d] resize-none"
                        ></textarea>
                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full font-semibold py-3 rounded transition text-white ${
                                loading
                                    ? "bg-[#9cc5ae] cursor-not-allowed"
                                    : "bg-[#31885e] hover:bg-[#207d75]"
                            }`}
                        >
                            {loading ? "Sending..." : "Send Message"}
                        </button>
                    </form>
                </motion.div>
            </div>

            {/* Google Maps Embed */}
            <div className="max-w-7xl mx-auto px-6 ">
                <h2 className="text-3xl font-bold text-[#31885e] mb-6 text-center">
                    📍 Our Location
                </h2>
                <div className="rounded-xl overflow-hidden shadow-lg border border-[#d6ede3]">
                    <iframe
                        title="Hygenix Office Location"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3677.8514355366588!2d75.90297657407727!3d22.80796817932471!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39631db8b3c35651%3A0xd4cf38892f387052!2sInfinity%20Solution!5e0!3m2!1sen!2sin!4v1748422520109!5m2!1sen!2sin"
                        width="100%"
                        height="400"
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="w-full h-[400px]"
                    ></iframe>
                </div>
            </div>
        </div>
    );
};

export default Contact;
