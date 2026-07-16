import React from 'react';
import { useParams, Link } from 'wouter';
import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { properties } from '@/data';
import { MapPin, Maximize, Bath, Bed, Car, ChevronRight, Wind, Tv, WindIcon as FireExtinguisher, Trees, Wifi, Waves, Droplet, Video, CircleDot, Dumbbell, UtensilsCrossed, Flame, Snowflake } from 'lucide-react';

const PropertySingle = () => {
  const { id } = useParams();
  const property = properties.find(p => p.id === id) || properties[0];

  const amenities = [
    { icon: <Wind className="w-5 h-5" />, label: "Air conditioner" },
    { icon: <Tv className="w-5 h-5" />, label: "Cable TV" },
    { icon: <Droplet className="w-5 h-5" />, label: "Dishwasher" },
    { icon: <FireExtinguisher className="w-5 h-5" />, label: "Fire extinguisher" },
    { icon: <Maximize className="w-5 h-5" />, label: "Elevator" },
    { icon: <Trees className="w-5 h-5" />, label: "Garden" },
    { icon: <Wifi className="w-5 h-5" />, label: "Internet" },
    { icon: <Waves className="w-5 h-5" />, label: "Pool" },
    { icon: <CircleDot className="w-5 h-5" />, label: "Laundry" },
    { icon: <Video className="w-5 h-5" />, label: "Security cameras" },
    { icon: <Dumbbell className="w-5 h-5" />, label: "Gym" },
    { icon: <UtensilsCrossed className="w-5 h-5" />, label: "Kitchen" },
    { icon: <Flame className="w-5 h-5" />, label: "Grill" },
    { icon: <Snowflake className="w-5 h-5" />, label: "Refrigerator" },
    { icon: <Flame className="w-5 h-5" />, label: "Heater" },
    { icon: <Flame className="w-5 h-5" />, label: "Chimney" }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1 pb-24">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-wrap items-center gap-2 text-sm text-gray-500">
          <Link href="/properties" className="hover:text-primary transition-colors">Properties</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium">{property.title}</span>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Left Col - Content */}
            <div className="lg:col-span-7">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">{property.title}</h1>
              <p className="text-xl text-gray-500 mb-6">{property.description}</p>
              
              <div className="flex items-center gap-2 text-gray-600 mb-12">
                <MapPin className="w-5 h-5" />
                <span className="text-lg">{property.address}, {property.city}</span>
              </div>

              <hr className="border-gray-100 mb-12" />

              <h2 className="text-2xl font-bold mb-6">About the property</h2>
              <div className="prose prose-lg text-gray-500 mb-12">
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.
                </p>
                <ul className="space-y-2 mt-4">
                  <li>Built in 2021 with modern architecture</li>
                  <li>Energy efficient appliances and smart home features</li>
                  <li>Located in a quiet and secure neighborhood</li>
                  <li>Easy access to public transportation and highways</li>
                </ul>
              </div>

              <h2 className="text-2xl font-bold mb-6">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-gray-700">
                    <div className="text-gray-400">
                      {amenity.icon}
                    </div>
                    <span className="font-medium">{amenity.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Col - Images & Info Card */}
            <div className="lg:col-span-5">
              <div className="sticky top-28">
                {/* Main Photo */}
                <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden mb-6">
                  <img src={property.image} alt={property.title} className="w-full h-full object-cover" />
                </div>
                
                {/* Smaller Photos */}
                <div className="grid grid-cols-2 gap-6 mb-8">
                  {property.interiorImages.map((img, idx) => (
                    <div key={idx} className="relative aspect-square rounded-[2rem] overflow-hidden">
                      <img src={img} alt="Interior" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>

                {/* Info Card */}
                <div className="bg-white border border-gray-100 rounded-[2rem] p-8 shadow-xl shadow-gray-100">
                  <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-8">
                    <div className="bg-gray-100 px-4 py-2 rounded-full text-sm font-semibold">
                      {property.status}
                    </div>
                    <div className="text-3xl font-bold">
                      ${property.price.toLocaleString()} {property.status === 'For rent' ? '/mo' : 'USD'}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-y-6 gap-x-4 mb-8">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
                        <Maximize className="w-5 h-5" />
                      </div>
                      <span className="font-medium">{property.sqft.toLocaleString()} sqft</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
                        <Bath className="w-5 h-5" />
                      </div>
                      <span className="font-medium">{property.bathrooms} bathrooms</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
                        <Bed className="w-5 h-5" />
                      </div>
                      <span className="font-medium">{property.bedrooms} bedrooms</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
                        <Car className="w-5 h-5" />
                      </div>
                      <span className="font-medium">{property.parking} parking</span>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-2xl p-6">
                    <h3 className="font-bold mb-4">Fill your email to receive more info</h3>
                    <div className="flex flex-col gap-3">
                      <input 
                        type="email" 
                        placeholder="Email address" 
                        className="w-full bg-white border border-gray-200 rounded-full px-5 py-3 outline-none focus:border-gray-400 transition-colors"
                      />
                      <button className="w-full bg-primary text-primary-foreground font-bold py-3 rounded-full hover:bg-primary/90 transition-colors">
                        Subscribe
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PropertySingle;