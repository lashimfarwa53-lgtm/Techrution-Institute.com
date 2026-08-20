import React from 'react';
import { Users, GraduationCap, Globe, Sparkles } from 'lucide-react';

export const StatsSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-[#101018] text-white border-t border-b border-[#282830] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,136,248,0.08),transparent_70%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0088F8]/20 border border-[#0088F8]/40 text-[#0098F8] text-xs font-mono font-bold uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>EXCELLENCE IN EDUCATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Sora']">
            Why Learn with <span className="text-[#0088F8]">TI?</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            We provide practical, mentor-led tech education tailored for high-income freelance, remote jobs, and entrepreneurial careers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          {/* Stat 1 */}
          <div className="bg-[#181822] border border-[#282830] hover:border-[#0088F8]/50 p-8 rounded-2xl text-center group transition-all shadow-lg">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#0088F8]/20 border border-[#0088F8]/30 flex items-center justify-center text-[#0088F8] mb-4 group-hover:scale-110 transition-transform">
              <Users className="w-7 h-7" />
            </div>
            <div className="text-4xl sm:text-5xl font-extrabold text-white font-['Sora'] tracking-tight">
              5,000<span className="text-[#0088F8]">+</span>
            </div>
            <div className="text-xs sm:text-sm font-semibold text-slate-300 uppercase tracking-wider font-mono mt-2">
              STUDENTS TRAINED
            </div>
          </div>

          {/* Stat 2 */}
          <div className="bg-[#181822] border border-[#282830] hover:border-[#0088F8]/50 p-8 rounded-2xl text-center group transition-all shadow-lg">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#0088F8]/20 border border-[#0088F8]/30 flex items-center justify-center text-[#0088F8] mb-4 group-hover:scale-110 transition-transform">
              <GraduationCap className="w-7 h-7" />
            </div>
            <div className="text-4xl sm:text-5xl font-extrabold text-white font-['Sora'] tracking-tight">
              25<span className="text-[#0088F8]">+</span>
            </div>
            <div className="text-xs sm:text-sm font-semibold text-slate-300 uppercase tracking-wider font-mono mt-2">
              EXPERT INSTRUCTORS
            </div>
          </div>

          {/* Stat 3 */}
          <div className="bg-[#181822] border border-[#282830] hover:border-[#0088F8]/50 p-8 rounded-2xl text-center group transition-all shadow-lg">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#0088F8]/20 border border-[#0088F8]/30 flex items-center justify-center text-[#0088F8] mb-4 group-hover:scale-110 transition-transform">
              <Globe className="w-7 h-7" />
            </div>
            <div className="text-4xl sm:text-5xl font-extrabold text-white font-['Sora'] tracking-tight">
              100<span className="text-[#0088F8]">+</span>
            </div>
            <div className="text-xs sm:text-sm font-semibold text-slate-300 uppercase tracking-wider font-mono mt-2">
              GLOBAL PROJECTS
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
