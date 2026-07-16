import React from 'react';
import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { ChevronLeft, ChevronRight, HelpCircle, Briefcase, Mic } from 'lucide-react';

const ContactV2 = () => {
  const [formData, setFormData] = React.useState({
    firstName: '', email: '', phone: '', message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-5xl font-bold mb-6">Contact us today</h1>
            <p className="text-gray-500 text-lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24">
            {/* Left - Image Carousel Card */}
            <div className="relative rounded-[2rem] overflow-hidden aspect-[4/3] lg:aspect-auto h-full min-h-[500px]">
              <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&q=80" alt="Office" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              
              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                <div className="text-white">
                  <h3 className="text-2xl font-bold mb-1">Los Angeles Office</h3>
                  <p className="text-white/80">losangeles@housemarket.com</p>
                </div>
                <div className="flex gap-2">
                  <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40 transition-colors">
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40 transition-colors">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right - Form Card */}
            <div className="bg-gray-50 rounded-[2rem] p-8 md:p-12">
              <h2 className="text-2xl font-bold mb-8">Contact details</h2>
              
              <form onSubmit={e => e.preventDefault()} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">First name</label>
                  <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="John Doe" />
                </div>
                
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email address</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="john@example.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone number</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="(123) 456-7890" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                  <textarea name="message" value={formData.message} onChange={handleChange} rows={6} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none" placeholder="Leave us a message..."></textarea>
                </div>

                <button type="submit" className="w-full bg-primary text-primary-foreground font-bold py-4 rounded-full hover:bg-primary/90 transition-colors text-lg mt-4">
                  Send message
                </button>
              </form>
            </div>
          </div>

          {/* Contact Direct Cards */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Reach out directly</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <HelpCircle className="w-6 h-6" />, title: "Help & support", email: "support@housemarket.com" },
              { icon: <Briefcase className="w-6 h-6" />, title: "Sales & inquiries", email: "sales@housemarket.com" },
              { icon: <Mic className="w-6 h-6" />, title: "Press & media", email: "press@housemarket.com" }
            ].map((item, i) => (
              <div key={i} className="border border-gray-100 rounded-3xl p-8 flex flex-col items-center text-center hover:shadow-lg transition-shadow bg-white">
                <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center text-primary mb-6">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <a href={`mailto:${item.email}`} className="text-gray-500 hover:text-primary transition-colors font-medium">
                  {item.email}
                </a>
              </div>
            ))}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ContactV2;