import React from 'react';
import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { SearchBar } from '@/components/shared/SearchBar';
import { PropertyCard } from '@/components/shared/PropertyCard';
import { properties } from '@/data';

const HousesForRent = () => {
  const rentProperties = properties.filter(p => p.status === 'For rent');

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        <section className="relative h-[500px]">
          <img 
            src="https://images.unsplash.com/photo-1571939228382-b2f2b585ce15?w=1600&q=80" 
            alt="Houses for rent" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
          
          <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                Houses for rent
              </h1>
              <p className="text-lg text-white/80">
                Find the perfect rental property. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.
              </p>
            </div>
            
            <div className="absolute -bottom-8 left-0 right-0 px-4 sm:px-6 lg:px-8">
              <SearchBar />
            </div>
          </div>
        </section>

        <section className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {rentProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
            {/* Fill out to show more items if needed */}
            {properties.map(property => (
              <PropertyCard key={`dup-${property.id}`} property={property} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default HousesForRent;