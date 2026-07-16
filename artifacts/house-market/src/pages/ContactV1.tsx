import React from 'react';
import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MessageCircle } from 'lucide-react';

const ContactV1 = () => {
  const [formData, setFormData] = React.useState({
    firstName: '', lastName: '', email: '', phone: '', source: '', message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <main className="flex-1 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Left Col - Info */}
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact us today</h1>
              <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla.
              </p>
              
              <div className="flex gap-4 mb-16">
                <a href="#" className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors border border-gray-100"><Facebook className="w-5 h-5" /></a>
                <a href="#" className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors border border-gray-100"><Twitter className="w-5 h-5" /></a>
                <a href="#" className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors border border-gray-100"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors border border-gray-100"><Linkedin className="w-5 h-5" /></a>
              </div>

              <h2 className="text-2xl font-bold mb-6">More contact details</h2>
              <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm flex flex-col gap-6">
                <div className="flex items-center gap-4 text-gray-700">
                  <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-primary flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 font-medium">Email address</div>
                    <div className="font-semibold text-lg">contact@housemarket.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-gray-700">
                  <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-primary flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 font-medium">Phone</div>
                    <div className="font-semibold text-lg">123-456-7890</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-gray-700">
                  <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-primary flex-shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 font-medium">Live chat</div>
                    <div className="font-semibold text-lg hover:text-primary cursor-pointer transition-colors">Open chat now</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Col - Form */}
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl shadow-gray-100/50 border border-gray-100">
              <h2 className="text-2xl font-bold mb-8">Personal information</h2>
              
              <form onSubmit={e => e.preventDefault()} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">First name</label>
                    <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Last name</label>
                    <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="Doe" />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email address</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="john@example.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone number</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="(123) 456-7890" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">How did you find us?</label>
                  <select name="source" value={formData.source} onChange={handleChange} className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none text-gray-600">
                    <option value="">Select an option</option>
                    <option value="search">Search Engine</option>
                    <option value="social">Social Media</option>
                    <option value="friend">Friend / Colleague</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                  <textarea name="message" value={formData.message} onChange={handleChange} rows={5} className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none" placeholder="Leave us a message..."></textarea>
                </div>

                <button type="submit" className="w-full bg-primary text-primary-foreground font-bold py-4 rounded-full hover:bg-primary/90 transition-colors text-lg mt-2">
                  Send message
                </button>
              </form>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ContactV1;