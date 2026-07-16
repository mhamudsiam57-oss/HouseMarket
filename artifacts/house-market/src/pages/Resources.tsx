import React from 'react';
import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { articles } from '@/data';
import { ArticleCard } from '@/components/shared/ArticleCard';
import { Link } from 'wouter';

const Resources = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Left Col - Articles */}
            <div className="lg:col-span-8">
              <h1 className="text-4xl md:text-5xl font-bold mb-12">Resource center</h1>
              <div className="flex flex-col gap-10">
                {articles.slice(0, 2).map((article) => (
                  <Link key={article.id} href={`/news/${article.id}`} className="group flex flex-col sm:flex-row gap-8 items-center border-b border-gray-100 pb-10">
                    <div className="w-full sm:w-1/3 aspect-[4/3] rounded-3xl overflow-hidden flex-shrink-0">
                      <img src={article.image} alt={article.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <div className="flex-1 flex flex-col">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="bg-gray-100 px-3 py-1 rounded-full text-xs font-semibold text-gray-700">
                          {article.tag}
                        </span>
                        <span className="text-gray-400 text-sm">{article.date}</span>
                      </div>
                      <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">{article.title}</h3>
                      <p className="text-gray-500 line-clamp-2">{article.excerpt}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Col - Newsletter */}
            <div className="lg:col-span-4">
              <div className="relative rounded-[2rem] overflow-hidden h-full min-h-[400px] flex flex-col justify-end p-8">
                <img 
                  src="https://images.unsplash.com/photo-1517722014278-c256a91a6fba?w=800&q=80" 
                  alt="Newsletter" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/20"></div>
                
                <div className="relative z-10 text-white text-center">
                  <h3 className="text-2xl font-bold mb-4">Subscribe to our newsletter</h3>
                  <p className="text-white/80 mb-6 text-sm">Stay up to date with the latest news, resources, and updates from HouseMarket.</p>
                  
                  <div className="flex flex-col gap-3">
                    <input 
                      type="email" 
                      placeholder="Email address" 
                      className="w-full bg-white/10 border border-white/20 rounded-full px-5 py-3 outline-none focus:bg-white/20 transition-colors text-white placeholder:text-white/50"
                    />
                    <button className="w-full bg-white text-black font-bold py-3 rounded-full hover:bg-gray-100 transition-colors">
                      Subscribe
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Latest posts */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-gray-50 rounded-[3rem] p-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
            <h2 className="text-3xl font-bold">Latest posts</h2>
            <div className="flex flex-wrap gap-2">
              {['All', 'Resources', 'Articles', 'News'].map((filter, i) => (
                <button 
                  key={filter}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${i === 0 ? 'bg-primary text-primary-foreground' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {articles.map((article, i) => (
              <ArticleCard key={`latest-${i}`} article={article} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Resources;