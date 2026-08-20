import React from 'react';
import { Sparkles, Calendar, ArrowRight, BookOpen } from 'lucide-react';
import { Article } from '../types';
import { ARTICLES_DATA } from '../data/coursesData';

interface ArticlesSectionProps {
  onSelectArticle: (article: Article) => void;
}

export const ArticlesSection: React.FC<ArticlesSectionProps> = ({ onSelectArticle }) => {
  return (
    <section className="py-16 sm:py-24 bg-[#F8F8F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0088F8]/10 border border-[#0088F8]/30 text-[#0088F8] text-xs font-mono font-bold uppercase mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>INSIGHTS &amp; GUIDES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101018] font-['Sora']">
              Featured <span className="text-[#0088F8]">Articles</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#6B7280] max-w-xl">
              Learn career insights, technical deep dives, and tips from industry experts.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {ARTICLES_DATA.map((art) => (
            <div
              key={art.id}
              onClick={() => onSelectArticle(art)}
              className="bg-white border border-[#E5E7EB] rounded-3xl overflow-hidden shadow-xs hover:border-[#0088F8] hover:shadow-xl hover:shadow-[#0088F8]/10 transition-all duration-300 group flex flex-col justify-between cursor-pointer"
            >
              <div className="p-6 sm:p-8">
                {/* Meta details */}
                <div className="flex items-center gap-4 text-xs font-mono text-[#6B7280] mb-4">
                  <span className="px-2.5 py-1 rounded-md bg-[#0088F8]/10 text-[#0088F8] font-bold uppercase">
                    {art.category}
                  </span>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#0088F8]" />
                    <span>{art.date}</span>
                  </div>
                  {art.readTime && (
                    <span className="text-[#6B7280] font-mono">
                      • {art.readTime}
                    </span>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#101018] group-hover:text-[#0088F8] transition-colors font-['Sora'] leading-snug">
                  {art.title}
                </h3>

                {art.summary && (
                  <p className="mt-3 text-xs sm:text-sm text-[#6B7280] line-clamp-2 leading-relaxed">
                    {art.summary}
                  </p>
                )}
              </div>

              <div className="px-6 sm:px-8 pb-6 pt-4 border-t border-[#E5E7EB] flex items-center justify-between bg-[#F8F8F8]/50">
                <span className="text-xs font-medium text-[#6B7280] flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#0088F8]" />
                  <span>{art.author || 'Techrution Editorial'}</span>
                </span>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectArticle(art);
                  }}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0088F8] group-hover:text-[#0070F8] group-hover:translate-x-1.5 transition-all cursor-pointer"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-4 h-4 text-[#0088F8] group-hover:text-[#0070F8]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
