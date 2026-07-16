import React from 'react';
import { useParams, Link } from 'wouter';
import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { PropertyCard } from '@/components/shared/PropertyCard';
import { agents, properties } from '@/data';
import { Facebook, Twitter, Instagram, ChevronRight } from 'lucide-react';

const AgentSingle = () => {
  const { id } = useParams();
  const agent = agents.find(a => a.id === id);

  if (!agent) {
    return <div>Agent not found</div>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex items-center gap-2 text-sm text-gray-500">
          <Link href="/agents" className="hover:text-primary transition-colors">Agents</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium">{agent.name}</span>
        </div>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Left Col - Photo */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden">
                <img src={agent.image} alt={agent.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>
              
              <div className="absolute bottom-8 left-8 right-8 bg-white p-6 rounded-3xl shadow-xl">
                <h1 className="text-2xl font-bold mb-1">{agent.name}</h1>
                <p className="text-gray-500 text-sm mb-4">{agent.role}</p>
                <div className="flex gap-4">
                  <a href="#" className="bg-gray-50 p-2.5 rounded-full hover:bg-gray-100 transition-colors text-gray-600">
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a href="#" className="bg-gray-50 p-2.5 rounded-full hover:bg-gray-100 transition-colors text-gray-600">
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a href="#" className="bg-gray-50 p-2.5 rounded-full hover:bg-gray-100 transition-colors text-gray-600">
                    <Instagram className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Col - Info */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <h2 className="text-3xl font-bold mb-6">About me</h2>
              <div className="prose prose-lg text-gray-500 mb-12">
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet.
                </p>
                <p>
                  Nunc ut sem vitae risus tristique posuere. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.
                </p>
              </div>

              <h2 className="text-3xl font-bold mb-6">My experience</h2>
              <p className="text-gray-500 mb-6 text-lg">
                Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet.
              </p>
              <ul className="space-y-4">
                {[
                  "Over 10 years of experience in luxury real estate",
                  "Top performing agent in the metropolitan area for 3 consecutive years",
                  "Specialized in high-end waterfront properties and penthouses",
                  "Extensive network of international buyers and investors"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="mt-1.5 w-2 h-2 rounded-full bg-primary flex-shrink-0"></div>
                    <span className="text-gray-700 text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Properties section */}
        <section className="py-24 bg-gray-50 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-12">Properties in charge of {agent.name}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {properties.slice(0, 4).map(property => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AgentSingle;