import React from 'react';
import HeroSection from './HomePage/sections/Hero';
import MenuSection from './HomePage/sections/Menu';
import ServicesSection from './HomePage/sections/Services';
import MetricsSection from './HomePage/sections/Metrics';
import TestimonialsSection from './HomePage/sections/Testimonials';
import FaqSection from './HomePage/sections/Faq';
import PartnersSection from './HomePage/sections/Partners';
import ContactSection from './HomePage/sections/Contact';


import LunchSection from './HomePage/sections/Lunch';
import SelectionSection from './HomePage/sections/Selection';export default function HomePage(): React.JSX.Element {
  return (
    <>
      <HeroSection />
      <MenuSection />
      <LunchSection />
      <SelectionSection />
      <ServicesSection />
      <MetricsSection />
      <TestimonialsSection />
      <FaqSection />
      <PartnersSection />
      <ContactSection />
    </>
  );
}