import React from 'react';
import { motion } from 'framer-motion';
import { Home, Building2, Palmtree, Store, ArrowRight } from 'lucide-react';

const categories = [
  { icon: Home, name: 'Houses', count: '320 Properties', color: 'bg-blue-50/50', iconColor: 'text-blue-500' },
  { icon: Building2, name: 'Apartments', count: '150 Properties', color: 'bg-orange-50/50', iconColor: 'text-orange-500' },
  { icon: Palmtree, name: 'Villas', count: '84 Properties', color: 'bg-green-50/50', iconColor: 'text-green-500' },
  { icon: Store, name: 'Commercial', count: '45 Properties', color: 'bg-purple-50/50', iconColor: 'text-purple-500' },
];

export default function PropertyCategories() {
  return (
    <section id="categories" className="py-24 px-4 sm:px-6 md:px-12 max-w-[1440px] mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">Browse by Property Type</h2>
        <p className="text-gray-500 font-medium max-w-2xl mx-auto text-lg">
          Find exactly what you're looking for, from cozy apartments to expansive luxury villas.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat, index) => {
          const Icon = cat.icon;
          return (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group cursor-pointer rounded-[2rem] p-8 border border-gray-100 hover:shadow-[0_20px_60px_rgba(0,0,0,0.06)] hover:-translate-y-2 transition-all duration-300 ${cat.color}`}
            >
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6">
                <Icon className={`w-8 h-8 ${cat.iconColor}`} />
              </div>
              <h3 className="text-2xl font-bold mb-2">{cat.name}</h3>
              <p className="text-gray-500 font-medium mb-8">{cat.count}</p>
              
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center group-hover:bg-[#111] group-hover:text-white transition-colors shadow-sm">
                <ArrowRight className="w-5 h-5" />
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
