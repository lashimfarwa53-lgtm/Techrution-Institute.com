import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Course } from '../types';
import { EditableImage } from './EditableMedia';

interface HeroSectionProps {
  featuredCourse: Course;
  onViewCourseDetail: (course: Course) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  featuredCourse,
  onViewCourseDetail,
}) => {
  return (
    <section className="bg-[#101018] text-white py-12 sm:py-16 lg:py-20 relative overflow-hidden">
      {/* Background Subtle Gradient & Glow */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-[#0088F8]/15 blur-[130px] pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-[#0070F8]/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Heading, Description, Checklist & CTA */}
          <div className="lg:col-span-7 space-y-7">
            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-['Sora'] leading-[1.15]">
              AI &amp;{' '}
              <span className="bg-gradient-to-r from-[#0098F8] to-[#0070F8] bg-clip-text text-transparent">
                Automation
              </span>
              <br />
              Mastery
            </h1>

            {/* Subtitle Description */}
            <p className="text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl">
              Don&apos;t just watch the AI revolution—lead it. Our flagship course transforms you into an automation expert, capable of building intelligent systems that scale businesses.
            </p>

            {/* 4 Feature Items (2 Columns) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              {/* Row 1, Col 1 */}
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full border border-[#0088F8]/50 bg-[#101018] flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-[#0088F8] stroke-[3]" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-slate-200">
                  Master GenAI Agents &amp; Chatbots
                </span>
              </div>

              {/* Row 1, Col 2 */}
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full border border-[#0088F8]/50 bg-[#101018] flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-[#0088F8] stroke-[3]" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-slate-200">
                  Automate Workflows with n8n &amp; Zapier
                </span>
              </div>

              {/* Row 2, Col 1 */}
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full border border-[#0088F8]/50 bg-[#101018] flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-[#0088F8] stroke-[3]" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-slate-200">
                  Build AI-Powered SaaS Products
                </span>
              </div>

              {/* Row 2, Col 2 */}
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full border border-[#0088F8]/50 bg-[#101018] flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-[#0088F8] stroke-[3]" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-slate-200">
                  Monetize Your Skills Globally
                </span>
              </div>
            </div>

            {/* View Detail CTA Button */}
            <div className="pt-3">
              <button
                onClick={() => onViewCourseDetail(featuredCourse)}
                className="bg-gradient-to-r from-[#0088F8] to-[#0068F0] hover:from-[#0070F8] hover:to-[#0055D0] text-white font-bold px-8 py-3.5 rounded-xl text-sm sm:text-base inline-flex items-center gap-2.5 shadow-lg shadow-[#0088F8]/30 transition-all duration-200 cursor-pointer active:scale-98"
              >
                <span>View Detail</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>

          {/* Right Column: Exact Robot Touching Holographic HUD */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-lg rounded-3xl overflow-hidden border border-[#282830] bg-[#181822] shadow-2xl p-2 sm:p-3">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3.2] bg-[#101018] flex items-center justify-center">
                {/* Robot Touching Glowing HUD Visual */}
                <EditableImage
                  id="hero_cyber_robot"
                  defaultSrc="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80"
                  alt="AI & Automation Robot Interface"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover mix-blend-luminosity brightness-110 contrast-125"
                />

                {/* Cyber Holographic HUD Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0088F8]/15 to-[#101018]/70 pointer-events-none" />

                {/* Holographic HUD Graphic */}
                <div className="absolute right-3 sm:right-6 top-4 bottom-14 w-1/2 rounded-xl border border-[#0088F8]/40 bg-[#101018]/80 backdrop-blur-xs p-2.5 flex flex-col justify-between pointer-events-none shadow-[0_0_20px_rgba(0,136,248,0.25)]">
                  <div className="flex items-center justify-between text-[9px] font-mono text-[#0098F8]">
                    <span>SYS.AI.AUTO</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0088F8] animate-ping" />
                  </div>

                  {/* Circuit HUD Center Icon */}
                  <div className="my-auto flex flex-col items-center justify-center text-center">
                    <div className="w-12 h-12 rounded-full border border-[#0088F8] flex items-center justify-center shadow-[0_0_12px_#0088F8] animate-pulse">
                      <div className="w-8 h-8 rounded-full border border-dashed border-[#0098F8] flex items-center justify-center text-[10px] font-mono text-white">
                        AI
                      </div>
                    </div>
                    <div className="text-[9px] font-mono text-[#0098F8] mt-1.5 font-bold">
                      NEURAL WORKFLOW
                    </div>
                  </div>

                  {/* Micro mini stats */}
                  <div className="grid grid-cols-2 gap-1 text-[8px] font-mono text-slate-300">
                    <div className="bg-[#101018]/80 p-1 rounded border border-[#0088F8]/20">
                      <span>SYNC: 99.8%</span>
                    </div>
                    <div className="bg-[#101018]/80 p-1 rounded border border-[#0088F8]/20 text-[#0098F8]">
                      <span>ACTIVE</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Status: PREMIUM CONTENT with glowing progress bar */}
                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-[#101018]/95 border border-[#282830] backdrop-blur-md">
                  <div className="text-[11px] font-mono font-bold text-[#0098F8] tracking-wider uppercase mb-1.5">
                    PREMIUM CONTENT
                  </div>
                  {/* Glowing Progress bar */}
                  <div className="w-full h-1.5 bg-[#282830] rounded-full overflow-hidden">
                    <div className="h-full w-3/5 bg-gradient-to-r from-[#0088F8] to-[#0068F0] rounded-full shadow-[0_0_8px_#0088F8]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
