import React from 'react';
import { motion } from 'framer-motion';

const CookiePolicy = () => {
  const sections = [
    {
      title: 'What Are Cookies',
      content: [
        'Cookies are small text files stored on your device by your web browser when you visit websites.',
        'They help websites remember information about your visit, which can improve your browsing experience.',
      ],
    },
    {
      title: 'Types of Cookies We Use',
      content: [
        'Essential Cookies: Necessary for the website to function properly.',
        'Performance Cookies: Help us understand how visitors interact with our website by collecting anonymous usage data.',
        'Functional Cookies: Enable enhanced functionality and personalization.',
        'Advertising Cookies: Used to deliver relevant ads based on your interests.',
      ],
    },
    {
      title: 'How We Use Cookies',
      content: [
        'To remember your preferences and settings.',
        'To analyze website traffic and improve our services.',
        'To personalize your experience on our website.',
        'To provide targeted advertising through third-party partners.',
      ],
    },
    {
      title: 'Managing Cookies',
      content: [
        <>
          You can control and manage cookies through your browser settings. To learn more about managing cookies, visit{' '}
          <a
            href="https://www.aboutcookies.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#31885E] underline hover:text-[#31885E] transition-colors duration-200"
          >
            aboutcookies.org
          </a>.
        </>,
      ],
    },
    {
      title: 'Contact Us',
      content: [
        <>
          If you have questions or concerns about our use of cookies, please contact us at{' '}
          <a
            href="mailto:support@hygenixcropcare.com"
            className="text-[#31885E] underline hover:text-[#31885E] transition-colors duration-200"
          >
            support@hygenixcropcare.com
          </a>.
        </>,
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Hero Section with Background Image and fade-in animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative h-72 md:h-96 w-full bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('/images/wheatcrop.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30 z-10"></div>
        <div className="relative z-20 text-center px-6">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-wide text-white">
            Cookie Policy
          </h1>
          <p className="mt-3 text-lg md:text-xl text-[#0d738d]">
            <a href="/" className="hover:underline hover:text-[#31885e]">Home</a> / Cookie Policy
          </p>
        </div>
      </motion.div>

      {/* Main content container */}
      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Intro */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-12">
          <p className="text-lg sm:text-xl leading-relaxed max-w-3xl mx-auto text-center">
            At <strong className="text-[#31885E]">Hygenix CropCare</strong>, we use cookies to enhance your browsing experience,
            analyze site traffic, and deliver personalized content. This Cookie Policy explains what cookies are,
            how we use them, and your choices regarding cookies.
          </p>
        </section>

        {/* Sections */}
        {sections.map(({ title, content }) => (
          <section
            key={title}
            className="bg-white rounded-lg shadow-md p-8 mb-10 border border-gray-200"
          >
            <h2 className="text-2xl font-semibold mb-5 border-l-4 border-[#31885E] pl-4 text-[#31885E]">{title}</h2>
            {content.length > 1 ? (
              <ul className="list-disc list-inside space-y-3 text-gray-800">
                {content.map((point, idx) => (
                  <li key={idx} className="leading-relaxed">{point}</li>
                ))}
              </ul>
            ) : (
              <p className="leading-relaxed text-gray-800">{content[0]}</p>
            )}
          </section>
        ))}
      </main>
    </div>
  );
};

export default CookiePolicy;
