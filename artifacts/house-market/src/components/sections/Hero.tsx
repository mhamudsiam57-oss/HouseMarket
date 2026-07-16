import React from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, DollarSign } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="pt-20 md:pt-28 px-4 sm:px-6 md:px-12 max-w-[1440px] mx-auto pb-0">
      {/* Hero Card */}
      <div className="relative rounded-[2rem] md:rounded-[2.5rem] overflow-hidden h-[60vh] sm:h-[70vh] md:h-[80vh] shadow-[0_20px_60px_rgba(0,0,0,0.1)]">
        <img
          src="https://images.unsplash.com/photo-1449844908441-8829872d2607?w=1800&q=90"
          alt="Luxury home exterior"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />

        {/* Content */}
        <div className="relative h-full flex flex-col justify-center px-6 sm:px-10 md:px-16 lg:px-24 z-10 pb-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-semibold text-xs sm:text-sm mb-4 md:mb-6 uppercase tracking-wider">
              <span className="text-[#c9a84c] mr-2">✦</span> Premium Real Estate
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-black text-white leading-[1.05] mb-4 md:mb-6 tracking-tight">
              Find Your <br />
              Dream Home <br />
              <span className="text-[#c9a84c]">in Paradise.</span>
            </h1>
            <p className="text-sm sm:text-base md:text-xl text-white/80 max-w-xs sm:max-w-sm md:max-w-xl mb-6 md:mb-10 font-medium leading-relaxed">
              Discover exclusive properties, expert agents, and a seamless buying experience tailored just for you.
            </p>
            <div className="flex flex-col xs:flex-row sm:flex-row gap-3">
              <a
                href="#properties"
                className="bg-[#c9a84c] text-white px-5 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-sm sm:text-base text-center hover:bg-[#b09038] transition-colors"
              >
                Browse Properties
              </a>
              <a
                href="#contact"
                className="bg-transparent border-2 border-white text-white px-5 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-sm sm:text-base text-center hover:bg-white hover:text-black transition-colors"
              >
                Schedule Tour
              </a>
            </div>
          </motion.div>
        </div>

        {/* Floating Stats Card — desktop only */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="absolute top-12 right-6 md:right-16 bg-white/10 backdrop-blur-md border border-white/20 p-4 md:p-6 rounded-2xl md:rounded-3xl hidden md:block"
        >
          <div className="flex flex-col gap-4 md:gap-6">
            <div>
              <div className="text-2xl md:text-3xl font-black text-white">1,200+</div>
              <div className="text-white/70 text-xs md:text-sm font-medium">Happy Clients</div>
            </div>
            <div className="h-px w-full bg-white/20" />
            <div>
              <div className="text-2xl md:text-3xl font-black text-white">500+</div>
              <div className="text-white/70 text-xs md:text-sm font-medium">Properties</div>
            </div>
            <div className="h-px w-full bg-white/20" />
            <div>
              <div className="text-2xl md:text-3xl font-black text-[#c9a84c]">15+</div>
              <div className="text-white/70 text-xs md:text-sm font-medium">Cities</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Search Bar — BELOW hero card, overlaps bottom on desktop */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="relative z-20 mx-2 sm:mx-4 md:mx-16 -mt-0 md:-mt-10 mt-4"
      >
        <div className="bg-white rounded-2xl md:rounded-full shadow-[0_20px_60px_rgba(0,0,0,0.15)] border border-gray-100 p-3 md:p-2 flex flex-col md:flex-row items-stretch md:items-center gap-2 md:gap-0">
          {/* Search input */}
          <div className="flex items-center gap-3 px-4 py-3 md:py-2 md:flex-1 md:border-r border-gray-200">
            <Search className="text-gray-400 w-5 h-5 shrink-0" />
            <input
              type="text"
              placeholder="Search properties..."
              className="w-full outline-none font-medium placeholder:text-gray-400 text-sm md:text-base bg-transparent"
            />
          </div>
          {/* Location */}
          <div className="flex items-center gap-3 px-4 py-3 md:py-2 md:flex-1 md:border-r border-gray-200 border-t md:border-t-0 border-gray-100">
            <MapPin className="text-gray-400 w-5 h-5 shrink-0" />
            <select className="w-full outline-none font-medium bg-transparent appearance-none cursor-pointer text-sm md:text-base text-gray-700">
              <option>All Locations</option>
              <option>New York</option>
              <option>Los Angeles</option>
              <option>Miami</option>
              <option>San Francisco</option>
            </select>
          </div>
          {/* Price */}
          <div className="flex items-center gap-3 px-4 py-3 md:py-2 md:flex-1 border-t md:border-t-0 border-gray-100">
            <DollarSign className="text-gray-400 w-5 h-5 shrink-0" />
            <select className="w-full outline-none font-medium bg-transparent appearance-none cursor-pointer text-sm md:text-base text-gray-700">
              <option>Any Price</option>
              <option>$500k - $1M</option>
              <option>$1M - $3M</option>
              <option>$3M+</option>
            </select>
          </div>
          {/* Button */}
          <div className="px-2 pt-1 md:pt-0">
            <button className="w-full md:w-auto bg-[#111] text-white px-8 py-3.5 rounded-xl md:rounded-full font-bold hover:bg-[#333] transition-colors text-sm md:text-base">
              Search
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
