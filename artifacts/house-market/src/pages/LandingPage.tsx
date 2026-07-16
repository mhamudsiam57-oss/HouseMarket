import React from 'react';
import Navbar from '@/components/sections/Navbar';
import Hero from '@/components/sections/Hero';
import FeaturedCities from '@/components/sections/FeaturedCities';
import HowItWorks from '@/components/sections/HowItWorks';
import PropertyCategories from '@/components/sections/PropertyCategories';
import FeaturedProperties from '@/components/sections/FeaturedProperties';
import Stats from '@/components/sections/Stats';
import LuxuryCollection from '@/components/sections/LuxuryCollection';
import FeaturedAgents from '@/components/sections/FeaturedAgents';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import Services from '@/components/sections/Services';
import Testimonials from '@/components/sections/Testimonials';
import Blog from '@/components/sections/Blog';
import MortgageCalculator from '@/components/sections/MortgageCalculator';
import FAQ from '@/components/sections/FAQ';
import Contact from '@/components/sections/Contact';
import Newsletter from '@/components/sections/Newsletter';
import Footer from '@/components/sections/Footer';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-[#111111] overflow-x-hidden font-sans">
      <Navbar />
      <Hero />
      <FeaturedCities />
      <HowItWorks />
      <PropertyCategories />
      <FeaturedProperties />
      <Stats />
      <LuxuryCollection />
      <FeaturedAgents />
      <WhyChooseUs />
      <Services />
      <Testimonials />
      <Blog />
      <MortgageCalculator />
      <FAQ />
      <Contact />
      <Newsletter />
      <Footer />
    </div>
  );
}
