import React from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Home, DollarSign } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="pt-32 pb-12 px-4 sm:px-6 md:px-12 max-w-[1440px] mx-auto">
      <div className="relative rounded-[2.5rem] overflow-hidden h-[85vh] min-h-[600px] shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
        <img
          src="https://images.unsplash.com/photo-1449844908441-8829872d2607?w=1800&q=90"
          alt="Luxury home exterior"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

        <div className="relative h-full flex flex-col justify-center px-8 md:px-16 lg:px-24 max-w-4xl z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-2 px-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-semibold text-sm mb-6 uppercase tracking-wider">
              <span className="text-[#c9a84c] mr-2">✦</span> Premium Real Estate
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[1.1] mb-6 tracking-tight">
              Find Your <br />
              Dream Home <br />
              <span className="text-[#c9a84c]">in Paradise.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-xl mb-10 font-medium leading-relaxed">
              Discover exclusive properties, expert agents, and a seamless buying experience tailored just for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#properties"
                className="bg-[#c9a84c] text-white px-8 py-4 rounded-full font-bold text-center hover:bg-[#b09038] transition-colors"
              >
                Browse Properties
              </a>
              <a
                href="#contact"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-center hover:bg-white hover:text-black transition-colors"
              >
                Schedule a Tour
              </a>
            </div>
          </motion.div>
        </div>

        {/* Floating Stats Card */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="absolute top-16 right-8 md:right-16 bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-3xl hidden lg:block"
        >
          <div className="flex flex-col gap-6">
            <div>
              <div className="text-3xl font-black text-white">1,200+</div>
              <div className="text-white/70 text-sm font-medium">Happy Clients</div>
            </div>
            <div className="h-px w-full bg-white/20" />
            <div>
              <div className="text-3xl font-black text-white">500+</div>
              <div className="text-white/70 text-sm font-medium">Properties</div>
            </div>
            <div className="h-px w-full bg-white/20" />
            <div>
              <div className="text-3xl font-black text-[#c9a84c]">15+</div>
              <div className="text-white/70 text-sm font-medium">Cities</div>
            </div>
          </div>
        </motion.div>

        {/* Search Bar Pill */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="absolute bottom-8 left-8 right-8 md:left-1/2 md:right-auto md:-translate-x-1/2 bg-white rounded-full p-2 shadow-2xl flex flex-col md:flex-row items-center gap-2 md:gap-4 w-[calc(100%-4rem)] md:w-auto md:min-w-[800px]"
        >
          <div className="flex-1 flex items-center gap-3 px-4 py-3 md:py-0 md:border-r border-gray-200 w-full md:w-auto">
            <Search className="text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search properties..."
              className="w-full outline-none font-medium placeholder:text-gray-400"
            />
          </div>
          <div className="flex-1 flex items-center gap-3 px-4 py-3 md:py-0 md:border-r border-gray-200 w-full md:w-auto">
            <MapPin className="text-gray-400 w-5 h-5" />
            <select className="w-full outline-none font-medium bg-transparent appearance-none cursor-pointer">
              <option>All Locations</option>
              <option>New York</option>
              <option>Los Angeles</option>
              <option>Miami</option>
            </select>
          </div>
          <div className="flex-1 flex items-center gap-3 px-4 py-3 md:py-0 w-full md:w-auto">
            <DollarSign className="text-gray-400 w-5 h-5" />
            <select className="w-full outline-none font-medium bg-transparent appearance-none cursor-pointer">
              <option>Any Price</option>
              <option>$500k - $1M</option>
              <option>$1M - $3M</option>
              <option>$3M+</option>
            </select>
          </div>
          <button className="bg-[#111] text-white px-8 py-4 rounded-full font-bold hover:bg-[#333] transition-colors w-full md:w-auto">
            Search
          </button>
        </motion.div>
      </div>
    </section>
  );
}
