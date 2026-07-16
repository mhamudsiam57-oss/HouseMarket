import React from 'react';
import { motion } from 'framer-motion';
import { testimonials } from '@/data';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-32 bg-gray-50 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 mb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm text-sm font-bold border border-gray-100 mb-6">
          <span className="text-yellow-400 text-lg">★</span>
          Rated 4.9/5 from 1,200+ reviews
        </div>
        <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">What Our Clients Say</h2>
      </div>

      <div className="flex gap-6 overflow-x-auto px-4 sm:px-6 md:px-12 pb-12 snap-x snap-mandatory hide-scrollbar" style={{ scrollbarWidth: 'none' }}>
        {[...testimonials, ...testimonials].map((test, i) => (
          <motion.div
            key={test.id + i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="snap-center min-w-[320px] md:min-w-[450px] bg-white p-10 rounded-[2.5rem] shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-gray-100 flex flex-col justify-between"
          >
            <div>
              <div className="flex gap-1 text-yellow-400 mb-6">
                {[...Array(5)].map((_, idx) => (
                  <svg key={idx} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                ))}
              </div>
              <p className="text-xl font-bold leading-relaxed mb-8">"{test.quote}"</p>
            </div>
            
            <div className="flex items-center gap-4 border-t border-gray-100 pt-6">
              <img src={test.avatar} alt={test.name} className="w-14 h-14 rounded-full object-cover" />
              <div>
                <h4 className="font-bold text-gray-900">{test.name}</h4>
                <p className="text-sm font-medium text-gray-500">{test.location}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
