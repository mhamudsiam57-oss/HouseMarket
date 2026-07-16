import React from 'react';
import { motion } from 'framer-motion';
import { articles } from '@/data';
import { ArrowRight } from 'lucide-react';

export default function Blog() {
  return (
    <section id="blog" className="py-24 px-4 sm:px-6 md:px-12 max-w-[1440px] mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">Latest From Our Blog</h2>
          <p className="text-gray-500 font-medium max-w-xl text-lg">
            Stay updated with real estate market trends, tips, and company news.
          </p>
        </div>
        <div className="flex gap-2">
          {['All', 'News', 'Tips', 'Market'].map((filter, i) => (
            <button key={filter} className={`px-5 py-2 rounded-full text-sm font-bold transition-colors ${i === 0 ? 'bg-[#111] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {articles.slice(0, 3).map((article, i) => (
          <motion.div
            key={article.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group cursor-pointer flex flex-col gap-6"
          >
            <div className="relative rounded-[2rem] overflow-hidden aspect-[4/3]">
              <img 
                src={article.image} 
                alt={article.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#111]">
                {article.tag}
              </div>
            </div>
            
            <div>
              <div className="text-gray-400 text-sm font-bold mb-3">{article.date}</div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-[#c9a84c] transition-colors line-clamp-2 leading-snug">
                {article.title}
              </h3>
              <p className="text-gray-500 font-medium mb-6 line-clamp-2">
                {article.excerpt}
              </p>
              
              <div className="flex items-center justify-between">
                {article.author ? (
                  <div className="flex items-center gap-3">
                    <img src={article.author.avatar} alt={article.author.name} className="w-10 h-10 rounded-full object-cover" />
                    <span className="font-bold text-sm">{article.author.name}</span>
                  </div>
                ) : <div />}
                
                <span className="flex items-center gap-1 text-sm font-bold text-[#111] group-hover:text-[#c9a84c] transition-colors">
                  Read More <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
