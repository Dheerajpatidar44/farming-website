import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const images = [
  '/images/soilsample.jpg',
  '/images/labtesting.jpg',
  '/images/detailreport.jpg'
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      type: 'spring',
      stiffness: 100,
    },
  }),
};

const HowItWorks = () => {
  const { t } = useTranslation();
  const steps = t('steps', { returnObjects: true });

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#e6f2ea] to-white z-0 before:absolute before:w-[600px] before:h-[600px] before:rounded-full before:bg-[#c8e6c9] before:blur-[120px] before:opacity-30 before:-top-40 before:-left-40 after:absolute after:w-[500px] after:h-[500px] after:rounded-full after:bg-[#a5d6a7] after:blur-[100px] after:opacity-20 after:-bottom-20 after:-right-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-extrabold text-center text-[#276746] mb-16"
        >
          {t('how_heading')}
        </motion.h2>
        <div className="grid gap-12 md:grid-cols-3">
          {steps.map(({ title, desc, alt }, idx) => (
            <motion.div
              key={idx}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={cardVariants}
              whileHover={{
                scale: 1.05,
                transition: { type: 'spring', stiffness: 300 },
              }}
              className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-8 text-center hover:shadow-2xl transition-shadow duration-500"
            >
              <img
                src={images[idx]}
                alt={alt}
                loading="lazy"
                className="w-full h-52 object-cover rounded-xl mb-6 shadow"
              />
              <h3 className="text-2xl font-bold text-[#2e7d32] mb-3 relative">
                {title}
                <span className="block w-12 h-1 bg-[#4caf50] mt-2 mx-auto rounded"></span>
              </h3>
              <p className="text-gray-700">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
