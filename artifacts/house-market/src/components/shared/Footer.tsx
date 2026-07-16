import React from 'react';
import { Link } from 'wouter';
import { Home, Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-white/10 pb-16 mb-16 gap-8">
          <h2 className="text-3xl md:text-5xl font-bold max-w-xl">
            Discover exclusive real estate opportunities
          </h2>
          <div className="flex w-full md:w-auto gap-2">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-white/10 border-none rounded-full px-6 py-3 text-white placeholder:text-white/50 focus:ring-2 focus:ring-white/20 outline-none w-full md:w-64"
            />
            <button className="bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>

        {/* Middle Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-24 mb-16">
          <div className="md:col-span-5 flex flex-col gap-8">
            <div className="bg-white/5 p-8 rounded-3xl">
              <h3 className="text-xl font-bold mb-4">Post a property</h3>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/post-free" className="border border-white/20 rounded-full px-6 py-3 text-sm font-medium hover:bg-white/10 transition-colors text-center">
                  Post a free property
                </Link>
                <Link href="/post-paid" className="border border-white/20 rounded-full px-6 py-3 text-sm font-medium hover:bg-white/10 transition-colors text-center">
                  Post a paid property
                </Link>
              </div>
            </div>
            
            <div>
              <Link href="/" className="flex items-center gap-2 inline-flex">
                <div className="bg-white text-black p-1.5 rounded-lg">
                  <Home className="w-5 h-5" />
                </div>
                <span className="font-bold text-xl tracking-tight">HouseMarket</span>
              </Link>
              <div className="flex gap-4 mt-6 text-white/50">
                <a href="#" className="hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
                <a href="#" className="hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
                <a href="#" className="hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 gap-8">
            <div className="flex flex-col gap-4">
              <h4 className="font-bold mb-2">Main pages</h4>
              <Link href="/" className="text-white/60 hover:text-white transition-colors">Home</Link>
              <Link href="/about" className="text-white/60 hover:text-white transition-colors">About</Link>
              <Link href="/properties" className="text-white/60 hover:text-white transition-colors">Properties</Link>
              <Link href="/agents" className="text-white/60 hover:text-white transition-colors">Agents</Link>
              <Link href="/news" className="text-white/60 hover:text-white transition-colors">News & articles</Link>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="font-bold mb-2">Utility pages</h4>
              <Link href="/faq" className="text-white/60 hover:text-white transition-colors">FAQ</Link>
              <Link href="/contact" className="text-white/60 hover:text-white transition-colors">Contact</Link>
              <Link href="/styleguide" className="text-white/60 hover:text-white transition-colors">Style guide</Link>
              <Link href="/404" className="text-white/60 hover:text-white transition-colors">404 Not Found</Link>
              <Link href="/licenses" className="text-white/60 hover:text-white transition-colors">Licenses</Link>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-sm">
          <p>© {new Date().getFullYear()} HouseMarket. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}