import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function MortgageCalculator() {
  const [price, setPrice] = useState(500000);
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [term, setTerm] = useState(30);
  const [rate, setRate] = useState(5.5);

  const downPayment = price * (downPaymentPct / 100);
  const principal = price - downPayment;
  const monthlyRate = (rate / 100) / 12;
  const numPayments = term * 12;
  
  const monthlyPayment = principal * 
    (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
    (Math.pow(1 + monthlyRate, numPayments) - 1);

  return (
    <section id="calculator" className="py-16 md:py-32 px-4 sm:px-6 md:px-12 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">Estimate Your Monthly Payment</h2>
          <p className="text-gray-500 font-medium max-w-2xl mx-auto text-lg">
            Use our mortgage calculator to see what you can afford.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-[3rem] shadow-[0_20px_60px_rgba(0,0,0,0.08)] border border-gray-100 p-8 md:p-12 grid grid-cols-1 lg:grid-cols-2 gap-12"
        >
          {/* Controls */}
          <div className="flex flex-col gap-8">
            <div>
              <div className="flex justify-between font-bold mb-4">
                <span>Home Price</span>
                <span className="text-[#c9a84c]">${price.toLocaleString()}</span>
              </div>
              <input 
                type="range" min="100000" max="5000000" step="10000" 
                value={price} onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full accent-[#111] h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-bold mb-4">
                <span>Down Payment ({downPaymentPct}%)</span>
                <span>${downPayment.toLocaleString()}</span>
              </div>
              <input 
                type="range" min="0" max="50" step="5" 
                value={downPaymentPct} onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                className="w-full accent-[#111] h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            <div>
              <div className="font-bold mb-4">Loan Term</div>
              <div className="flex gap-4">
                {[15, 20, 30].map(y => (
                  <button 
                    key={y}
                    onClick={() => setTerm(y)}
                    className={`flex-1 py-3 rounded-xl font-bold transition-all ${term === y ? 'bg-[#111] text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                  >
                    {y} Years
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between font-bold mb-4">
                <span>Interest Rate</span>
                <span>{rate}%</span>
              </div>
              <input 
                type="range" min="1" max="10" step="0.1" 
                value={rate} onChange={(e) => setRate(Number(e.target.value))}
                className="w-full accent-[#111] h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>

          {/* Results */}
          <div className="bg-gray-50 rounded-[2rem] p-8 md:p-10 flex flex-col justify-center border border-gray-100">
            <div className="text-gray-500 font-bold mb-2 uppercase tracking-wider text-sm">Estimated Monthly Payment</div>
            <div className="text-6xl font-black text-[#111] mb-8 tracking-tighter">
              ${Math.round(monthlyPayment).toLocaleString()}
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-gray-200 pb-4">
                <span className="font-medium text-gray-600">Principal Amount</span>
                <span className="font-bold text-lg">${principal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-200 pb-4">
                <span className="font-medium text-gray-600">Total Interest (Life of loan)</span>
                <span className="font-bold text-lg">${Math.round((monthlyPayment * numPayments) - principal).toLocaleString()}</span>
              </div>
            </div>

            <button className="w-full mt-8 bg-[#c9a84c] text-white py-4 rounded-full font-bold text-lg hover:bg-[#b09038] transition-colors shadow-lg">
              Get Pre-Approved
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
