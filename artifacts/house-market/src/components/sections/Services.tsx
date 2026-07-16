import React from 'react';
import { motion } from 'framer-motion';
import { Home, DollarSign, Key, TrendingUp, Paintbrush, Scale, Briefcase, Users } from 'lucide-react';

const services = [
  { icon: Home, title: 'Buying Properties', desc: 'Find the perfect home that fits your lifestyle and budget.' },
  { icon: DollarSign, title: 'Selling Properties', desc: 'Get the best market value for your home with our marketing.' },
  { icon: Key, title: 'Renting', desc: 'Discover premium rental properties in top neighborhoods.' },
  { icon: TrendingUp, title: 'Investment', desc: 'Expert advice on lucrative real estate investment opportunities.' },
  { icon: Paintbrush, title: 'Interior Design', desc: 'Transform your space with our partnered design experts.' },
  { icon: Scale, title: 'Legal Support', desc: 'Smooth contract handling and legal consultation.' },
  { icon: Briefcase, title: 'Property Management', desc: 'Hassle-free management for your rental properties.' },
  { icon: Users, title: 'Consultancy', desc: 'Strategic advice tailored to your real estate goals.' },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-4 sm:px-6 md:px-12 bg-[#111] text-white">
      <div className="max-w-[1440px] mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight text-white">Our Premium Services</h2>
          <p className="text-white/60 font-medium max-w-2xl mx-auto text-lg">
            Comprehensive real estate solutions designed to meet all your property needs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((srv, i) => {
            const Icon = srv.icon;
            return (
              <motion.div
                key={srv.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group p-8 rounded-[2rem] bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#c9a84c] transition-all duration-300 cursor-pointer"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mb-6 group-hover:bg-[#c9a84c] transition-colors">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{srv.title}</h3>
                <p className="text-white/60 text-sm font-medium leading-relaxed">{srv.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
