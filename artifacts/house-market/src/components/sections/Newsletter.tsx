import React from 'react';

export default function Newsletter() {
  return (
    <section className="relative py-16 md:py-32 bg-[#111] overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
      
      <div className="relative max-w-4xl mx-auto px-4 text-center z-10">
        <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">Never Miss a Property</h2>
        <p className="text-white/70 text-lg font-medium mb-10 max-w-2xl mx-auto">
          Subscribe to our newsletter to receive the latest luxury listings, market insights, and exclusive off-market opportunities.
        </p>
        
        <form className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Enter your email address" 
            className="flex-1 bg-white/10 border border-white/20 text-white placeholder:text-white/50 rounded-full px-8 py-4 focus:outline-none focus:border-[#c9a84c] focus:bg-white/20 font-medium transition-all"
            required
          />
          <button type="submit" className="bg-[#c9a84c] text-white px-8 py-4 rounded-full font-bold hover:bg-[#b09038] transition-colors whitespace-nowrap">
            Subscribe Now
          </button>
        </form>
        <p className="text-white/40 text-sm mt-6 font-medium">Join 10,000+ subscribers. No spam, ever.</p>
      </div>
    </section>
  );
}
