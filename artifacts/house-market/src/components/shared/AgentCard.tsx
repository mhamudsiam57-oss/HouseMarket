import React from 'react';
import { Link } from 'wouter';
import { Agent } from '@/data';
import { Facebook, Twitter, Instagram } from 'lucide-react';
import { motion } from 'framer-motion';

interface AgentCardProps {
  agent: Agent;
}

export function AgentCard({ agent }: AgentCardProps) {
  return (
    <Link href={`/agents/${agent.id}`}>
      <motion.div 
        className="group cursor-pointer relative rounded-3xl overflow-hidden aspect-[3/4]"
        whileHover={{ y: -5 }}
        transition={{ duration: 0.2 }}
      >
        <img 
          src={agent.image} 
          alt={agent.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl flex flex-col items-center text-center transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <h3 className="text-white font-bold text-xl">{agent.name}</h3>
            <p className="text-white/80 text-sm mb-3">{agent.role}</p>
            <div className="flex gap-4">
              <a href="#" className="bg-white/20 p-2 rounded-full hover:bg-white/40 transition-colors text-white">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="bg-white/20 p-2 rounded-full hover:bg-white/40 transition-colors text-white">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="bg-white/20 p-2 rounded-full hover:bg-white/40 transition-colors text-white">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}