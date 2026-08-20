import React from 'react';
import { X, ZoomIn, Check } from 'lucide-react';

interface ImageLightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  imgSrc: string;
}

export const ImageLightboxModal: React.FC<ImageLightboxModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-lg animate-in fade-in duration-200">
      <div className="relative max-w-5xl w-full bg-[#082D28] border border-[#087A6D] rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header bar */}
        <div className="px-6 py-4 border-b border-[#087A6D]/40 flex items-center justify-between bg-[#051c19]">
          <div className="flex items-center gap-2">
            <ZoomIn className="w-4 h-4 text-[#43D99A]" />
            <span className="text-sm font-bold text-white font-mono uppercase tracking-wider">
              Course Syllabus &amp; Curriculum Breakdown
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#082D28] flex items-center justify-center text-slate-300 hover:text-white hover:bg-[#087A6D] transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Box */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 flex flex-col items-center justify-center">
          <div className="w-full max-w-3xl border border-[#087A6D] rounded-2xl p-6 sm:p-10 bg-[#051c19] shadow-2xl text-white">
            {/* Header of infographic in modal */}
            <div className="text-center pb-6 border-b border-[#087A6D]/40">
              <div className="text-xs font-mono font-bold text-[#43D99A] tracking-widest uppercase">
                TECHRUTION INSTITUTE (TI)
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-1 font-['Sora'] uppercase tracking-tight">
                ARTIFICIAL INTELLIGENCE FOR ALL
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-xl mx-auto">
                Comprehensive 3-Month Industry Certified Professional Specialization
              </p>
            </div>

            {/* Grid Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6 text-xs">
              <div className="bg-[#082D28] border border-[#087A6D] p-4 rounded-xl space-y-2">
                <div className="text-sm font-bold text-[#43D99A]">MODULE 1</div>
                <div className="font-semibold text-white">AI Foundations</div>
                <ul className="text-slate-300 space-y-1.5 pt-1">
                  <li>• What is AI &amp; Real Applications</li>
                  <li>• ChatGPT &amp; Prompt Engineering</li>
                  <li>• AI Video/Audio (Sora &amp; VEO)</li>
                </ul>
              </div>

              <div className="bg-[#082D28] border border-[#087A6D] p-4 rounded-xl space-y-2">
                <div className="text-sm font-bold text-[#43D99A]">MODULE 2</div>
                <div className="font-semibold text-white">Modern AI Stack</div>
                <ul className="text-slate-300 space-y-1.5 pt-1">
                  <li>• AI Art, Midjourney &amp; Characters</li>
                  <li>• Social Media &amp; Viral Content</li>
                  <li>• AI Research &amp; Study Tools</li>
                </ul>
              </div>

              <div className="bg-[#082D28] border border-[#087A6D] p-4 rounded-xl space-y-2">
                <div className="text-sm font-bold text-[#43D99A]">MODULE 3</div>
                <div className="font-semibold text-white">AI Agent Build</div>
                <ul className="text-slate-300 space-y-1.5 pt-1">
                  <li>• Final Project &amp; Showcase</li>
                  <li>• Portfolio &amp; Global Earning</li>
                  <li>• Monetize AI Systems</li>
                </ul>
              </div>
            </div>

            {/* Mandatory Internship Banner */}
            <div className="bg-[#087A6D]/30 border border-[#43D99A]/50 rounded-xl p-4 text-center">
              <div className="text-sm sm:text-base font-extrabold text-[#43D99A] uppercase font-mono tracking-wider">
                01 MONTH INTERNSHIP IS A MANDATORY COMPONENT OF THIS COURSE
              </div>
              <p className="text-xs text-slate-300 mt-1">
                Gain guaranteed agency experience with live client projects and mentor code reviews.
              </p>
            </div>

            {/* Footer Contact bar */}
            <div className="mt-6 pt-4 border-t border-[#087A6D]/40 flex flex-wrap items-center justify-between text-xs font-mono text-slate-300 gap-2">
              <div className="flex items-center gap-2 text-[#43D99A]">
                <Check className="w-4 h-4" />
                <span>Verified TI Credential</span>
              </div>
              <div>📞 +923136024723 | jonibaba868@gmail.com</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
