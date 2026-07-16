import React from 'react';
import * as Accordion from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

const faqs = [
  { q: "How do I list my property?", a: "Listing your property is simple. Sign up for an account, click on 'Post Property', and fill in the details. Our team will verify and publish it within 24 hours." },
  { q: "What is your commission rate?", a: "Our commission rate varies depending on the property type and service level selected, typically ranging from 2% to 5%. Contact us for a precise quote." },
  { q: "How do I schedule a property tour?", a: "On any property page, simply click 'Schedule a Tour', pick a date and time that works for you, and one of our agents will confirm the appointment." },
  { q: "Can I negotiate the listed price?", a: "Yes! Listed prices are often starting points. Our expert agents will negotiate on your behalf to secure the best possible deal." },
  { q: "How long does it take to close a deal?", a: "Closing times vary, but typically it takes 30-45 days from the accepted offer to the final closing date, depending on financing and inspections." },
  { q: "Do you offer virtual tours?", a: "Absolutely. We offer high-quality 3D virtual tours and video walk-throughs for most of our premium listings." },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-24 px-4 sm:px-6 md:px-12 max-w-[1440px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-5">
          <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">Have Questions? <br/>We Have Answers.</h2>
          <p className="text-gray-500 font-medium text-lg mb-8">
            Find quick answers to common questions about buying, selling, and renting properties.
          </p>
          <a href="#contact" className="inline-block bg-[#111] text-white px-8 py-4 rounded-full font-bold hover:bg-[#333] transition-colors">
            Contact Us
          </a>
        </div>

        <div className="lg:col-span-7">
          <Accordion.Root type="single" collapsible className="space-y-4">
            {faqs.map((faq, i) => (
              <Accordion.Item 
                key={i} 
                value={`item-${i}`}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden data-[state=open]:shadow-md transition-shadow"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="w-full flex justify-between items-center p-6 font-bold text-left text-lg hover:text-[#c9a84c] transition-colors group">
                    {faq.q}
                    <ChevronDown className="w-5 h-5 text-gray-400 group-data-[state=open]:rotate-180 transition-transform duration-300" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
                  <div className="p-6 pt-0 text-gray-500 font-medium leading-relaxed">
                    {faq.a}
                  </div>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>
      </div>
    </section>
  );
}
