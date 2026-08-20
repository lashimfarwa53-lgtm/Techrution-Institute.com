import React from 'react';
import { X, Calendar, Clock, User, Sparkles, CheckCircle2, ArrowRight, Share2 } from 'lucide-react';
import { Article } from '../types';
import { EditableImage } from './EditableMedia';

interface ArticleModalProps {
  article: Article | null;
  onClose: () => void;
  onOpenEnroll?: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({
  article,
  onClose,
  onOpenEnroll,
}) => {
  if (!article) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white border border-[#E5E7EB] rounded-3xl max-w-3xl w-full shadow-2xl relative text-[#101018] max-h-[90vh] flex flex-col overflow-hidden">
        {/* Top Header Bar */}
        <div className="px-6 py-4 border-b border-[#E5E7EB] flex items-center justify-between bg-[#F8F8F8]">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#0088F8]/10 text-[#0088F8] text-xs font-mono font-bold uppercase">
              {article.category}
            </span>
            <span className="text-xs text-[#6B7280] flex items-center gap-1 font-mono">
              <Clock className="w-3.5 h-3.5 text-[#0088F8]" />
              {article.readTime || '5 min read'}
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#6B7280] hover:text-[#101018] hover:bg-[#0088F8]/10 transition-colors cursor-pointer border border-[#E5E7EB]"
            aria-label="Close article"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {/* Article Title */}
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#101018] font-['Sora'] leading-tight">
            {article.title}
          </h1>

          {/* Author & Date metadata */}
          <div className="flex items-center justify-between flex-wrap gap-3 pb-4 border-b border-[#E5E7EB] text-xs text-[#6B7280]">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[#0088F8]/10 border border-[#0088F8]/30 flex items-center justify-center text-[#0088F8]">
                <User className="w-3.5 h-3.5" />
              </div>
              <span className="font-semibold text-[#101018]">
                {article.author || 'Techrution Institute Editorial'}
              </span>
            </div>

            <div className="flex items-center gap-1.5 font-mono">
              <Calendar className="w-3.5 h-3.5 text-[#0088F8]" />
              <span>Published on {article.date}</span>
            </div>
          </div>

          {/* Featured Image */}
          {article.image && (
            <div className="rounded-2xl overflow-hidden aspect-[16/9] border border-[#E5E7EB] relative">
              <EditableImage
                id={`article_img_${article.id}`}
                defaultSrc={article.image}
                alt={article.title}
                containerClassName="w-full h-full"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Summary Callout Box */}
          {article.summary && (
            <div className="bg-[#0088F8]/10 border-l-4 border-[#0088F8] p-4 sm:p-5 rounded-r-2xl text-xs sm:text-sm text-[#101018] font-medium leading-relaxed">
              <strong>Executive Summary:</strong> {article.summary}
            </div>
          )}

          {/* Main Paragraphs */}
          <div className="space-y-4 text-sm sm:text-base text-[#6B7280] leading-relaxed">
            {article.paragraphs && article.paragraphs.length > 0 ? (
              article.paragraphs.map((p, idx) => (
                <p key={idx} className="text-[#101018]/90">
                  {p}
                </p>
              ))
            ) : (
              <p className="text-[#101018]/90">
                Techrution Institute provides world-class hands-on education tailored to modern industry demands. Through industry-backed curricula, experienced mentors, and live projects, students achieve exceptional career transformation.
              </p>
            )}
          </div>

          {/* Key Takeaways Card */}
          {article.keyTakeaways && article.keyTakeaways.length > 0 && (
            <div className="bg-[#F8F8F8] border border-[#E5E7EB] rounded-2xl p-5 sm:p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#0088F8] uppercase">
                <Sparkles className="w-4 h-4" />
                <span>Key Insights &amp; Career Takeaways</span>
              </div>
              <ul className="space-y-2.5">
                {article.keyTakeaways.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#101018]">
                    <CheckCircle2 className="w-4 h-4 text-[#0088F8] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* CTA Box at Bottom of Article */}
          <div className="bg-[#101018] text-white p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 border border-[#282830]">
            <div>
              <h3 className="font-bold text-base sm:text-lg font-['Sora']">
                Ready to master these skills?
              </h3>
              <p className="text-xs text-slate-300 mt-0.5">
                Enroll in Techrution Institute&apos;s accredited certification cohorts today.
              </p>
            </div>

            {onOpenEnroll && (
              <button
                onClick={() => {
                  onClose();
                  onOpenEnroll();
                }}
                className="bg-gradient-to-r from-[#0088F8] to-[#0068F0] text-white font-bold px-6 py-2.5 rounded-xl text-xs sm:text-sm shrink-0 flex items-center gap-2 hover:opacity-90 transition-opacity cursor-pointer shadow-md shadow-[#0088F8]/20"
              >
                <span>Apply for Admission</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-[#E5E7EB] flex items-center justify-between bg-[#F8F8F8] text-xs text-[#6B7280]">
          <span className="font-mono">Techrution Institute • Knowledge Base</span>
          <button
            onClick={onClose}
            className="font-semibold text-[#0088F8] hover:underline cursor-pointer"
          >
            Close Reader
          </button>
        </div>
      </div>
    </div>
  );
};
