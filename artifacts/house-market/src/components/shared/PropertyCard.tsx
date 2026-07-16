import React from 'react';
import { Link } from 'wouter';
import { Property } from '@/data';
import { Key, Maximize, Bath, Bed, Car } from 'lucide-react';
import { motion } from 'framer-motion';

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Link href={`/properties/${property.id}`}>
      <motion.div 
        className="group cursor-pointer flex flex-col gap-4"
        whileHover={{ y: -5 }}
        transition={{ duration: 0.2 }}
      >
        <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-gray-100">
          <img 
            src={property.image} 
            alt={property.title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute bottom-4 left-4">
            <div className="bg-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
              {property.status}
            </div>
          </div>
        </div>
        
        <div>
          <h3 className="text-xl font-bold group-hover:text-primary transition-colors mb-1">{property.title}</h3>
          <p className="text-gray-500 text-sm">{property.address}, {property.city}</p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-gray-700">
          <div className="flex items-center gap-1.5">
            <Key className="w-4 h-4 text-gray-400" />
            {property.type}
          </div>
          <div className="flex items-center gap-1.5">
            <Maximize className="w-4 h-4 text-gray-400" />
            {property.sqft.toLocaleString()} sqft
          </div>
          <div className="flex items-center gap-1.5">
            <Bath className="w-4 h-4 text-gray-400" />
            {property.bathrooms}
          </div>
          <div className="flex items-center gap-1.5">
            <Bed className="w-4 h-4 text-gray-400" />
            {property.bedrooms}
          </div>
          <div className="flex items-center gap-1.5">
            <Car className="w-4 h-4 text-gray-400" />
            {property.parking}
          </div>
        </div>
      </motion.div>
    </Link>
  );
}