import React from 'react';
import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { SearchBar } from '@/components/shared/SearchBar';
import { PropertyCard } from '@/components/shared/PropertyCard';
import { TestimonialCard } from '@/components/shared/TestimonialCard';
import { properties, testimonials } from '@/data';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="relative rounded-[2rem] overflow-hidden h-[600px]">
            <img 
              src="https://images.unsplash.com/photo-1449844908441-8829872d2607?w=1600&q=80" 
              alt="Hero modern house" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>
            
            <div className="relative h-full flex flex-col justify-center px-8 md:px-16 max-w-3xl">
              <motion.h1 
                className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                Find the next relaxing home for your family
              </motion.h1>
              <motion.p 
                className="text-lg text-white/90 mb-12 max-w-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.
              </motion.p>
            </div>

            <div className="absolute bottom-8 left-0 right-0 px-8">
              <SearchBar />
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Find your perfect home as easy as 1, 2, 3</h2>
          <p className="text-gray-500 mb-16 max-w-2xl mx-auto">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { num: "1", title: "Browse listings", desc: "Explore our extensive collection of premium properties tailored to your lifestyle." },
              { num: "2", title: "Find your match", desc: "Connect with our expert agents who will guide you to your perfect home." },
              { num: "3", title: "Move in", desc: "Experience a seamless closing process and start your next chapter." }
            ].map((step, i) => (
              <motion.div 
                key={step.num}
                className="flex flex-col items-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-2xl font-bold mb-6">
                  {step.num}
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-500">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Featured properties */}
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl font-bold mb-4">Our featured properties</h2>
                <p className="text-gray-500 max-w-xl">Discover our hand-picked selection of premium real estate opportunities.</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {properties.slice(0, 4).map(property => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
            <h2 className="text-3xl font-bold mb-4">What our clients say</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Hear from people who have found their dream homes with HouseMarket.</p>
          </div>
          
          <div className="flex gap-6 overflow-x-auto px-4 sm:px-6 lg:px-8 pb-8 snap-x snap-mandatory hide-scrollbar">
            {testimonials.map(testimonial => (
              <div className="snap-center" key={testimonial.id}>
                <TestimonialCard testimonial={testimonial} />
              </div>
            ))}
          </div>
        </section>

        {/* About section */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative rounded-[2rem] overflow-hidden aspect-square">
              <img 
                src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=1000&q=80" 
                alt="House in forest" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col items-start gap-6">
              <div className="bg-gray-100 rounded-full px-4 py-2 flex items-center gap-2 text-sm font-semibold">
                <span className="text-yellow-500">★★★★★</span>
                1,200+ five star reviews
              </div>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">Find the dream home you are looking for</h2>
              <p className="text-gray-500 text-lg leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.
              </p>
              <button className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold hover:bg-primary/90 transition-colors mt-4">
                Start exploring
              </button>
            </div>
          </div>
        </section>

        {/* Stats section */}
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-bold mb-6">About our real estate firm</h2>
                <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare.
                </p>
                <button className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold hover:bg-primary/90 transition-colors mb-12">
                  Start exploring
                </button>
                
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <div className="text-4xl font-bold mb-2">200+</div>
                    <div className="font-semibold mb-2">Homes purchased</div>
                    <p className="text-gray-500 text-sm">Lorem ipsum dolor sit amet consectetur adipiscing elit.</p>
                  </div>
                  <div>
                    <div className="text-4xl font-bold mb-2">10k+</div>
                    <div className="font-semibold mb-2">Published properties</div>
                    <p className="text-gray-500 text-sm">Lorem ipsum dolor sit amet consectetur adipiscing elit.</p>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 rounded-[2rem] overflow-hidden h-64">
                  <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80" alt="House 1" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-[2rem] overflow-hidden h-64">
                  <img src="https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=600&q=80" alt="House 2" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-[2rem] overflow-hidden h-64">
                  <img src="https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=600&q=80" alt="House 3" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;