import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';


const iconImages = [
  '/images/whychooseus/icon1.png',
  '/images/whychooseus/icon2.png',
  '/images/whychooseus/icon3.png',
  '/images/whychooseus/icon4.png',
];

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, type: 'spring', stiffness: 100, damping: 15 },
  }),
};

const WhyChooseUs = () => {
  const { t } = useTranslation();
  const reasons = t('reasons', { returnObjects: true });

  return (
    <section className="relative overflow-hidden py-28 bg-gradient-to-br from-[#d8f3dc] via-[#ffffff] to-[#cce3d8]">
      {/* Background blobs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#b7e4c7] rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-slow" />
      <div className="absolute top-0 right-0 w-72 h-72 bg-[#95d5b2] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-fast" />
      <div className="absolute bottom-0 left-1/2 w-80 h-80 bg-[#52b788] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slower -translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-extrabold text-[#2d6a4f] mb-6"
        >
          {t("why_heading")}
        </motion.h2>
        <p className="max-w-3xl mx-auto text-lg text-[#3a5a40] mb-20">{t("why_description")}</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {reasons.map(({ title, desc }, idx) => {
            return (
              <motion.div
                key={idx}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="group transition-all duration-500 ease-in-out p-8 rounded-3xl bg-white shadow-xl hover:shadow-2xl flex flex-col items-center text-center"
              >
                <div className="mb-5">
                  <img
                    src={iconImages[idx]}
                    alt={title}
                    className="w-16 h-16 object-contain mx-auto"
                  />
                </div>
                <h4 className="text-xl font-semibold text-[#1b4332] group-hover:text-[#081c15] transition-colors mb-3">
                  {title}
                </h4>
                <p className="text-gray-600 group-hover:text-gray-700 text-sm">
                  {desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
