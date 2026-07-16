import React, { useState } from 'react';
import { Search, MapPin, Home, Tag, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

export function SearchBar() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleDropdown = (id: string) => {
    setActiveDropdown(activeDropdown === id ? null : id);
  };

  return (
    <div className="bg-white rounded-full p-2.5 shadow-xl flex flex-col md:flex-row items-center gap-2 max-w-5xl mx-auto w-full relative z-10">
      <div className="flex-1 flex items-center gap-3 px-4 w-full md:w-auto border-b md:border-b-0 md:border-r border-gray-100 pb-3 md:pb-0">
        <Search className="w-5 h-5 text-gray-400" />
        <input 
          type="text" 
          placeholder="Search for properties" 
          className="w-full bg-transparent border-none focus:ring-0 outline-none text-gray-800 font-medium placeholder:text-gray-400"
        />
      </div>

      <div className="flex-1 flex items-center justify-between px-2 w-full md:w-auto relative">
        <button 
          onClick={() => toggleDropdown('location')}
          className="flex-1 flex items-center justify-between px-3 py-2 hover:bg-gray-50 rounded-xl transition-colors"
        >
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gray-400" />
            <span className="font-medium text-sm text-gray-600">Location</span>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </button>
        {activeDropdown === 'location' && (
          <div className="absolute top-full left-0 mt-4 w-full bg-white rounded-2xl shadow-xl border border-gray-100 p-2 z-50">
            {['Los Angeles', 'San Francisco', 'New York', 'Seattle', 'Austin'].map(city => (
              <div key={city} className="px-4 py-2 hover:bg-gray-50 rounded-lg cursor-pointer text-sm font-medium">{city}</div>
            ))}
          </div>
        )}
      </div>

      <div className="w-px h-8 bg-gray-100 hidden md:block"></div>

      <div className="flex-1 flex items-center justify-between px-2 w-full md:w-auto relative">
        <button 
          onClick={() => toggleDropdown('property')}
          className="flex-1 flex items-center justify-between px-3 py-2 hover:bg-gray-50 rounded-xl transition-colors"
        >
          <div className="flex items-center gap-2">
            <Home className="w-4 h-4 text-gray-400" />
            <span className="font-medium text-sm text-gray-600">Property</span>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </button>
        {activeDropdown === 'property' && (
          <div className="absolute top-full left-0 mt-4 w-full bg-white rounded-2xl shadow-xl border border-gray-100 p-2 z-50">
            {['House', 'Apartment', 'Loft', 'Villa'].map(type => (
              <div key={type} className="px-4 py-2 hover:bg-gray-50 rounded-lg cursor-pointer text-sm font-medium">{type}</div>
            ))}
          </div>
        )}
      </div>

      <div className="w-px h-8 bg-gray-100 hidden md:block"></div>

      <div className="flex-1 flex items-center justify-between px-2 w-full md:w-auto relative">
        <button 
          onClick={() => toggleDropdown('type')}
          className="flex-1 flex items-center justify-between px-3 py-2 hover:bg-gray-50 rounded-xl transition-colors"
        >
          <div className="flex items-center gap-2">
            <Tag className="w-4 h-4 text-gray-400" />
            <span className="font-medium text-sm text-gray-600">Type</span>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </button>
        {activeDropdown === 'type' && (
          <div className="absolute top-full left-0 mt-4 w-full bg-white rounded-2xl shadow-xl border border-gray-100 p-2 z-50">
            {['For sale', 'For rent'].map(type => (
              <div key={type} className="px-4 py-2 hover:bg-gray-50 rounded-lg cursor-pointer text-sm font-medium">{type}</div>
            ))}
          </div>
        )}
      </div>

      <button className="w-full md:w-auto bg-primary text-primary-foreground px-8 py-3.5 rounded-full font-medium hover:bg-primary/90 transition-colors mt-2 md:mt-0 flex items-center justify-center">
        Search
      </button>
    </div>
  );
}