import React from 'react';
import { motion } from 'framer-motion';

const TermsOfUse = () => {
  const sections = [
    {
      title: 'Acceptance of Terms',
      content: [
        'By accessing and using the Hygenix CropCare website and services, you agree to comply with and be bound by these Terms of Use.',
        'If you do not agree with any part of these terms, please do not use our website or services.',
      ],
    },
    {
      title: 'Use of Our Services',
      content: [
        'You agree to use our services only for lawful purposes and in a way that does not infringe the rights of others or restrict their use and enjoyment.',
        'You must not use our services to upload, post, or transmit any harmful, illegal, or offensive content.',
      ],
    },
    {
      title: 'Intellectual Property',
      content: [
        'All content on this website, including text, graphics, logos, images, and software, is the property of Hygenix CropCare or its licensors and is protected by intellectual property laws.',
        'You may not reproduce, distribute, or create derivative works without our explicit permission.',
      ],
    },
    {
      title: 'Limitation of Liability',
      content: [
        'Hygenix CropCare is not liable for any direct, indirect, incidental, consequential, or punitive damages arising from your use of our website or services.',
        'We provide our services "as is" without any warranties or guarantees.',
      ],
    },
    {
      title: 'Changes to Terms',
      content: [
        'We reserve the right to update or modify these Terms of Use at any time without prior notice.',
        'Your continued use of the website after any changes constitutes acceptance of the new terms.',
      ],
    },
    {
      title: 'Governing Law',
      content: [
        'These Terms of Use are governed by and construed in accordance with the laws of the jurisdiction where Hygenix CropCare operates.',
      ],
    },
    {
      title: 'Contact Us',
      content: [
        <>
          If you have any questions about these Terms of Use, please contact us at{' '}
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
            Terms of Use
          </h1>
          <p className="mt-3 text-lg md:text-xl text-[#0d738d]">
            <a href="/" className="hover:underline hover:text-[#31885e]">Home</a> / Terms of Use
          </p>
        </div>
      </motion.div>

      {/* Main content container */}
      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Intro */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-12">
          <p className="text-lg sm:text-xl leading-relaxed max-w-3xl mx-auto text-center">
            Welcome to <strong className="text-[#31885E]">Hygenix CropCare</strong>. Please read these Terms of Use carefully before using our website and services.
            By accessing or using our platform, you agree to be bound by these terms.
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

export default TermsOfUse;
