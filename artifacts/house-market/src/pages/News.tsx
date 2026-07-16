import React from 'react';
import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { articles } from '@/data';
import { ArticleCard } from '@/components/shared/ArticleCard';
import { Link } from 'wouter';

const News = () => {
  const featuredArticle = articles[0];
  const otherArticles = articles.slice(1);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">News & articles</h1>
            <p className="text-gray-500 text-lg">
              Read the latest news, updates, and articles about the real estate market.
            </p>
          </div>

          {/* Hero Article Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
            <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden">
              <img src={featuredArticle.image} alt={featuredArticle.title} className="w-full h-full object-cover" />
            </div>
            
            <div className="flex flex-col gap-6 justify-center">
              {otherArticles.map(article => (
                <Link key={article.id} href={`/news/${article.id}`} className="group block border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                  <h3 className="text-2xl font-bold group-hover:text-primary transition-colors mb-3 line-clamp-2">{article.title}</h3>
                  <div className="flex items-center gap-3">
                    <span className="bg-gray-100 px-3 py-1 rounded-full text-xs font-semibold text-gray-700">
                      {article.tag}
                    </span>
                    <span className="text-gray-400 text-sm">{article.date}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Popular Posts */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-8">Popular posts</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {articles.map((article, i) => (
                <ArticleCard key={`pop-${i}`} article={article} compact />
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default News;