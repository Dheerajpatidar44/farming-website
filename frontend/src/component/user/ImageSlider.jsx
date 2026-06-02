import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const images = [
  {
    src: '/images/SoilMonitoring.jpeg',
    alt: 'Soil testing image 1',
    captionTitle: 'Premium Soil Testing',
    captionText: "Unlock your farm's potential with expert soil analysis.",
  },
  {
    src: '/images/fertiliser_analysis.jpeg',
    alt: 'Fertilizer image 2',
    captionTitle: 'Advanced Fertilizer Analysis',
    captionText: 'Optimize nutrient usage for healthier crops.',
  },
  {
    src: '/images/accurate_fields.jpg',
    alt: 'Field image 3',
    captionTitle: 'Accurate Field Reports',
    captionText: 'Get detailed insights for every acre of your farm.',
  },
];

const ImageSlider = () => {
  const navigate = useNavigate();
  const [[page, direction], setPage] = useState([0, 1]);
  const imageIndex = ((page % images.length) + images.length) % images.length;

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? '100%' : '-100%',
      scale: 0.8,
      opacity: 0,
      zIndex: 1,
    }),
    center: {
      x: '0%',
      scale: 1,
      opacity: 1,
      zIndex: 3,
    },
    exit: (dir) => ({
      x: dir > 0 ? '-100%' : '100%',
      scale: 0.8,
      opacity: 0,
      zIndex: 2,
    }),
  };

  useEffect(() => {
    const interval = setInterval(() => {
      paginate(1);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const paginate = (newDirection) => {
    setPage(([prevPage]) => [prevPage + newDirection, newDirection]);
  };

  return (
    <section className="relative w-[95%] max-w-[1440px] mx-auto h-[60vh] min-h-[420px] max-h-[700px] overflow-hidden select-none rounded-3xl my-6 shadow-2xl border border-white/10">
      <div className="absolute inset-0 bg-[#edf3ef]" />

      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={page}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.7, ease: 'easeInOut' }} // ✅ smooth
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${images[imageIndex].src})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/25" />

          <div className="relative z-20 max-w-[640px] pl-6 pr-6 md:pl-16 md:pr-10 lg:pl-24 top-[42%] -translate-y-1/2 text-white text-left">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold drop-shadow-lg leading-tight">
              {images[imageIndex].captionTitle}
            </h2>

            <p className="mt-4 text-lg sm:text-xl md:text-2xl font-light drop-shadow-md max-w-xl">
              {images[imageIndex].captionText}
            </p>

            <button
              onClick={() => navigate('/book-a-test')}
              className="mt-8 bg-[#0d542b] hover:bg-[#0a4523] transition rounded-full px-8 py-3 font-semibold text-white shadow-lg"
            >
              Book a Test
            </button>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Buttons (unchanged) */}
      <button
        onClick={() => paginate(-1)}
        className="absolute top-1/2 left-4 md:left-6 -translate-y-1/2 bg-black/35 hover:bg-black/55 rounded-full p-3 shadow-lg transition z-30"
      >
        ❮
      </button>

      <button
        onClick={() => paginate(1)}
        className="absolute top-1/2 right-4 md:right-6 -translate-y-1/2 bg-black/35 hover:bg-black/55 rounded-full p-3 shadow-lg transition z-30"
      >
        ❯
      </button>

      {/* Dots (unchanged) */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setPage(([prevPage]) => [idx, idx > prevPage ? 1 : -1])}
            className={`h-1.5 rounded-full transition-all duration-300 ${idx === imageIndex
              ? 'w-12 bg-white'
              : 'w-7 bg-white/45 hover:bg-white/65'
              }`}
          />
        ))}
      </div>
    </section>
  );
};

export default ImageSlider;