import React from 'react';
import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { SearchBar } from '@/components/shared/SearchBar';
import { PropertyCard } from '@/components/shared/PropertyCard';
import { properties } from '@/data';

const Properties = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[500px]">
          <img 
            src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=1600&q=80" 
            alt="Properties" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
          
          <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                Check on all properties we have available
              </h1>
              <p className="text-lg text-white/80">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare.
              </p>
            </div>
            
            <div className="absolute -bottom-8 left-0 right-0 px-4 sm:px-6 lg:px-8">
              <SearchBar />
            </div>
          </div>
        </section>

        {/* Properties Grid */}
        <section className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {properties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Properties;