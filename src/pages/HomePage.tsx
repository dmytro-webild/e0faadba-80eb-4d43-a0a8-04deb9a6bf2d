import React from 'react';
import HeroSection from './HomePage/sections/Hero';
import ServicesSection from './HomePage/sections/Services';
import MenuSection from './HomePage/sections/Menu';
import MetricsSection from './HomePage/sections/Metrics';
import TestimonialsSection from './HomePage/sections/Testimonials';
import FaqSection from './HomePage/sections/Faq';
import PartnersSection from './HomePage/sections/Partners';
import ContactSection from './HomePage/sections/Contact';

export default function HomePage(): React.JSX.Element {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <MenuSection />
      <MetricsSection />
      <TestimonialsSection />
      <FaqSection />
      <PartnersSection />
      <ContactSection />
    </>
  );
}