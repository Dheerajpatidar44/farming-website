import React from 'react';
import { motion } from 'framer-motion';

const PrivacyPolicy = () => {
  const sections = [
    {
      title: 'Information We Collect',
      content: [
        'Personal information you provide directly (e.g., name, email address).',
        'Usage data and cookies collected automatically.',
        'Information from third-party services you connect with.',
      ],
    },
    {
      title: 'How We Use Your Information',
      content: [
        'To provide, operate, and maintain our services.',
        'To communicate with you, including marketing and updates.',
        'To improve our website and services.',
        'To comply with legal obligations.',
      ],
    },
    {
      title: 'Sharing Your Information',
      content: [
        'We do not sell your personal data. We may share your information with trusted third-party service providers who assist us in operating our website and services, subject to confidentiality agreements.',
      ],
    },
    {
      title: 'Your Rights',
      content: [
        <>
          You have the right to access, update, or delete your personal information at any time. For any privacy-related requests, please contact us at{' '}
          <a
            href="mailto:support@hygenixcropcare.com"
            className="text-[#31885E] underline hover:text-[#31885E] transition-colors duration-200"
          >
            support@hygenixcropcare.com
          </a>.
        </>,
      ],
    },
    {
      title: 'Contact Us',
      content: [
        <>
          If you have questions or concerns about this Privacy Policy, please reach out to us at{' '}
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
            Privacy Policy
          </h1>
          <p className="mt-3 text-lg md:text-xl text-[#0d738d]">
            <a href="/" className="hover:underline hover:text-[#31885e]">Home</a> / Privacy Policy
          </p>
        </div>
      </motion.div>

      {/* Main content container */}
      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Intro */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-12">
          <p className="text-lg sm:text-xl leading-relaxed max-w-3xl mx-auto text-center">
            At <strong className="text-[#31885E]">Hygenix CropCare</strong>, we deeply value your privacy and
            are committed to protecting your personal information. This Privacy Policy details how we collect, use,
            disclose, and safeguard your information when you interact with our website and services.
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

export default PrivacyPolicy;
