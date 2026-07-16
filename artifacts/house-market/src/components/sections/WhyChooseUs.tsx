import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, UserCheck, BadgeDollarSign, HeadphonesIcon } from 'lucide-react';

const features = [
  { icon: ShieldCheck, title: 'Verified Listings', desc: 'Every property is thoroughly inspected and verified.' },
  { icon: UserCheck, title: 'Expert Agents', desc: 'Work with top-tier certified local professionals.' },
  { icon: BadgeDollarSign, title: 'Best Price Guarantee', desc: 'We negotiate to get you the best possible market rate.' },
  { icon: HeadphonesIcon, title: '24/7 Support', desc: 'Our dedicated team is here to help you around the clock.' },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-16 md:py-32 px-4 sm:px-6 md:px-12 max-w-[1440px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight leading-tight">
            Why 10,000+ Families Choose HouseMarket
          </h2>
          <p className="text-gray-500 text-lg font-medium mb-12">
            We don't just sell houses, we find homes. Our commitment to excellence and transparent process makes buying real estate a joy, not a chore.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div key={i} className="flex flex-col gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#c9a84c]/10 text-[#c9a84c] flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-gray-500 font-medium text-sm leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-[2rem] md:rounded-[3rem] overflow-hidden h-[320px] sm:h-[440px] lg:h-[700px] shadow-2xl"
        >
          <img 
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=90" 
            alt="Beautiful home interior" 
            className="w-full h-full object-cover"
          />
          
          <div className="absolute top-4 right-4 md:top-8 md:right-8 bg-white/80 backdrop-blur-md p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-xl max-w-[200px] sm:max-w-xs border border-white hidden sm:block">
            <div className="flex gap-1 text-yellow-400 mb-3">
              {[...Array(5)].map((_, i) => <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>)}
            </div>
            <p className="text-gray-900 font-bold mb-4">"HouseMarket found our dream home in less than a week. Incredible service!"</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80" alt="Avatar" className="w-full h-full object-cover"/>
              </div>
              <div>
                <div className="font-bold text-sm">Sarah Jenkins</div>
                <div className="text-gray-500 text-xs">Homeowner</div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
