import React from 'react';
import { Link, useLocation } from 'wouter';
import { Home, ChevronDown, Menu, X, ShoppingCart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isPagesOpen, setIsPagesOpen] = React.useState(false);
  const [location] = useLocation();

  const pagesLinks = [
    { name: 'Agents', path: '/agents' },
    { name: 'Properties', path: '/properties' },
    { name: 'Houses for Rent', path: '/properties/rent' },
    { name: 'Apartments', path: '/properties/apartments' },
    { name: 'News & Articles', path: '/news' },
    { name: 'Resource Center', path: '/resources' },
    { name: 'Our Latest News', path: '/latest-news' },
    { name: 'Contact v1', path: '/contact' },
    { name: 'Contact v2', path: '/contact-v2' },
    { name: 'FAQ', path: '/faq' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0 cursor-pointer">
            <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
              <Home className="w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight text-primary">HouseMarket</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className={`font-medium text-sm transition-colors hover:text-primary ${location === '/' ? 'text-primary' : 'text-gray-500'}`}>
              Home
            </Link>
            <Link href="/about" className={`font-medium text-sm transition-colors hover:text-primary ${location === '/about' ? 'text-primary' : 'text-gray-500'}`}>
              About
            </Link>
            
            <div className="relative" onMouseEnter={() => setIsPagesOpen(true)} onMouseLeave={() => setIsPagesOpen(false)}>
              <button className="flex items-center gap-1 font-medium text-sm text-gray-500 hover:text-primary transition-colors py-2">
                Pages <ChevronDown className="w-4 h-4" />
              </button>
              
              <AnimatePresence>
                {isPagesOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-0 w-48 bg-white border border-gray-100 shadow-xl rounded-2xl py-2 flex flex-col z-50"
                  >
                    {pagesLinks.map((link) => (
                      <Link key={link.path} href={link.path} className="px-4 py-2 text-sm text-gray-600 hover:text-primary hover:bg-gray-50 transition-colors">
                        {link.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/cart" className="flex items-center gap-1.5 font-medium text-sm text-gray-500 hover:text-primary transition-colors">
              <ShoppingCart className="w-4 h-4" />
              Cart (3)
            </Link>
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center">
            <Link href="/properties" className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors">
              Browse properties
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-500 hover:text-primary">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t border-gray-100 overflow-hidden bg-white"
          >
            <div className="px-4 pt-2 pb-6 flex flex-col gap-4">
              <Link href="/" className="font-medium text-lg py-2">Home</Link>
              <Link href="/about" className="font-medium text-lg py-2">About</Link>
              <div className="flex flex-col gap-2">
                <span className="font-medium text-lg py-2 text-gray-400">Pages</span>
                <div className="pl-4 flex flex-col gap-3">
                  {pagesLinks.map((link) => (
                    <Link key={link.path} href={link.path} className="text-gray-600">
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>
              <Link href="/properties" className="bg-primary text-primary-foreground px-6 py-3 rounded-full text-center font-medium mt-4">
                Browse properties
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}