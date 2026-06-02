import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const iconList = [
  "/images/featuresectionimages/icon1.png",
  "/images/featuresectionimages/icon2.png",
  "/images/featuresectionimages/icon3.png",
  "/images/featuresectionimages/icon4.png",
  "/images/featuresectionimages/icon5.png",
  "/images/featuresectionimages/icon6.png",
];

const FeaturesSection = () => {
  const { t } = useTranslation();
  const features = t('features', { returnObjects: true });

  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-8 py-20 bg-white">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-extrabold text-center text-[#31885e] mb-16"
      >
        {t('features_heading')}
      </motion.h2>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.2
            }
          }
        }}
        className="grid md:grid-cols-3 gap-16 text-center"
      >
        {features.map((item, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
            }}
            whileHover={{ scale: 1.05, translateY: -10 }}
            className="flex flex-col items-center p-6 rounded-xl shadow-lg bg-[#f9fafb]"
          >
            <div className="mb-6">
              <img
                src={iconList[index]}
                alt="feature icon"
                className="w-16 h-16 object-contain mx-auto"
              />
            </div>

            <h3 className="text-2xl font-semibold mb-3 text-gray-900">
              {item.title}
            </h3>

            <p className="text-gray-600 max-w-xs">
              {item.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default FeaturesSection;