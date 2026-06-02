import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const NewsletterSignup = () => {
  const { t } = useTranslation();

  return (
    <section className="w-full relative overflow-hidden py-20 px-6 md:px-12 lg:px-20" style={{ background: 'linear-gradient(135deg, #e8f5e9 0%, #d0f0e0 50%, #e0f7ef 100%)' }}>    
      {/* Soft decorative blobs */}
      <div className="absolute -top-16 -left-16 w-72 h-72 bg-green-200/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-emerald-200/40 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold text-[#1b5e20] mb-4 drop-shadow-sm"
        >
          {t("newsletter.title")}
        </motion.h2>
        <p className="text-lg md:text-xl text-[#2e7d32]/80 mb-10 max-w-2xl mx-auto">
          {t("newsletter.subtitle")}
        </p>

        {/* Form */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <input
            type="email"
            placeholder={t("newsletter.placeholder")}
            required
            className="w-full sm:w-[310px] px-6 py-4 rounded-full text-green-900 border border-green-200 bg-white shadow-md placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          <button
            type="submit"
            className="px-8 py-4 rounded-full bg-[#2e7d32] hover:bg-[#1b5e20] text-white font-bold tracking-wide transition-all shadow-lg hover:scale-105"
          >
            {t("newsletter.button")}
          </button>
        </form>

        {/* Disclaimer */}
        <p className="text-sm text-green-600/70 mt-5">
          {t("newsletter.disclaimer")}
        </p>
      </div>
    </section>
  );
};

export default NewsletterSignup;
