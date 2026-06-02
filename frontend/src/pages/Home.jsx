import React from 'react';
import FeaturesSection from '../component/user/FeaturesSection';
import WhyChooseUs from '../component/user/WhyChooseUs';
import HowItWorks from '../component/user/HowItWorks';
import Testimonials from '../component/user/Testimonials';
import CallToAction from '../component/user/CallToAction';
import HygenixCropCareSimple from '../component/user/HygenixCropCareSection';
import HeroSlider from '../component/user/ImageSlider';
import FAQSection from '../component/user/FAQSection';
import NewsletterSignup from '../component/user/NewsletterSignup';
import OurProducts from '../component/user/OurProducts';





const HomePage = () => (
  <>
    <HeroSlider />
    <FeaturesSection />
    <OurProducts/>
    <HygenixCropCareSimple/>
    <WhyChooseUs />
    <HowItWorks />
    <Testimonials />
    <FAQSection/>
    <CallToAction />
    <NewsletterSignup/>
   
  </>
);

export default HomePage;
