

import React from "react";
import { motion } from "framer-motion";
import { 
  FaSeedling, 
  FaFlask, 
  FaUsers, 
  FaGlobe, 
  FaChartLine, 
  FaCertificate, 
  FaHandshake,
  FaArrowRight 
} from "react-icons/fa";
import { MdOutlineAgriculture } from "react-icons/md";
import logo from "../../assets/sunny.jpg";

const About = () => {
  const stats = [
    { label: "Years of Excellence", value: "15+", icon: FaChartLine },
    { label: "Farmer Families Empowered", value: "50,000+", icon: FaUsers },
    { label: "Seed Varieties", value: "120+", icon: FaSeedling },
    { label: "States Covered", value: "12+", icon: FaGlobe },
  ];

  const values = [
    {
      title: "Farmers First",
      desc: "Every innovation starts with a farmer's need. We prioritize their success and profitability above all else.",
      icon: FaUsers,
      color: "bg-green-50",
      iconColor: "text-green-600",
    },
    {
      title: "Science & Innovation",
      desc: "Our state-of-the-art R&D centers work tirelessly to develop seeds resistant to climate change and pests.",
      icon: FaFlask,
      color: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      title: "Sustainability",
      desc: "We promote eco-friendly practices that protect the soil health for future generations.",
      icon: MdOutlineAgriculture,
      color: "bg-orange-50",
      iconColor: "text-orange-600",
    },
    {
      title: "Integrity & Trust",
      desc: "Providing transparent data and honest solutions to build lifelong relationships with the farming community.",
      icon: FaHandshake,
      color: "bg-purple-50",
      iconColor: "text-purple-600",
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[450px] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000"
          style={{ backgroundImage: "url('/images/wheatcrop.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#113322] to-transparent opacity-90" />
        <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-green-400 font-semibold uppercase tracking-widest text-sm mb-4 block underline">
              Our Legacy
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
              Rooted in <span className="text-green-400">Excellence</span>,<br />
              Growing for India
            </h1>
     
          </motion.div>
        </div>
      </section>

      {/* Intro Section - Who We Are */}
      <section id="who-we-are" className="py-24 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="relative"
        >
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-green-50 rounded-full blur-3xl" />
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-snug">
            Transforming Agriculture through <span className="text-[#31885e]">R&D & Innovation</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-6 italic border-l-4 border-green-500 pl-6">
            "Hygenix CropCare is not just a seed company; we are partners in every farmer's journey towards prosperity."
          </p>
          <p className="text-lg text-gray-600 leading-relaxed mb-5">
            Hygenix CropCare is a pioneering agricultural leader committed to enhancing India's farming landscape. 
            Since our inception, we have focused on one thing: **Empowering the Farmer.** We believe that the 
            foundation of a self-reliant India lies in its soil and the hands that tend to it.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            We blend world-class research-driven approaches with traditional farmer-centric values. 
            Our seeds are designed to thrive in diverse Indian climates, providing resilience against 
            droughts, pests, and soil variations.
          </p>
          <div className="flex gap-10 items-center">
             <div className="flex flex-col">
                <span className="text-3xl font-bold text-[#31885e]">ISO 9001</span>
                <span className="text-sm text-gray-500">Certified Quality</span>
             </div>
             <div className="flex flex-col">
                <span className="text-3xl font-bold text-[#31885e]">100%</span>
                <span className="text-sm text-gray-500">Hybrid Varieties</span>
             </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative h-[550px]"
        >
          <div className="absolute inset-0 border-2 border-[#31885e] translate-x-4 translate-y-4 rounded-3xl -z-10" />
          <img 
            src="/images/about-mission.png" 
            alt="Farming Success" 
            className="w-full h-full object-cover rounded-3xl shadow-2xl"
          />
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-50 py-20">
         <div className="max-w-7xl mx-auto px-6">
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
               className="grid grid-cols-2 lg:grid-cols-4 gap-8"
            >
               {stats.map((stat, idx) => (
                 <motion.div
                    key={idx}
                    variants={{
                      hidden: { opacity: 0, y: 30 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                    }}
                    whileHover={{ scale: 1.05, translateY: -10 }}
                    className="bg-white p-8 rounded-2xl shadow-sm text-center transition-all duration-300"
                 >
                    <div className="bg-green-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-[#31885e]">
                       <stat.icon size={30} />
                    </div>
                    <h3 className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</h3>
                    <p className="text-gray-500 font-medium">{stat.label}</p>
                 </motion.div>
               ))}
            </motion.div>
         </div>
      </section>

      {/* Mission & Purpose */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
               <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Purpose & Mission</h2>
               <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  To provide Indian farmers with innovative and sustainable agricultural solutions 
                  that improve crop yield, profitability, and environmental stewardship.
               </p>
               <div className="space-y-6">
                  <div className="flex gap-4">
                     <div className="shrink-0 h-12 w-12 bg-[#31885e] text-white flex items-center justify-center rounded-lg">
                        <FaCertificate />
                     </div>
                     <div>
                        <h4 className="font-bold text-gray-900 mb-1">Advanced Genetics</h4>
                        <p className="text-gray-600">Developing high-yielding seeds tailored for Indian soil.</p>
                     </div>
                  </div>
                  <div className="flex gap-4">
                     <div className="shrink-0 h-12 w-12 bg-[#31885e] text-white flex items-center justify-center rounded-lg">
                        <MdOutlineAgriculture size={22} />
                     </div>
                     <div>
                        <h4 className="font-bold text-gray-900 mb-1">Crop Protection</h4>
                        <p className="text-gray-600">Integrated pest management solutions for healthier grows.</p>
                     </div>
                  </div>
               </div>
            </div>
            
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
               className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
               {values.map((v, i) => (
                 <motion.div
                    key={i}
                    variants={{
                      hidden: { opacity: 0, y: 30 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                    }}
                    whileHover={{ scale: 1.05, translateY: -10 }}
                    className={`p-8 rounded-3xl ${v.color} transition-all duration-300 hover:shadow-lg`}
                 >
                    <div className={`${v.iconColor} mb-6`}>
                       <v.icon size={45} />
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-3">{v.title}</h4>
                    <p className="text-gray-600 leading-relaxed text-sm">
                       {v.desc}
                    </p>
                 </motion.div>
               ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <motion.section 
         initial={{ opacity: 0, y: 50 }}
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: true }}
         className="py-20 max-w-7xl mx-auto px-6"
      >
         <div className="bg-[#113322] rounded-[3rem] p-10 md:p-20 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full -mr-20 -mt-20 blur-3xl" />
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">Ready to grow together?</h2>
            <p className="text-green-200 text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
               Contact our agricultural experts today and take the first step towards a bountiful harvest.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
               <a href="/contact" className="bg-green-500 hover:bg-green-600 text-white px-10 py-4 rounded-2xl font-bold transition flex items-center gap-2">
                  Contact Us <FaArrowRight />
               </a>
               <a href="/seeds" className="bg-white/10 hover:bg-white/20 text-white px-10 py-4 rounded-2xl font-bold backdrop-blur-md border border-white/20 transition">
                  Browse Products
               </a>
            </div>
         </div>
      </motion.section>
    </div>
  );
};

export default About;
