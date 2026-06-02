import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaFlask,
  FaLeaf,
  FaSeedling,
  FaChartLine,
  FaArrowRight
} from "react-icons/fa";

const services = [
  {
    icon: <FaFlask />,
    title: "Soil Testing",
    image: "public/images/Serviceimages/image1.png",
    description:
      "Advanced scientific analysis for pH levels, NPK balance, and micronutrients to optimize your field's output.",
    link: "/book-a-test",
    color: "bg-blue-50",
    iconColor: "text-blue-600 border-blue-200"
  },
  {
    icon: <FaLeaf />,
    title: "Crop Nutrition Guidance",
    image: "public/images/Serviceimages/image2.png",
    description:
      "Personalized nutrient management plans designed to improve crop health while reducing wasteful input costs.",
    link: "/contact",
    color: "bg-green-50",
    iconColor: "text-green-600 border-green-200"
  },
  {
    icon: <FaSeedling />,
    title: "Seed & Product Advisory",
    image: "public/images/Serviceimages/image3.png",
    description:
      "Expert recommendations on the best hybrid seeds and products tailored for your specific soil and climate conditions.",
    link: "/seeds",
    color: "bg-orange-50",
    iconColor: "text-orange-600 border-orange-200"
  },
  {
    icon: <FaChartLine />,
    title: "Performance Improvement Plan",
    image: "public/images/Serviceimages/image4.png",
    description:
      "A sustainable and actionable roadmap with data-driven steps to significantly increase your farm's total productivity.",
    link: "/contact",
    color: "bg-purple-50",
    iconColor: "text-purple-600 border-purple-200"
  },
];

const Services = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/wheatcrop.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#113322] to-transparent opacity-90" />
        <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-green-400 font-semibold uppercase tracking-widest text-sm mb-4 block underline decoration-green-500 underline-offset-8">
              Expert Solutions
            </span>
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
              Our Professional <br />
              <span className="text-green-400">Agricultural</span> Services
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-6 font-display">Specialized Farming Support</h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            From soil to harvest, Hygenix Crop Care provides data-driven practical services
            built for real field conditions to empower every Indian farmer.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.2 }
            }
          }}
          className="grid md:grid-cols-2 gap-10 lg:gap-12"
        >
          {services.map((service, idx) => (
            <motion.article
              key={idx}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
              }}
              whileHover={{ scale: 1.02, translateY: -8 }}
              className="bg-white rounded-[2.5rem] overflow-hidden shadow-xl border border-gray-100 group transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-6 left-6">
                  <div className={`h-14 w-14 rounded-2xl flex items-center justify-center text-2xl shadow-lg border-2 bg-white ${service.iconColor}`}>
                    {service.icon}
                  </div>
                </div>
              </div>

              <div className="p-8 md:p-10">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 font-display">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  {service.description}
                </p>
                <Link
                  to={service.link}
                  className="inline-flex items-center gap-2 font-bold text-[#31885e] hover:gap-4 transition-all duration-300"
                >
                  Learn More <FaArrowRight />
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Global CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 flex flex-wrap justify-center gap-6"
        >
          <Link
            to="/book-a-test"
            className="bg-[#2f7f59] hover:bg-[#266a4b] text-white px-10 py-4 rounded-2xl font-bold transition shadow-lg flex items-center gap-2"
          >
            Book a Soil Test <FaFlask className="ml-2" />
          </Link>
          <Link
            to="/contact"
            className="border-2 border-[#2f7f59] text-[#2f7f59] hover:bg-[#edf7f1] px-10 py-4 rounded-2xl font-bold transition flex items-center gap-2"
          >
            Contact Expert Team <FaArrowRight />
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default Services;
