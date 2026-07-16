import React from 'react';
import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { Heart, Home, Star, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* Stats section (Hero) */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">About our real estate firm</h1>
                <p className="text-gray-500 text-lg mb-8 leading-relaxed max-w-xl">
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

        {/* Values section */}
        <section className="py-32 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-4xl font-bold mb-6">The values that drive everything we do</h2>
              <p className="text-gray-500 text-lg">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { icon: <Heart className="w-8 h-8" />, title: "Passion", desc: "We are deeply passionate about helping people find their perfect space and building lasting relationships." },
                { icon: <Home className="w-8 h-8" />, title: "Comfort", desc: "Every property we represent is vetted for its ability to provide true comfort and peace of mind." },
                { icon: <Star className="w-8 h-8" />, title: "Quality", desc: "We never compromise on the quality of our service or the properties in our exclusive portfolio." },
                { icon: <Zap className="w-8 h-8" />, title: "Innovation", desc: "We leverage the latest technology to make the buying and selling process as seamless as possible." }
              ].map((value, idx) => (
                <motion.div 
                  key={idx}
                  className="bg-white p-10 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center text-primary mb-2">
                    {value.icon}
                  </div>
                  <h3 className="text-2xl font-bold">{value.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{value.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;