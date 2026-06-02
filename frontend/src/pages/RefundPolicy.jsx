import React from "react";
import { motion } from "framer-motion";

const RefundPolicy = () => {
  return (
    <div className="bg-white text-[#222222]">
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative bg-cover bg-center h-[300px] md:h-[400px] flex items-center justify-center"
        style={{ backgroundImage: "url('/images/privacyimage.jpg')" }} // Add your image
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#000000cc] to-[#0a0a0a88]" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white">Refund Policy</h1>
          <p className="text-md md:text-lg mt-2 text-[#cfcfcf]">
            Transparent and fair return policies for your peace of mind.
          </p>
        </div>
      </motion.section>

      <section className="max-w-6xl mx-auto py-16 px-6 space-y-10">
        <p>
          At <strong className="text-[#31885e]">Hygenix CropCare</strong>, we strive for 100% customer satisfaction.
          Please read our refund policy below for clarity on your rights and our obligations.
        </p>

        <div>
          <h2 className="text-2xl font-bold text-[#207d75] mb-2">1. Eligibility</h2>
          <p>
            Refunds are applicable only for valid purchases made through official channels within 7 days of purchase.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-[#207d75] mb-2">2. Non-refundable Items</h2>
          <p>
            Services already rendered or consumed are non-refundable unless found defective or incomplete.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-[#207d75] mb-2">3. Refund Process</h2>
          <p>
            To initiate a refund, email us at{" "}
            <a href="mailto:contact@hygenixcropcare.com" className="text-[#0d738d] underline">
              contact@hygenixcropcare.com
            </a>{" "}
            with your order details.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-[#207d75] mb-2">4. Processing Time</h2>
          <p>
            Refunds will be processed within 7–10 business days upon approval, to your original payment method.
          </p>
        </div>
      </section>
    </div>
  );
};

export default RefundPolicy;
