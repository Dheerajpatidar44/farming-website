import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const CallToAction = () => {
  const { t } = useTranslation();

  return (
    <section className="relative pt-16 pb-32 px-8 md:px-16 lg:px-24 flex flex-col items-start text-left text-white overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        src="/videos/farming.mp4"
      />

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/55 z-10" />

      {/* Content */}
      <div className="relative z-20 max-w-xl flex flex-col items-start">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-extrabold max-w-3xl leading-tight mb-6 drop-shadow-lg"
        >
          {t('cta.title')}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Link to="/contact" className="inline-block">
            <button
              className="
                bg-white
                text-[#2b5d39]
                px-16
                py-4
                rounded-full
                font-bold
                text-lg
                shadow-2xl
                transition
                duration-300
                ease-in-out
                hover:bg-green-50
                hover:scale-105
                focus:outline-none
                focus:ring-4
                focus:ring-white/50
              "
            >
              {t('cta.button')}
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default CallToAction;
