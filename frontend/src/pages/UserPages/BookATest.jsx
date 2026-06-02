import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaFlask, FaLeaf, FaChartLine, FaArrowRight } from "react-icons/fa";

const offerings = [
  {
    icon: <FaFlask className="text-2xl text-[#2a7f5f]" />,
    title: "Soil Health Analysis",
    description:
      "pH, NPK, organic matter and micronutrient checks to understand your field condition.",
  },
  {
    icon: <FaLeaf className="text-2xl text-[#2a7f5f]" />,
    title: "Crop Suitability Advice",
    description:
      "Field-specific recommendations on what to grow and how to improve nutrient balance.",
  },
  {
    icon: <FaChartLine className="text-2xl text-[#2a7f5f]" />,
    title: "Action Plan Report",
    description:
      "Simple report with fertilizer guidance and next-step plan for better productivity.",
  },
];

const BookATest = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#eef9f2] to-[#f8fffc]">
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl bg-white p-8 shadow-xl md:p-12"
        >
          <p className="text-sm font-semibold uppercase tracking-wider text-[#2a7f5f]">
            Hygenix Crop Care
          </p>
          <h1 className="mt-3 text-4xl font-bold leading-tight text-[#1f2a22] md:text-5xl">
            Book a Test for Your Farm
          </h1>
          <p className="mt-5 max-w-3xl text-lg text-gray-600">
            Get lab-backed insight into your soil and crop performance. Our team
            helps you convert data into practical farming decisions.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {offerings.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-[#d7eadf] bg-[#fbfffc] p-5"
              >
                <div>{item.icon}</div>
                <h2 className="mt-3 text-lg font-semibold text-[#1f2a22]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/soil-testing"
              className="inline-flex items-center gap-2 rounded-full bg-[#2a7f5f] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#21684d]"
            >
              Continue to Test Form
              <FaArrowRight />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center rounded-full border border-[#2a7f5f] px-6 py-3 text-sm font-semibold text-[#2a7f5f] transition hover:bg-[#edf8f2]"
            >
              Talk to Expert
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default BookATest;
