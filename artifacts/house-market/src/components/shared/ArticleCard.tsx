import React from 'react';
import { Article } from '@/data';
import { Link } from 'wouter';
import { motion } from 'framer-motion';

interface ArticleCardProps {
  article: Article;
  compact?: boolean;
}

export function ArticleCard({ article, compact = false }: ArticleCardProps) {
  if (compact) {
    return (
      <Link href={`/news/${article.id}`}>
        <motion.div 
          className="group cursor-pointer bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all"
          whileHover={{ y: -2 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-gray-100 px-3 py-1 rounded-full text-xs font-semibold text-gray-700">
              {article.tag}
            </span>
            <span className="text-gray-400 text-sm">{article.date}</span>
          </div>
          <h3 className="text-xl font-bold mb-3 group-hover:text-primary line-clamp-2">{article.title}</h3>
          <p className="text-gray-500 line-clamp-2 text-sm">{article.excerpt}</p>
        </motion.div>
      </Link>
    );
  }

  return (
    <Link href={`/news/${article.id}`}>
      <motion.div 
        className="group cursor-pointer flex flex-col gap-4"
        whileHover={{ y: -5 }}
        transition={{ duration: 0.2 }}
      >
        {article.image && (
          <div className="relative aspect-[16/10] rounded-3xl overflow-hidden bg-gray-100">
            <img 
              src={article.image} 
              alt={article.title} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        )}
        
        <div className="flex items-center gap-3">
          <span className="bg-gray-100 px-3 py-1 rounded-full text-xs font-semibold text-gray-700">
            {article.tag}
          </span>
          <span className="text-gray-400 text-sm">{article.date}</span>
        </div>
        
        <h3 className="text-2xl font-bold group-hover:text-primary transition-colors leading-tight">
          {article.title}
        </h3>
        
        <p className="text-gray-500 line-clamp-2">
          {article.excerpt}
        </p>
      </motion.div>
    </Link>
  );
}