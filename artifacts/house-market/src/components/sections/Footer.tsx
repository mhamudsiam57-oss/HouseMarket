import React from 'react';
import { Home, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white pt-24 pb-8">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="flex flex-col gap-6">
            <a href="#hero" className="flex items-center gap-2">
              <div className="bg-white text-black p-2 rounded-xl">
                <Home className="w-5 h-5" />
              </div>
              <span className="font-black text-2xl tracking-tighter">HouseMarket</span>
            </a>
            <p className="text-white/50 font-medium text-sm leading-relaxed max-w-xs">
              Elevating the real estate experience through exceptional service, expert knowledge, and unmatched dedication.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-[#c9a84c] hover:text-white transition-colors"><Facebook className="w-4 h-4" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-[#c9a84c] hover:text-white transition-colors"><Twitter className="w-4 h-4" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-[#c9a84c] hover:text-white transition-colors"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-[#c9a84c] hover:text-white transition-colors"><Linkedin className="w-4 h-4" /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 tracking-wide">Quick Links</h4>
            <div className="flex flex-col gap-4">
              <a href="#properties" className="text-white/50 hover:text-[#c9a84c] font-medium text-sm transition-colors w-fit">Properties</a>
              <a href="#agents" className="text-white/50 hover:text-[#c9a84c] font-medium text-sm transition-colors w-fit">Agents</a>
              <a href="#services" className="text-white/50 hover:text-[#c9a84c] font-medium text-sm transition-colors w-fit">Services</a>
              <a href="#blog" className="text-white/50 hover:text-[#c9a84c] font-medium text-sm transition-colors w-fit">Blog</a>
              <a href="#contact" className="text-white/50 hover:text-[#c9a84c] font-medium text-sm transition-colors w-fit">Contact</a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 tracking-wide">Property Types</h4>
            <div className="flex flex-col gap-4">
              <a href="#categories" className="text-white/50 hover:text-[#c9a84c] font-medium text-sm transition-colors w-fit">Luxury Houses</a>
              <a href="#categories" className="text-white/50 hover:text-[#c9a84c] font-medium text-sm transition-colors w-fit">Modern Apartments</a>
              <a href="#categories" className="text-white/50 hover:text-[#c9a84c] font-medium text-sm transition-colors w-fit">Beachfront Villas</a>
              <a href="#categories" className="text-white/50 hover:text-[#c9a84c] font-medium text-sm transition-colors w-fit">Commercial Spaces</a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 tracking-wide">Contact Info</h4>
            <div className="flex flex-col gap-4 text-sm font-medium text-white/50">
              <p>450 Luxury Ave, Suite 200<br/>Beverly Hills, CA 90210</p>
              <p>+1 (800) 123-4567<br/>+1 (800) 765-4321</p>
              <p>hello@housemarket.com</p>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-sm font-medium">
          <p>© {new Date().getFullYear()} HouseMarket. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
