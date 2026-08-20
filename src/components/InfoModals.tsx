import React from 'react';
import { X, Sparkles, Bot, Briefcase, Building2, Check, ArrowRight, PhoneCall } from 'lucide-react';

interface InfoModalProps {
  type: 'ai-university' | 'ai-kids' | 'services' | 'cowork-space' | null;
  onClose: () => void;
  onOpenEnroll: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({ type, onClose, onOpenEnroll }) => {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white border border-[#E5E7EB] rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative text-[#101018] max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#F8F8F8] flex items-center justify-center text-[#6B7280] hover:text-[#101018] hover:bg-[#0088F8]/10 transition-colors cursor-pointer border border-[#E5E7EB]"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {/* AI University View */}
        {type === 'ai-university' && (
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#0088F8]/10 border border-[#0088F8]/30 flex items-center justify-center text-[#0088F8]">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-extrabold text-[#101018] font-['Sora']">
                  TI AI University
                </h3>
                <p className="text-xs text-[#0088F8] font-mono font-semibold">
                  DEGREE-LEVEL PRACTICAL AI TRACKS
                </p>
              </div>
            </div>

            <p className="text-sm text-[#6B7280] leading-relaxed">
              The AI University is TI&apos;s specialized research &amp; deployment academy. Learn to build custom fine-tuned LLMs, enterprise agent frameworks (LangChain, AutoGen, LlamaIndex), neural networks, and scalable automated intelligence systems.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-[#F8F8F8] border border-[#E5E7EB] p-3.5 rounded-xl">
                <div className="font-bold text-[#0088F8] mb-1">GenAI &amp; Agent Systems</div>
                <div className="text-[#6B7280]">Multi-agent swarms, tool calling, and RAG databases.</div>
              </div>
              <div className="bg-[#F8F8F8] border border-[#E5E7EB] p-3.5 rounded-xl">
                <div className="font-bold text-[#0088F8] mb-1">Deep Learning &amp; PyTorch</div>
                <div className="text-[#6B7280]">Computer vision, NLP pipelines, and model fine-tuning.</div>
              </div>
            </div>

            <div className="pt-3 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  onClose();
                  onOpenEnroll();
                }}
                className="flex-1 bg-gradient-to-r from-[#0088F8] to-[#0068F0] hover:opacity-90 text-white font-bold py-3 rounded-xl text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-md shadow-[#0088F8]/20"
              >
                <span>Apply to AI University</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* AI Kids View */}
        {type === 'ai-kids' && (
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#0088F8]/10 border border-[#0088F8]/30 flex items-center justify-center text-[#0088F8]">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-extrabold text-[#101018] font-['Sora']">
                  AI Kids &amp; Junior Coders
                </h3>
                <p className="text-xs text-[#0088F8] font-mono font-semibold">
                  AGES 8–16 • CODING, ROBOTICS &amp; CREATIVITY
                </p>
              </div>
            </div>

            <p className="text-sm text-[#6B7280] leading-relaxed">
              Empower your children with 21st-century digital intelligence. Our AI Kids program fosters computational thinking, game development, Python basics, and creative AI prompt engineering in an engaging, gamified environment.
            </p>

            <div className="space-y-2.5 text-xs text-[#6B7280]">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#0088F8]" />
                <span>Scratch &amp; Block-based Logic + Game Design</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#0088F8]" />
                <span>AI Prompt Art &amp; Creative Storytelling</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#0088F8]" />
                <span>Junior Python &amp; STEM Robotics Workshops</span>
              </div>
            </div>

            <div className="pt-3 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  onClose();
                  onOpenEnroll();
                }}
                className="flex-1 bg-gradient-to-r from-[#0088F8] to-[#0068F0] hover:opacity-90 text-white font-bold py-3 rounded-xl text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-md shadow-[#0088F8]/20"
              >
                <span>Enroll in AI Kids Summer/Weekend Batch</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Services View */}
        {type === 'services' && (
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#0088F8]/10 border border-[#0088F8]/30 flex items-center justify-center text-[#0088F8]">
                <Briefcase className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-extrabold text-[#101018] font-['Sora']">
                  TI Digital Agency Services
                </h3>
                <p className="text-xs text-[#0088F8] font-mono font-semibold">
                  GLOBAL DEVELOPMENT &amp; GROWTH SOLUTIONS
                </p>
              </div>
            </div>

            <p className="text-sm text-[#6B7280] leading-relaxed">
              In addition to education, Techrution Institute operates a top-tier digital agency delivering software engineering, AI automation workflows, high-converting e-commerce funnels, and enterprise SaaS development.
            </p>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-[#F8F8F8] border border-[#E5E7EB] p-3 rounded-xl text-[#101018]">
                • Custom Web &amp; Mobile Apps
              </div>
              <div className="bg-[#F8F8F8] border border-[#E5E7EB] p-3 rounded-xl text-[#101018]">
                • AI &amp; n8n Automation Workflows
              </div>
              <div className="bg-[#F8F8F8] border border-[#E5E7EB] p-3 rounded-xl text-[#101018]">
                • Shopify &amp; E-Commerce Stores
              </div>
              <div className="bg-[#F8F8F8] border border-[#E5E7EB] p-3 rounded-xl text-[#101018]">
                • Performance Marketing &amp; SEO
              </div>
            </div>

            <div className="pt-3 flex flex-col sm:flex-row gap-3">
              <a
                href="https://wa.me/923136024723?text=Hi%20TI%2C%20I%20want%20to%20hire%20your%20agency%20for%20a%20project"
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-gradient-to-r from-[#0088F8] to-[#0068F0] hover:opacity-90 text-white font-bold py-3 rounded-xl text-sm flex items-center justify-center gap-2 transition-colors shadow-md shadow-[#0088F8]/20"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Discuss a Client Project</span>
              </a>
            </div>
          </div>
        )}

        {/* Coworking Space View */}
        {type === 'cowork-space' && (
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#0088F8]/10 border border-[#0088F8]/30 flex items-center justify-center text-[#0088F8]">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-extrabold text-[#101018] font-['Sora']">
                  TI Coworking Campus
                </h3>
                <p className="text-xs text-[#0088F8] font-mono font-semibold">
                  TECHRUTION HEADQUARTERS
                </p>
              </div>
            </div>

            <p className="text-sm text-[#6B7280] leading-relaxed">
              A high-productivity tech workspace designed for developers, remote workers, freelancers, and startup founders. Enjoy uninterrupted fiber internet, backup electricity, private meeting rooms, ergonomic workstations, and a thriving community.
            </p>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-[#F8F8F8] border border-[#E5E7EB] p-3 rounded-xl text-[#101018]">
                ⚡ 100% Uninterrupted Power Backup
              </div>
              <div className="bg-[#F8F8F8] border border-[#E5E7EB] p-3 rounded-xl text-[#101018]">
                🚀 High-Speed Dual Fiber Internet
              </div>
              <div className="bg-[#F8F8F8] border border-[#E5E7EB] p-3 rounded-xl text-[#101018]">
                ☕ Unlimited Tea &amp; Coffee Bar
              </div>
              <div className="bg-[#F8F8F8] border border-[#E5E7EB] p-3 rounded-xl text-[#101018]">
                🎙️ Meeting &amp; Podcast Rooms
              </div>
            </div>

            <div className="pt-3 flex flex-col sm:flex-row gap-3">
              <a
                href="https://wa.me/923136024723?text=Hi%20TI%2C%20I%20want%20to%20book%20a%20free%20trial%20day%20at%20the%20coworking%20space"
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-gradient-to-r from-[#0088F8] to-[#0068F0] hover:opacity-90 text-white font-bold py-3 rounded-xl text-sm flex items-center justify-center gap-2 transition-colors shadow-md shadow-[#0088F8]/20"
              >
                <span>Book a Free Campus Tour / Day Pass</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
