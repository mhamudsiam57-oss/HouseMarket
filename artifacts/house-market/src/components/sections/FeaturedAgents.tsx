import React from 'react';
import { motion } from 'framer-motion';
import { agents } from '@/data';
import { Star, Twitter, Linkedin, Mail } from 'lucide-react';

export default function FeaturedAgents() {
  return (
    <section id="agents" className="py-24 px-4 sm:px-6 md:px-12 bg-gray-50">
      <div className="max-w-[1440px] mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">Meet Our Expert Agents</h2>
          <p className="text-gray-500 font-medium max-w-2xl mx-auto text-lg">
            Work with the best in the industry to find your dream home.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {agents.slice(0, 3).map((agent, i) => (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-[2.5rem] p-6 shadow-sm hover:shadow-[0_20px_60px_rgba(0,0,0,0.06)] hover:-translate-y-2 transition-all duration-300 border border-gray-100 text-center"
            >
              <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-6 border-4 border-gray-50">
                <img 
                  src={agent.image} 
                  alt={agent.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold mb-1">{agent.name}</h3>
              <p className="text-[#c9a84c] font-bold text-sm mb-4 uppercase tracking-wider">{agent.role}</p>
              
              <div className="flex justify-center items-center gap-1 text-yellow-400 mb-6">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <span className="text-gray-900 font-bold ml-1 text-sm">4.9</span>
              </div>

              <div className="flex justify-center gap-3">
                <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-[#111] hover:text-white transition-colors">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-[#111] hover:text-white transition-colors">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href={`mailto:${agent.email}`} className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-[#111] hover:text-white transition-colors">
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="bg-transparent border-2 border-[#111] text-[#111] px-8 py-4 rounded-full font-bold hover:bg-[#111] hover:text-white transition-colors">
            View All Agents
          </button>
        </div>
      </div>
    </section>
  );
}
