import React from 'react';
import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { articles } from '@/data';
import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';

const LatestNews = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-5xl font-bold mb-6">Our latest news</h1>
            <p className="text-gray-500 text-lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.
            </p>
          </div>

          {/* Mosaic Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-auto lg:h-[700px]">
            {/* Top Left - Large Photo */}
            <div className="relative rounded-3xl overflow-hidden h-64 lg:h-auto">
              <img src={articles[0].image} alt="News 1" className="w-full h-full object-cover" />
            </div>

            {/* Top Right - Article Card */}
            <div className="bg-gray-50 rounded-3xl p-10 flex flex-col justify-center h-full group">
              <div className="flex items-center gap-3 mb-6">
                <span className="bg-white px-3 py-1 rounded-full text-xs font-semibold text-gray-700 shadow-sm">
                  {articles[0].tag}
                </span>
                <span className="text-gray-400 text-sm">{articles[0].date}</span>
              </div>
              <h2 className="text-3xl font-bold mb-4 line-clamp-2">{articles[0].title}</h2>
              <p className="text-gray-500 mb-8 line-clamp-3 leading-relaxed">{articles[0].excerpt}</p>
              
              <div className="flex items-center justify-between mt-auto">
                {articles[0].author && (
                  <div className="flex items-center gap-3">
                    <img src={articles[0].author.avatar} alt={articles[0].author.name} className="w-10 h-10 rounded-full object-cover" />
                    <span className="font-medium">{articles[0].author.name}</span>
                  </div>
                )}
                <Link href={`/news/${articles[0].id}`} className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>

            {/* Bottom Left - Article Card */}
            <div className="bg-gray-50 rounded-3xl p-10 flex flex-col justify-center h-full group">
              <div className="flex items-center gap-3 mb-6">
                <span className="bg-white px-3 py-1 rounded-full text-xs font-semibold text-gray-700 shadow-sm">
                  {articles[1].tag}
                </span>
                <span className="text-gray-400 text-sm">{articles[1].date}</span>
              </div>
              <h2 className="text-3xl font-bold mb-4 line-clamp-2">{articles[1].title}</h2>
              <p className="text-gray-500 mb-8 line-clamp-3 leading-relaxed">{articles[1].excerpt}</p>
              
              <div className="flex items-center justify-between mt-auto">
                {articles[1].author && (
                  <div className="flex items-center gap-3">
                    <img src={articles[1].author.avatar} alt={articles[1].author.name} className="w-10 h-10 rounded-full object-cover" />
                    <span className="font-medium">{articles[1].author.name}</span>
                  </div>
                )}
                <Link href={`/news/${articles[1].id}`} className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>

            {/* Bottom Right - Split Photos */}
            <div className="grid grid-cols-2 gap-6">
              <div className="relative rounded-3xl overflow-hidden">
                <img src={articles[2].image} alt="News 3" className="w-full h-full object-cover" />
              </div>
              <div className="relative rounded-3xl overflow-hidden">
                <img src={articles[3].image} alt="News 4" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default LatestNews;