import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-4 sm:px-6 md:px-12 bg-gray-50">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Info */}
        <div>
          <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">Get In Touch</h2>
          <p className="text-gray-500 font-medium text-lg mb-12 max-w-md">
            Whether you are buying, selling, or just exploring, we'd love to hear from you.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
            <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
              <div className="w-12 h-12 bg-[#c9a84c]/10 text-[#c9a84c] rounded-xl flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="font-bold mb-1">Our Office</h3>
              <p className="text-sm font-medium text-gray-500">450 Luxury Ave, Suite 200<br/>Beverly Hills, CA 90210</p>
            </div>
            <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
              <div className="w-12 h-12 bg-[#c9a84c]/10 text-[#c9a84c] rounded-xl flex items-center justify-center mb-4">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="font-bold mb-1">Phone Number</h3>
              <p className="text-sm font-medium text-gray-500">+1 (800) 123-4567<br/>+1 (800) 765-4321</p>
            </div>
            <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
              <div className="w-12 h-12 bg-[#c9a84c]/10 text-[#c9a84c] rounded-xl flex items-center justify-center mb-4">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="font-bold mb-1">Email Address</h3>
              <p className="text-sm font-medium text-gray-500">hello@housemarket.com<br/>support@housemarket.com</p>
            </div>
            <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
              <div className="w-12 h-12 bg-[#c9a84c]/10 text-[#c9a84c] rounded-xl flex items-center justify-center mb-4">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-bold mb-1">Working Hours</h3>
              <p className="text-sm font-medium text-gray-500">Mon - Fri: 9am to 6pm<br/>Sat - Sun: 10am to 4pm</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white p-8 md:p-12 rounded-[3rem] shadow-[0_20px_60px_rgba(0,0,0,0.06)] border border-gray-100"
        >
          <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold mb-2">First Name</label>
                <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#111] font-medium" placeholder="John" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Last Name</label>
                <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#111] font-medium" placeholder="Doe" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold mb-2">Email Address</label>
                <input type="email" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#111] font-medium" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Phone Number</label>
                <input type="tel" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#111] font-medium" placeholder="+1 (555) 000-0000" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold mb-2">Subject</label>
              <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#111] font-medium appearance-none">
                <option>I want to buy a property</option>
                <option>I want to sell my property</option>
                <option>I want to rent a property</option>
                <option>I am looking for investment</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold mb-2">Message</label>
              <textarea rows={4} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#111] font-medium resize-none" placeholder="Tell us about your needs..."></textarea>
            </div>

            <button type="submit" className="bg-[#111] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#333] transition-colors flex justify-center items-center gap-2 mt-2">
              Send Message <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
}
