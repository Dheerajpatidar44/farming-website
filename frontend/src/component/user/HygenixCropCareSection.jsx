import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from 'react-i18next';

const images = [
  "/images/HygenixCropCareSimple/image1.png",
  "/images/HygenixCropCareSimple/image2.png",
  "/images/HygenixCropCareSimple/image3.png"
];

const HygenixCropCareSimple = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { t } = useTranslation();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // If you want to use translation steps, you can do:
  // const steps = t('steps', { returnObjects: true });

  return (
    <section className="hygenix-section">
      {/* LEFT CONTENT */}
      <div className="hygenix-content">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {t('hygenix.title')}
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {t('hygenix.subtitle')}
        </motion.h2>
        <p>{t('hygenix.description')}</p>
        <Link
          to="/seeds"
          className="hygenix-button"
          onMouseEnter={(e) => {
            e.currentTarget.style.background = " #66bb6a";
            e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "";
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          {t('hygenix.button')}
        </Link>
      </div>

      {/* RIGHT IMAGE SLIDER */}
      <div className="hygenix-slider">
        {images.map((src, idx) => (
          <img
            key={idx}
            src={src}
            alt={`Slide ${idx}`}
            style={{
              opacity: currentIndex === idx ? 1 : 0,
              transform: currentIndex === idx ? "scale(1.05)" : "scale(1)",
              zIndex: currentIndex === idx ? 2 : 1,
            }}
            loading="lazy"
          />
        ))}
      </div>

      {/* Scoped Styles */}
      <style>{`
        .hygenix-section {
          width: 100%;
          margin: 0 auto;
          padding: 60px;
          background: #f9f9f9;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: 0 25px 60px rgba(38, 82, 38, 0.2);
          font-family: 'Poppins', sans-serif;
          gap: 50px;
          // border-radius: 32px;
          overflow: hidden;
          position: relative;
          flex-wrap: wrap;
        }

        .hygenix-content {
          flex: 1;
        }

        .hygenix-content h1 {
          font-size: 3.5rem;
          font-weight: 900;
          margin-bottom: 0.4em;
          color: #205c20;
        }

        .hygenix-content h2 {
          font-size: 1.4rem;
          font-weight: 600;
          margin-bottom: 1.5em;
          color: #3a733a;
        }

        .hygenix-content p {
          font-size: 1.15rem;
          color: #2a4b1a;
          line-height: 1.8;
          max-width: 520px;
          margin-bottom: 2.5em;
        }

    .hygenix-content .hygenix-button {
  display: inline-block;
  text-decoration: none;
  padding: 16px 42px;
  font-size: 1.1rem;
  font-weight: 700;
  background: #2e7d32; /* solid color */
  color: #fff;
  border: none;
  border-radius: 40px;
  cursor: pointer;
  box-shadow: 0 6px 20px rgba(50, 130, 50, 0.4);
  transition: transform 0.3s ease, background 0.3s ease;
}

        .hygenix-slider {
          flex: 1;
          height: 400px;
          position: relative;
          border-radius: 30px;
          overflow: hidden;
          box-shadow: inset 0 0 60px rgba(255,255,255,0.2), 0 12px 30px rgba(0,0,0,0.15);
        }

        .hygenix-slider img {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: opacity 1.2s ease-in-out, transform 1.2s ease-in-out;
          border-radius: 30px;
        }

        @media (max-width: 960px) {
          .hygenix-section {
            flex-direction: column;
            padding: 40px 24px;
          }
          .hygenix-content h1 {
            font-size: 2.5rem;
          }
          .hygenix-content h2 {
            font-size: 1.2rem;
          }
          .hygenix-slider {
            height: 260px;
            margin-top: 30px;
          }
          .hygenix-content .hygenix-button {
            width: 100%;
            text-align: center;
          }
        }
      `}</style>
    </section>
  );
};

export default HygenixCropCareSimple;
