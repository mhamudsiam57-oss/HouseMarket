import React from 'react';
import { motion } from 'framer-motion';

const luxuryProperties = [
  {
    id: 1,
    title: "Beverly Hills Estate",
    price: "$18,500,000",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=90",
  },
  {
    id: 2,
    title: "Malibu Oceanfront",
    price: "$24,000,000",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=90",
  },
  {
    id: 3,
    title: "Miami Penthouse",
    price: "$12,900,000",
    image: "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=1200&q=90",
  }
];

export default function LuxuryCollection() {
  return (
    <section id="luxury" className="py-16 md:py-32 px-4 sm:px-6 md:px-12 max-w-[1440px] mx-auto">
      <div className="text-center mb-20">
        <span className="inline-block py-2 px-4 rounded-full bg-gray-100 text-gray-900 font-bold text-sm mb-6 uppercase tracking-wider">
          <span className="text-[#c9a84c] mr-2">✦</span> The Signature Series
        </span>
        <h2 className="text-5xl md:text-6xl font-black mb-6 tracking-tight">Our Luxury Collection</h2>
        <p className="text-gray-500 font-medium max-w-2xl mx-auto text-xl">
          An exclusive curation of the world's most extraordinary homes.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {luxuryProperties.map((prop, i) => (
          <motion.div
            key={prop.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.2 }}
            className="group relative h-[260px] sm:h-[380px] lg:h-[600px] rounded-[2rem] lg:rounded-[2.5rem] overflow-hidden cursor-pointer"
          >
            <img 
              src={prop.image} 
              alt={prop.title} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="absolute bottom-6 left-6 right-6 lg:bottom-10 lg:left-10 lg:right-10 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-1 lg:mb-2">{prop.title}</h3>
              <p className="text-[#c9a84c] text-lg sm:text-xl lg:text-2xl font-black">{prop.price}</p>
            </div>
            
            <div className="absolute top-8 right-8 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 border border-white/30">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
