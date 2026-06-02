import React, { useEffect, useState, useRef } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { FaQuoteLeft, FaQuoteRight } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import { BASE_URL } from '../../constants/urls';

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { delay: i * 0.2, type: 'spring', stiffness: 120, damping: 18 },
  }),
  hover: {
    scale: 1.03,
    boxShadow: '0 15px 35px rgba(49, 136, 94, 0.35)',
    transition: { type: 'spring', stiffness: 300, damping: 20 },
  },
};

const Testimonials = () => {
  const { t } = useTranslation();
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const controls = useAnimation();
  const sliderRef = useRef(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const fetchFeedbacks = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/feedbacks/public`);
        const data = await res.json();
        if (res.ok) {
          setFeedbacks(data);
        }
      } catch (error) {
        console.error('Error fetching testimonials:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeedbacks();
  }, []);

  useEffect(() => {
    if (sliderRef.current && feedbacks.length > 0) {
      setWidth(sliderRef.current.scrollWidth - sliderRef.current.offsetWidth);
    }
  }, [feedbacks]);

  const startAnimation = () => {
    if (width > 0) {
      controls.start({
        x: [0, -width],
        transition: {
          x: {
            repeat: Infinity,
            repeatType: 'loop',
            duration: Math.max(20, feedbacks.length * 10), // Adjust duration based on number of items
            ease: 'linear',
          },
        },
      });
    }
  };

  const stopAnimation = () => controls.stop();

  useEffect(() => {
    if (width > 0) {
      startAnimation();
    }
  }, [width]);

  // Repeat testimonials for infinite loop effect ONLY if we have enough items
  const shouldAnimate = feedbacks.length > 3;
  const repeatedFeedbacks = shouldAnimate ? [...feedbacks, ...feedbacks, ...feedbacks] : feedbacks;

  if (loading) {
    return (
      <section className="bg-gradient-to-b from-[#e6f2ea] to-white py-20 text-center">
        <p className="text-[#276746] animate-pulse">Loading testimonials...</p>
      </section>
    );
  }

  if (feedbacks.length === 0) {
    return null;
  }

  return (
    <section className="bg-gradient-to-b from-[#e6f2ea] to-white py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-extrabold text-[#276746] mb-16"
        >
          {t('heading')}
        </motion.h2>
        <motion.div
          ref={sliderRef}
          animate={shouldAnimate ? controls : {}}
          className={`flex gap-8 ${shouldAnimate ? 'cursor-grab' : 'justify-center flex-wrap'}`}
          whileTap={shouldAnimate ? { cursor: 'grabbing' } : {}}
          style={shouldAnimate ? { willChange: 'transform' } : {}}
          onMouseEnter={shouldAnimate ? stopAnimation : undefined}
          onMouseLeave={shouldAnimate ? startAnimation : undefined}
        >
          {repeatedFeedbacks.map(({ name, location, feedback, rating }, idx) => (
            <motion.div
              key={`${idx}-${name}`}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              whileHover="hover"
              viewport={{ once: true, amount: 0.2 }}
              variants={cardVariants}
              className="relative bg-white rounded-3xl p-10 shadow-lg flex-shrink-0 w-80 flex flex-col justify-between border border-[#31885e]/5"
            >
              <FaQuoteLeft className="text-[#4caf50] text-6xl absolute top-6 left-6 opacity-10" />
              <div>
                 <div className="flex mb-4 text-yellow-400">
                  {"⭐".repeat(rating || 5)}
                </div>
                <p className="mb-8 italic text-gray-800 text-lg leading-relaxed min-h-[100px]">
                  “{feedback}”
                </p>
              </div>
              <div className="flex items-center justify-center gap-5">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#31885e] to-[#4caf50] flex items-center justify-center text-white text-2xl font-bold border-4 border-[#31885e]/20 shadow-inner">
                  {name.charAt(0).toUpperCase()}
                </div>
                <div className="text-left">
                  <p className="font-semibold text-[#276746] text-xl">{name}</p>
                  <p className="text-gray-500 text-sm">{location}</p>
                </div>
              </div>
              <FaQuoteRight className="text-[#4caf50] text-6xl absolute bottom-6 right-6 opacity-10" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
