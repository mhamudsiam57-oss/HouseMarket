import React from 'react';
import { motion } from 'framer-motion';
import { Search, Home, Key } from 'lucide-react';

const steps = [
  {
    num: "1",
    icon: Search,
    title: "Find Your Perfect Home",
    desc: "Browse our exclusive collection of premium properties tailored to your lifestyle."
  },
  {
    num: "2",
    icon: Home,
    title: "Tour & Evaluate",
    desc: "Schedule private tours and evaluate properties with our expert agents."
  },
  {
    num: "3",
    icon: Key,
    title: "Close the Deal",
    desc: "Experience a seamless closing process and get the keys to your new home."
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-4 sm:px-6 md:px-12 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black mb-6 tracking-tight"
          >
            Find Your Perfect Home in <br className="hidden md:block"/> 3 Simple Steps
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-[4.5rem] left-1/6 right-1/6 h-0.5 bg-gray-200 -z-10" />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="flex flex-col items-center text-center relative"
              >
                <div className="w-12 h-12 rounded-full bg-[#111] text-white flex items-center justify-center font-bold text-lg mb-4 shadow-xl ring-8 ring-gray-50">
                  {step.num}
                </div>
                <div className="w-24 h-24 bg-white rounded-[2rem] shadow-sm flex items-center justify-center mb-6">
                  <Icon className="w-10 h-10 text-[#c9a84c]" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-500 font-medium leading-relaxed max-w-sm">
                  {step.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
