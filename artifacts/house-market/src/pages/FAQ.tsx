import React from 'react';
import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from 'wouter';

const FAQ = () => {
  const faqs = [
    {
      question: "How can I post my house for sale?",
      answer: "You can post your house by navigating to the 'Post a property' section. We offer both free and paid listing options tailored to your needs. Fill out the property details, upload photos, and submit."
    },
    {
      question: "What is your realtor sale commission?",
      answer: "Our standard commission is competitive within the market, typically ranging between 4% to 6% depending on the property type and service level selected."
    },
    {
      question: "Which type of house do you take for promoting?",
      answer: "We promote all types of residential properties including single-family homes, apartments, luxury lofts, and villas in premium locations."
    },
    {
      question: "What's the average time to sell a house?",
      answer: "While it varies by market conditions and location, our featured properties typically sell within 30 to 45 days of listing."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Left Col - Header */}
            <div className="lg:col-span-5">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Have questions?</h1>
              <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                Find answers to the most common questions about our services, commissions, and property listings below.
              </p>
              <Link href="/contact" className="inline-block bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold hover:bg-primary/90 transition-colors">
                Contact us
              </Link>
            </div>

            {/* Right Col - Accordion */}
            <div className="lg:col-span-7">
              <Accordion type="single" collapsible className="w-full flex flex-col gap-4">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`} className="border border-gray-100 rounded-2xl px-6 bg-gray-50 data-[state=open]:bg-white data-[state=open]:shadow-sm transition-all border-b-0">
                    <AccordionTrigger className="text-xl font-bold hover:no-underline py-6 text-left">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-500 text-lg leading-relaxed pb-6">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

          </div>
        </div>

        {/* Visit Offices Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-[3rem] overflow-hidden bg-primary text-white">
            <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80" alt="Office Background" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-20" />
            
            <div className="relative z-10 p-12 md:p-24">
              <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">Visit one of our offices</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left divide-y md:divide-y-0 md:divide-x divide-white/20">
                <div className="pt-8 md:pt-0 md:pl-0 md:pr-12 first:pt-0">
                  <h3 className="text-2xl font-bold mb-4">New York, NY</h3>
                  <p className="text-white/80 mb-6 text-sm leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim.
                  </p>
                  <a href="mailto:newyork@housemarket.com" className="font-semibold border-b border-white pb-1 hover:text-white/80 transition-colors">
                    newyork@housemarket.com
                  </a>
                </div>
                <div className="pt-8 md:pt-0 md:px-12">
                  <h3 className="text-2xl font-bold mb-4">San Francisco, CA</h3>
                  <p className="text-white/80 mb-6 text-sm leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim.
                  </p>
                  <a href="mailto:sanfrancisco@housemarket.com" className="font-semibold border-b border-white pb-1 hover:text-white/80 transition-colors">
                    sanfrancisco@housemarket.com
                  </a>
                </div>
                <div className="pt-8 md:pt-0 md:pl-12">
                  <h3 className="text-2xl font-bold mb-4">Los Angeles, CA</h3>
                  <p className="text-white/80 mb-6 text-sm leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim.
                  </p>
                  <a href="mailto:losangeles@housemarket.com" className="font-semibold border-b border-white pb-1 hover:text-white/80 transition-colors">
                    losangeles@housemarket.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FAQ;