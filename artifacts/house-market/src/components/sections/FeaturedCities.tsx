import React from 'react';
import { motion } from 'framer-motion';

const cities = [
  { name: 'New York', count: '124 Properties', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&q=80' },
  { name: 'Los Angeles', count: '98 Properties', image: 'https://images.unsplash.com/photo-1515896769750-31548aa180ed?w=600&q=80' },
  { name: 'San Francisco', count: '76 Properties', image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=600&q=80' },
  { name: 'Miami', count: '156 Properties', image: 'https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?w=600&q=80' },
  { name: 'Chicago', count: '82 Properties', image: 'https://images.unsplash.com/photo-1494522855154-9297ac14b55f?w=600&q=80' },
  { name: 'Seattle', count: '64 Properties', image: 'https://images.unsplash.com/photo-1502175353174-a7a70e73b362?w=600&q=80' },
];

export default function FeaturedCities() {
  return (
    <section id="cities" className="py-24 px-4 sm:px-6 md:px-12 max-w-[1440px] mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-12 flex justify-between items-end"
      >
        <div>
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">Explore Top Cities</h2>
          <p className="text-gray-500 font-medium max-w-lg text-lg">
            Discover premium real estate in the most sought-after metropolitan areas.
          </p>
        </div>
      </motion.div>

      <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar" style={{ scrollbarWidth: 'none' }}>
        {cities.map((city, index) => (
          <motion.div
            key={city.name}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="snap-center min-w-[280px] h-[400px] relative rounded-[2rem] overflow-hidden group cursor-pointer"
          >
            <img
              src={city.image}
              alt={city.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <h3 className="text-2xl font-bold text-white mb-1">{city.name}</h3>
              <p className="text-white/80 font-medium text-sm">{city.count}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
