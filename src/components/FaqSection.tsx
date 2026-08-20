import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { FAQS_DATA } from '../data/coursesData';

export const FaqSection: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string>('faq-1');

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? '' : id));
  };

  return (
    <section className="py-16 sm:py-24 bg-[#F8F8F8] border-b border-[#E5E7EB]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0088F8]/10 border border-[#0088F8]/30 text-[#0088F8] text-xs font-mono font-bold uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>GOT QUESTIONS?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101018] font-['Sora']">
            Course <span className="text-[#0088F8]">FAQs</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#6B7280] max-w-xl mx-auto">
            Everything you need to know about our digital programs, schedule, mentorship, and certifications.
          </p>
        </div>

        {/* FAQ Accordions List */}
        <div className="space-y-3.5">
          {FAQS_DATA.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden shadow-xs hover:border-[#0088F8]/40 transition-colors"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full px-6 py-4.5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-[#101018] font-['Sora']">
                    {faq.question}
                  </span>
                  <div className="w-7 h-7 rounded-full bg-[#F8F8F8] flex items-center justify-center text-[#0088F8] flex-shrink-0 border border-[#E5E7EB]">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-[#6B7280] leading-relaxed border-t border-[#E5E7EB] bg-[#F8F8F8]/60">
                    <p className="mt-3">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
