import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { properties } from '@/data';
import { Heart, Maximize, Bath, Bed } from 'lucide-react';

export default function FeaturedProperties() {
  const [filter, setFilter] = useState('All');

  const filteredProperties = properties.filter(p => {
    if (filter === 'All') return true;
    return p.status === filter;
  }).slice(0, 6);

  return (
    <section id="properties" className="py-24 px-4 sm:px-6 md:px-12 max-w-[1440px] mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">Featured Properties</h2>
          <p className="text-gray-500 font-medium max-w-xl text-lg">
            Discover our hand-picked selection of premium real estate opportunities.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-gray-50 p-1.5 rounded-full border border-gray-100">
          {['All', 'For sale', 'For rent'].map(tab => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                filter === tab 
                  ? 'bg-white shadow-sm text-black' 
                  : 'text-gray-500 hover:text-black'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProperties.map((property) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              key={property.id}
              className="group bg-white rounded-[2rem] overflow-hidden border border-gray-100 hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-6 left-6">
                  <div className={`px-4 py-1.5 rounded-full text-sm font-bold shadow-lg ${
                    property.status === 'For sale' ? 'bg-[#c9a84c] text-white' : 'bg-[#111] text-white'
                  }`}>
                    {property.status}
                  </div>
                </div>
                <button className="absolute top-6 right-6 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-gray-600 hover:text-red-500 hover:bg-white transition-all shadow-lg">
                  <Heart className="w-5 h-5" />
                </button>
              </div>

              <div className="p-8">
                <div className="text-3xl font-black mb-2">
                  ${property.price.toLocaleString()}
                  {property.status === 'For rent' && <span className="text-lg text-gray-500 font-medium">/mo</span>}
                </div>
                <h3 className="text-xl font-bold mb-1 truncate">{property.title}</h3>
                <p className="text-gray-500 text-sm font-medium mb-6 truncate">{property.address}, {property.city}</p>

                <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                  <div className="flex items-center gap-2 text-gray-600 font-semibold text-sm">
                    <Bed className="w-5 h-5" />
                    {property.bedrooms} Beds
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 font-semibold text-sm">
                    <Bath className="w-5 h-5" />
                    {property.bathrooms} Baths
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 font-semibold text-sm">
                    <Maximize className="w-5 h-5" />
                    {property.sqft.toLocaleString()} sqft
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-12 text-center">
        <a href="#properties" className="inline-flex items-center justify-center bg-gray-50 hover:bg-gray-100 px-8 py-4 rounded-full font-bold text-gray-900 transition-colors border border-gray-200">
          View All Properties
        </a>
      </div>
    </section>
  );
}
