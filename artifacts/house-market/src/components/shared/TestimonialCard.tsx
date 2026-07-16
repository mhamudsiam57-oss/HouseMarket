import React from 'react';
import { Testimonial } from '@/data';
import { motion } from 'framer-motion';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <motion.div 
      className="bg-white border border-gray-100 rounded-3xl p-8 min-w-[350px] max-w-[400px] flex flex-col justify-between shadow-sm"
      whileHover={{ y: -5, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)" }}
    >
      <p className="text-xl font-bold mb-8 leading-relaxed text-gray-900">
        "{testimonial.quote}"
      </p>
      
      <div className="flex items-center gap-4">
        <img 
          src={testimonial.avatar} 
          alt={testimonial.name} 
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
          <p className="text-sm text-gray-500">{testimonial.location}</p>
        </div>
      </div>
    </motion.div>
  );
}