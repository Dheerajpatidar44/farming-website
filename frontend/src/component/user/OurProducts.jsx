import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const productImages = [
  "/images/craftedimages/SmartSoilAnalysisKit.png",
  "/images/craftedimages/CropIntelligenceBooster.png",
  "/images/craftedimages/OrganicMindfulFertilizer.png",
  "/images/craftedimages/Neuro-PestDefender.png",
];

const OurProducts = () => {
  const { t } = useTranslation();

  const products = t("ourProducts.products", { returnObjects: true });

  return (
    <section className="w-full bg-gradient-to-br from-green-50 to-white py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto text-center">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-extrabold text-[#31885e] mb-4"
        >
          {t("ourProducts.title")}
        </motion.h2>
        <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
          {t("ourProducts.subtitle")}
        </p>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all overflow-hidden group"
            >
              <div className="h-52 overflow-hidden">
                <img
                  src={productImages[index]}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 text-left">
                <h3 className="text-xl font-bold text-green-800 mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm">{product.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurProducts;
