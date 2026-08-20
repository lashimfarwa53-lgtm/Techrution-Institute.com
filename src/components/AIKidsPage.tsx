import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  Check,
  Play,
  Code2,
  Video,
  CheckCircle2,
  Lock,
  Users,
  Award,
  Zap,
  MessageCircle,
  X,
  Plus
} from 'lucide-react';
import { EditableVideo, EditableImage } from './EditableMedia';

interface AIKidsPageProps {
  onOpenEnroll: (courseId?: string) => void;
  onSelectCoursesTab: () => void;
}

export const AIKidsPage: React.FC<AIKidsPageProps> = ({
  onOpenEnroll,
  onSelectCoursesTab,
}) => {
  // Video player modal for success stories
  const [activeStoryVideo, setActiveStoryVideo] = useState<{
    title: string;
    videoUrl: string;
  } | null>(null);

  // Success Stories (Hall of Fame)
  const SUCCESS_STORIES = [
    {
      id: 1,
      title: 'Kids AI summer camp at TI Multan',
      project: 'Young AI Builder',
      author: 'Talha Hameed',
      img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1',
    },
    {
      id: 2,
      title: 'Summer Tech Program for Kids',
      project: 'Future Tech Leader',
      author: 'Talha Hameed',
      img: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=80',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1',
    },
    {
      id: 3,
      title: 'Meet Ibrahim, Kids technology Summer',
      project: 'AI Creative Star',
      author: 'Talha Hameed',
      img: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=600&q=80',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1',
    },
    {
      id: 4,
      title: 'Meet Inshaal, a student at our Kids AI',
      project: 'Digital Innovator',
      author: 'Talha Hameed',
      img: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=600&q=80',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1',
    },
    {
      id: 5,
      title: 'Smart People Learn AI Today',
      project: 'Coding Prodigy',
      author: 'Talha Hameed',
      img: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=600&q=80',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1',
    },
    {
      id: 6,
      title: 'Turn Your Creativity into Cash',
      project: 'AI Content Creator',
      author: 'Talha Hameed',
      img: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1',
    },
    {
      id: 7,
      title: 'Building Young AI Minds - Our Mission',
      project: 'Next Gen Architect',
      author: 'Talha Hameed',
      img: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1',
    },
  ];

  // 8 Safe AI Tools
  const SAFE_TOOLS = [
    { name: 'Scratch', role: 'BLOCK-BASED CODING', icon: '🐱' },
    { name: 'ChatGPT', role: 'LOGIC & IDEA PROMPT', icon: '🤖' },
    { name: 'HeyGen', role: 'AI AVATARS & PRESENTERS', icon: '🎭' },
    { name: 'Canva', role: 'UI & DESIGN BASICS', icon: '🎨' },
    { name: 'CapCut', role: 'VIDEO STORYTELLING', icon: '✂️' },
    { name: 'ElevenLabs', role: 'AI VOICEOVERS', icon: '🎙️' },
    { name: 'VEO 3', role: 'AI VIDEO CREATION', icon: '🎬' },
    { name: 'Flow', role: 'AUTOMATION THINKING', icon: '⚙️' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F8F8] text-[#101018] font-sans selection:bg-[#0088F8] selection:text-white">
      {/* 1. Hero Section */}
      <section className="bg-[#101018] text-white py-16 sm:py-24 relative overflow-hidden">
        {/* Background glow & cute robot backdrop */}
        <div className="absolute top-1/2 right-10 -translate-y-1/2 w-96 h-96 bg-[#0088F8]/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-20 left-10 w-80 h-80 bg-[#0098F8]/10 rounded-full blur-[90px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0088F8]/10 border border-[#0088F8]/30 text-[#0098F8] text-xs font-mono font-bold uppercase tracking-wider mb-6">
            <span>✦ TI FUTURE SKILLS PROGRAM</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white font-['Sora'] tracking-tight leading-[1.1]">
            The Future <br />
            <span className="text-[#0088F8]">Needed Builders.</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl mx-auto">
            Beyond basic screen time. We teach kids to <span className="text-[#0088F8] font-semibold underline underline-offset-4">master the art of building</span> using modern AI tools.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-5">
            <button
              onClick={() => onOpenEnroll('ai-kids')}
              className="bg-gradient-to-r from-[#0088F8] to-[#0068F0] hover:opacity-95 text-white font-bold px-8 py-4 rounded-xl text-base shadow-lg shadow-[#0088F8]/30 transition-all cursor-pointer inline-flex items-center gap-2.5"
            >
              <span>Enroll Your Child</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </button>

            <div className="flex items-center gap-3">
              <div className="flex -space-x-2.5">
                <img
                  src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=100&h=100&q=80"
                  alt="Student"
                  className="w-9 h-9 rounded-full border-2 border-[#101018] object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80"
                  alt="Student"
                  className="w-9 h-9 rounded-full border-2 border-[#101018] object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&h=100&q=80"
                  alt="Student"
                  className="w-9 h-9 rounded-full border-2 border-[#101018] object-cover"
                />
              </div>
              <span className="text-xs font-mono font-bold tracking-wider text-[#0098F8] uppercase">
                JOIN THE TRIBE
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Choose Your Path (Two Specialized Pillars) */}
      <section className="py-16 sm:py-24 bg-[#F8F8F8] border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#101018] font-['Sora'] tracking-tight">
              Choose Your <span className="text-[#0088F8]">Path</span>
            </h2>
            <p className="mt-2 text-xs font-mono font-bold text-[#6B7280] tracking-wider uppercase">
              TWO SPECIALIZED PILLARS
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Pillar 1: Think • Code • Build with AI */}
            <div className="bg-white border border-[#E5E7EB] rounded-3xl p-8 shadow-sm hover:border-[#0088F8] hover:shadow-xl transition-all flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#0088F8]/10 text-[#0088F8] text-xs font-mono font-bold uppercase">
                    MODULE 1 • 3 MONTHS
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-[#0088F8]/10 text-[#0088F8] flex items-center justify-center">
                    <Code2 className="w-5 h-5" />
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-extrabold text-[#101018] font-['Sora'] leading-tight">
                    Think • Code • Build with AI
                  </h3>
                  <p className="mt-2 text-sm text-[#6B7280] leading-relaxed">
                    Focus on logic, problem-solving, and building real technical assets.
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="text-xs font-mono font-bold text-[#0088F8] uppercase tracking-wider">
                    CORE SKILLS LEARNED
                  </div>
                  <ul className="space-y-2.5">
                    {[
                      'Scratch & Block Programming',
                      'AI-Assisted Coding Logic',
                      'Building Mini Apps & Websites',
                      'Automation Workflow Thinking',
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#101018]">
                        <CheckCircle2 className="w-4 h-4 text-[#0088F8] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Goal Outcome Box */}
              <div className="mt-8 p-4 rounded-2xl bg-[#F8F8F8] border border-[#E5E7EB]">
                <div className="text-[10px] font-mono text-[#6B7280] font-bold uppercase">
                  GOAL OUTCOME
                </div>
                <div className="text-sm font-bold text-[#101018] font-['Sora'] mt-0.5">
                  Confidence as a Tech Builder.
                </div>
              </div>
            </div>

            {/* Pillar 2: Create • Grow • Earn with AI */}
            <div className="bg-white border border-[#E5E7EB] rounded-3xl p-8 shadow-sm hover:border-[#0088F8] hover:shadow-xl transition-all flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#0088F8]/10 text-[#0088F8] text-xs font-mono font-bold uppercase">
                    MODULE 2 • 3 MONTHS
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-[#0088F8]/10 text-[#0088F8] flex items-center justify-center">
                    <Video className="w-5 h-5" />
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-extrabold text-[#101018] font-['Sora'] leading-tight">
                    Create • Grow • Earn with AI
                  </h3>
                  <p className="mt-2 text-sm text-[#6B7280] leading-relaxed">
                    Focus on creativity, personal branding, and the opportunity mindset.
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="text-xs font-mono font-bold text-[#0088F8] uppercase tracking-wider">
                    CORE SKILLS LEARNED
                  </div>
                  <ul className="space-y-2.5">
                    {[
                      'AI Video & Social Storytelling',
                      'Personal Character Branding',
                      'YouTube Studio Foundation',
                      'The Digital Opportunity Mindset',
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#101018]">
                        <CheckCircle2 className="w-4 h-4 text-[#0088F8] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Goal Outcome Box */}
              <div className="mt-8 p-4 rounded-2xl bg-[#F8F8F8] border border-[#E5E7EB]">
                <div className="text-[10px] font-mono text-[#6B7280] font-bold uppercase">
                  GOAL OUTCOME
                </div>
                <div className="text-sm font-bold text-[#0088F8] font-['Sora'] mt-0.5">
                  Mastery of AI Creativity.
                </div>
              </div>
            </div>
          </div>

          {/* 3. Full Stack Kids AI Program Banner */}
          <div className="mt-12 max-w-5xl mx-auto bg-[#101018] text-white rounded-3xl p-8 sm:p-10 border border-[#282830] shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-[#0088F8]/20 text-[#0098F8] text-xs font-mono font-bold uppercase tracking-wider">
                  ★ BEST VALUE PATH
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold font-['Sora']">
                  Full Stack Kids AI Program
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Stack Module 1 + Module 2 for a full 6-month immersive journey.
                </p>

                <div className="flex items-center gap-3 pt-2">
                  <span className="px-3.5 py-1.5 rounded-lg bg-[#282830] border border-[#0088F8]/30 text-xs font-mono font-semibold text-white uppercase">
                    6 MONTHS
                  </span>
                  <span className="px-3.5 py-1.5 rounded-lg bg-[#282830] border border-[#0088F8]/30 text-xs font-mono font-semibold text-[#0098F8] uppercase">
                    ELITE PORTFOLIO
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#282830] p-6 rounded-2xl border border-[#0088F8]/30 space-y-3">
                <div className="text-xs font-mono font-bold text-[#0098F8] uppercase tracking-wider">
                  PROGRAM BENEFITS
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#0088F8] shrink-0" />
                    <span>Deeper Logic Building</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#0088F8] shrink-0" />
                    <span>Live Project Showcase</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#0088F8] shrink-0" />
                    <span>Exclusive Alumni Access</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#0088F8] shrink-0" />
                    <span>Merit Scholarship Priority</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Success Stories (Hall of Fame) */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-4">
            <div>
              <div className="text-xs font-mono font-bold text-[#6B7280] uppercase tracking-widest mb-2">
                HALL OF FAME
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#101018] font-['Sora']">
                Success <span className="text-[#0088F8]">Stories</span>
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#6B7280] max-w-md italic">
              &ldquo;Empowering the next generation to be producers, not just consumers.&rdquo;
            </p>
          </div>

          {/* Video Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SUCCESS_STORIES.map((story) => (
              <div
                key={story.id}
                className="bg-[#F8F8F8] border border-[#E5E7EB] rounded-3xl overflow-hidden hover:border-[#0088F8] hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <EditableVideo
                    id={`kids_story_${story.id}`}
                    defaultVideoUrl={story.videoUrl}
                    defaultThumbnail={story.img}
                    title={story.title}
                    author={story.author}
                  />

                  <div className="p-5">
                    <span className="inline-block text-[10px] font-mono font-bold text-[#0088F8] uppercase tracking-wider mb-1.5">
                      STUDENT PROJECT
                    </span>
                    <h3 className="font-bold text-base text-[#101018] font-['Sora'] leading-snug">
                      {story.project}
                    </h3>
                    <p className="text-xs text-[#6B7280] mt-1 line-clamp-1">
                      {story.title}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Safe & Supervised AI Tools */}
      <section className="py-16 sm:py-24 bg-[#F8F8F8] border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#101018] font-['Sora'] tracking-tight">
              Safe &amp; Supervised <span className="text-[#0088F8]">AI Tools</span>
            </h2>
            <p className="mt-2 text-xs font-mono font-bold text-[#6B7280] uppercase tracking-wider">
              INDUSTRY TOOLS TAILORED FOR YOUNG MINDS
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {SAFE_TOOLS.map((tool, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E5E7EB] rounded-2xl p-6 text-center shadow-xs hover:border-[#0088F8] hover:shadow-md transition-all flex flex-col items-center justify-between"
              >
                <div className="text-4xl mb-3">{tool.icon}</div>
                <div>
                  <h3 className="font-bold text-base text-[#101018] font-['Sora']">
                    {tool.name}
                  </h3>
                  <div className="text-[10px] font-mono text-[#0088F8] font-bold mt-1 uppercase tracking-wider">
                    {tool.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Parent Assurance & Admission Box */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Parent Assurance */}
            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-4xl sm:text-5xl font-extrabold text-[#101018] font-['Sora'] leading-tight">
                Parent <br />
                <span className="text-[#0088F8]">Assurance</span>
              </h2>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5">
                  <div className="w-6 h-6 rounded-full bg-[#0088F8]/10 text-[#0088F8] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[#101018] font-['Sora']">
                      Safe Tool Usage
                    </h3>
                    <p className="text-xs text-[#6B7280] mt-0.5">
                      Every tool used is vetted for safety and ethical content generation.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-6 h-6 rounded-full bg-[#0088F8]/10 text-[#0088F8] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[#101018] font-['Sora']">
                      Live Mentorship
                    </h3>
                    <p className="text-xs text-[#6B7280] mt-0.5">
                      No pre-recorded fluff. Real builders teaching real skills live.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-6 h-6 rounded-full bg-[#0088F8]/10 text-[#0088F8] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[#101018] font-['Sora']">
                      Project Focus
                    </h3>
                    <p className="text-xs text-[#6B7280] mt-0.5">
                      Your child builds a portfolio, not just a completion certificate.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Admission Status Card */}
            <div className="lg:col-span-6">
              <div className="bg-[#F8F8F8] border border-[#E5E7EB] rounded-3xl p-8 sm:p-10 space-y-6 shadow-sm">
                <h3 className="text-xl sm:text-2xl font-bold text-[#101018] font-['Sora']">
                  Ready to start the journey?
                </h3>

                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-white border border-[#E5E7EB]">
                    <span className="text-xs font-mono text-[#6B7280] uppercase">CURRICULUM</span>
                    <span className="text-xs font-bold text-[#101018]">6 Months / Dual Module</span>
                  </div>

                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-white border border-[#E5E7EB]">
                    <span className="text-xs font-mono text-[#6B7280] uppercase">METHODOLOGY</span>
                    <span className="text-xs font-bold text-[#0088F8] uppercase">BUILDER-FIRST</span>
                  </div>

                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-white border border-[#E5E7EB]">
                    <span className="text-xs font-mono text-[#6B7280] uppercase">ENROLLMENT</span>
                    <span className="text-xs font-bold text-[#0088F8]">Now Open</span>
                  </div>
                </div>

                <a
                  href="https://wa.me/923136024723?text=Hi%20Techrution%20Institute%2C%20I%20want%20to%20enroll%20my%20child%20in%20AI%20Kids%20Program"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-gradient-to-r from-[#0088F8] to-[#0068F0] hover:opacity-90 text-white font-bold py-4 rounded-xl text-sm flex items-center justify-center gap-2 transition-all shadow-md shadow-[#0088F8]/20 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Admission ➔</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Modal Player */}
      {activeStoryVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-white border border-[#E5E7EB] rounded-3xl max-w-3xl w-full p-4 sm:p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm sm:text-base text-[#101018] font-['Sora'] line-clamp-1">
                {activeStoryVideo.title}
              </h3>
              <button
                onClick={() => setActiveStoryVideo(null)}
                className="w-8 h-8 rounded-full bg-[#F8F8F8] flex items-center justify-center text-[#6B7280] hover:text-[#101018] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-black">
              <iframe
                className="w-full h-full"
                src={activeStoryVideo.videoUrl}
                title={activeStoryVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
