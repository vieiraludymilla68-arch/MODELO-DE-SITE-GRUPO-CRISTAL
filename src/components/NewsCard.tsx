import React from 'react';
import { Link } from 'react-router-dom';
import { NewsItem } from '../types';
import { cn } from '../lib/utils';
import { Play } from 'lucide-react';

interface NewsCardProps {
  news: NewsItem;
  variant?: 'large' | 'medium' | 'small' | 'horizontal';
  className?: string;
}

const NewsCard: React.FC<NewsCardProps> = ({ news, variant = 'medium', className }) => {
  const isLarge = variant === 'large';
  const isHorizontal = variant === 'horizontal';

  return (
    <Link
      to={`/noticia/${news.id}`}
      className={cn(
        "group block bg-white overflow-hidden transition-all",
        isHorizontal ? "flex gap-4 border-b border-gray-100 pb-6 mb-6 last:border-0" : "rounded-none mb-8",
        className
      )}
    >
      <div className={cn(
        "relative overflow-hidden flex-shrink-0",
        isLarge ? "aspect-[16/9] mb-4" : isHorizontal ? "w-32 sm:w-48 aspect-[4/3]" : "aspect-[4/3] mb-3"
      )}>
        <img
          src={news.imageUrl}
          alt={news.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        {news.videoUrl && (
          <div className="absolute bottom-2 left-2 bg-black/60 text-white px-2 py-1 rounded flex items-center gap-1 text-[10px] font-black uppercase tracking-widest">
            <Play size={10} fill="currentColor" />
            <span>Vídeo</span>
          </div>
        )}
      </div>

      <div className={cn(
        "flex flex-col justify-center",
        isLarge ? "px-0" : isHorizontal ? "flex-1" : ""
      )}>
        <div className="flex items-center gap-2 mb-2">
          <span className={cn(
            "text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-sm shadow-sm",
            news.category === 'Polícia' ? "bg-red-600 text-white" :
            news.category === 'Política' ? "bg-blue-700 text-white" :
            news.category === 'Economia' ? "bg-green-600 text-white" :
            news.category === 'Esportes' ? "bg-orange-500 text-white" :
            "bg-cristal-blue text-white"
          )}>
            {news.category}
          </span>
          <div className="h-px flex-1 bg-gray-100" />
        </div>
        
        <h3 className={cn(
          isLarge ? "news-title-hero" : "news-title-list",
          "mb-2 group-hover:text-cristal-vibrant-blue transition-colors"
        )}>
          {news.title}
        </h3>
        
        {(isLarge || isHorizontal) && (
          <p className="news-summary line-clamp-2 mb-3">
            {news.summary}
          </p>
        )}

        <div className="flex items-center text-[10px] text-gray-400 font-black uppercase tracking-[0.2em]">
          <span>{new Date(news.publishedAt).toLocaleDateString('pt-BR')}</span>
          <span className="mx-2 text-cristal-blue">•</span>
          <span>{news.author}</span>
        </div>
      </div>
    </Link>
  );
};

export default NewsCard;
