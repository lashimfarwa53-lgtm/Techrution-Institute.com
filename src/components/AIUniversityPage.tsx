import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  Check,
  Play,
  Sliders,
  Terminal,
  Bot,
  Layers,
  Megaphone,
  Star,
  Coins,
  Crosshair,
  Shield,
  Briefcase,
  Clock,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Cpu,
  Zap,
  Globe,
  Video,
  Send,
  MessageCircle
} from 'lucide-react';
import { EditableImage, EditableVideo } from './EditableMedia';

interface AIUniversityPageProps {
  onOpenEnroll: (courseId?: string) => void;
  onSelectCoursesTab: () => void;
}

export const AIUniversityPage: React.FC<AIUniversityPageProps> = ({
  onOpenEnroll,
  onSelectCoursesTab,
}) => {
  // Video state & custom video manager
  const [customVideoUrl, setCustomVideoUrl] = useState<string>(() => {
    return localStorage.getItem('ti_ai_university_video_url') || '';
  });
  const [videoInputUrl, setVideoInputUrl] = useState<string>('');
  const [showVideoModal, setShowVideoModal] = useState<boolean>(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState<boolean>(false);

  // Helper to extract video embed URL (Facebook & YouTube)
  const getEmbedUrl = (url: string) => {
    if (!url) return '';
    const trimmed = url.trim();

    // Facebook Video Embed support
    if (
      trimmed.includes('facebook.com') ||
      trimmed.includes('fb.watch') ||
      trimmed.includes('fb.com') ||
      trimmed.includes('fb.me')
    ) {
      if (trimmed.includes('facebook.com/plugins/video.php')) {
        return trimmed;
      }
      return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(trimmed)}&show_text=0&autoplay=1`;
    }

    // YouTube Embed
    if (trimmed.includes('youtube.com/embed/')) return trimmed.includes('autoplay') ? trimmed : `${trimmed}${trimmed.includes('?') ? '&' : '?'}autoplay=1`;
    if (trimmed.includes('youtu.be/')) {
      const id = trimmed.split('youtu.be/')[1]?.split('?')[0];
      return `https://www.youtube.com/embed/${id}?autoplay=1`;
    }
    if (trimmed.includes('youtube.com/watch')) {
      try {
        const urlObj = new URL(trimmed);
        const id = urlObj.searchParams.get('v');
        return id ? `https://www.youtube.com/embed/${id}?autoplay=1` : trimmed;
      } catch {
        return trimmed;
      }
    }
    if (trimmed.includes('youtube.com/shorts/')) {
      const id = trimmed.split('youtube.com/shorts/')[1]?.split('?')[0];
      return `https://www.youtube.com/embed/${id}?autoplay=1`;
    }
    return trimmed;
  };

  const handleSaveCustomVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (videoInputUrl.trim()) {
      const formatted = getEmbedUrl(videoInputUrl.trim());
      setCustomVideoUrl(formatted);
      localStorage.setItem('ti_ai_university_video_url', formatted);
      setShowVideoModal(false);
      setIsVideoPlaying(true);
    }
  };

  const handleRemoveCustomVideo = () => {
    setCustomVideoUrl('');
    localStorage.removeItem('ti_ai_university_video_url');
    setIsVideoPlaying(false);
    setShowVideoModal(false);
  };

  // Growth track & roadmap accordions state
  const [activeGrowthTrack, setActiveGrowthTrack] = useState<'intermediate' | 'professional'>('professional');
  const [openRoadmapId, setOpenRoadmapId] = useState<number>(1);

  // Application form state
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const toggleRoadmap = (id: number) => {
    setOpenRoadmapId((prev) => (prev === id ? 0 : id));
  };

  const handleLaunchApplication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName || !applicantEmail) return;
    setFormSubmitted(true);
  };

  // 10 Core Pillars
  const CORE_PILLARS = [
    {
      id: 1,
      title: 'AI Tools Mastery',
      desc: 'Master 50+ cutting-edge AI tools for every professional task.',
      icon: Sliders,
    },
    {
      id: 2,
      title: 'AI Automation',
      desc: 'Build complex enterprise workflows with n8n and Zapier.',
      icon: Terminal,
    },
    {
      id: 3,
      title: 'AI Agents',
      desc: 'Develop autonomous multi-agent systems for business operations.',
      icon: Bot,
    },
    {
      id: 4,
      title: 'WordPress + Funnels',
      desc: 'Build high-converting AI-powered digital assets and websites.',
      icon: Layers,
    },
    {
      id: 5,
      title: 'Paid Ads',
      desc: 'Scale businesses with AI-optimized campaigns on Meta and Google.',
      icon: Megaphone,
    },
    {
      id: 6,
      title: 'Personal Branding',
      desc: 'Establish authority and high-ticket positioning in the new AI economy.',
      icon: Star,
    },
    {
      id: 7,
      title: 'Content Monetization',
      desc: 'Turn AI outputs into sustainable recurring income streams.',
      icon: Coins,
    },
    {
      id: 8,
      title: 'Client Hunting',
      desc: 'Advanced outreach, lead scoring, and automated sales systems.',
      icon: Crosshair,
    },
    {
      id: 9,
      title: 'Soft Skills & Ethics',
      desc: 'Leadership, executive communication, and ethical AI practice mastery.',
      icon: Shield,
    },
    {
      id: 10,
      title: 'Real-World Projects',
      desc: 'Graduate with a verified portfolio of live deployed AI systems.',
      icon: Briefcase,
    },
  ];

  // Roadmap Stages
  const ROADMAP_STAGES = [
    {
      id: 1,
      number: '01',
      title: 'AI Foundation & Second Brain',
      subtitle: 'Master the logic of AI as an extension of your mind.',
      topics: ['Art of Prompting', 'Persona Adoption', 'AI for Research', 'Ethics & Hallucinations'],
    },
    {
      id: 2,
      number: '02',
      title: 'The Content Studio',
      subtitle: 'Produce professional media without a production team.',
      topics: ['AI Avatars & Video', 'Image Generation Masterclass', 'Voice & Audio Synthesis'],
    },
    {
      id: 3,
      number: '03',
      title: 'WordPress & AI Funnels',
      subtitle: 'Build conversion-focused websites instantly.',
      topics: ['AI-Assisted Site Building', 'Landing Pages & Funnels', 'Lead Capture Automation'],
    },
    {
      id: 4,
      number: '04',
      title: 'AI Marketing & Paid Ads',
      subtitle: 'Scale businesses with AI-optimized campaigns.',
      topics: ['Meta & Google Ads with AI', 'TikTok Content Systems', 'AI Creative Testing'],
    },
    {
      id: 5,
      number: '05',
      title: 'Automation & AI Agents',
      subtitle: 'Build autonomous systems that work while you sleep.',
      topics: ['n8n Workflow Mastery', 'Zapier Enterprise Pipelines', 'Custom Webhooks & APIs', 'Autonomous Multi-Agent Swarms'],
    },
    {
      id: 6,
      number: '06',
      title: 'Capstone & Future-Ready',
      subtitle: 'Solve real-world problems and start earning globally.',
      topics: ['Client Acquisition Systems', 'LinkedIn Outreach Engines', 'Mock Client Interviews', 'Portfolio Deployment'],
    },
  ];

  // The Elite Stack Tools
  const ELITE_STACK = [
    { name: 'ChatGPT / GPT-4o', role: 'REASONING & WORKFLOW', icon: '🤖' },
    { name: 'Claude 3.5 Sonnet', role: 'CODING & LOGIC', icon: '⚡' },
    { name: 'n8n', role: 'AUTOMATION BACKBONE', icon: '🔗' },
    { name: 'Midjourney', role: 'CREATIVE GENERATION', icon: '🎨' },
    { name: 'ElevenLabs', role: 'VOICE SYNTHESIS', icon: '🎙️' },
    { name: 'HeyGen', role: 'AI AVATARS', icon: '👤' },
    { name: 'Leonardo AI', role: 'PRODUCT VISUALS', icon: '✨' },
    { name: 'Runway Gen-3', role: 'AI VIDEO', icon: '🎬' },
    { name: 'Perplexity', role: 'REAL-TIME RESEARCH', icon: '🔍' },
    { name: 'Airtable', role: 'AI DATA MANAGEMENT', icon: '📊' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F8F8] text-[#101018] font-sans selection:bg-[#0088F8] selection:text-white">
      {/* 1. Hero Section */}
      <section className="pt-10 pb-16 sm:pb-24 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Headline & Value Proposition */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0088F8]/10 border border-[#0088F8]/30 text-[#0088F8] text-xs font-mono font-bold uppercase tracking-wider">
                <span>★ PAKISTAN&apos;S ELITE AI INSTITUTION</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#101018] font-['Sora'] tracking-tight leading-[1.1]">
                The New <br />
                <span className="text-[#0088F8]">Standard</span> <br />
                of Intelligence
              </h1>

              <p className="text-base sm:text-lg text-[#6B7280] leading-relaxed max-w-lg">
                Don&apos;t just observe the AI revolution. Architect it. A 6-month system designed to produce the next 1% of AI professionals.
              </p>

              {/* Action Buttons & Social Proof */}
              <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <button
                  onClick={() => onOpenEnroll('ai-automation-mastery')}
                  className="bg-gradient-to-r from-[#0088F8] to-[#0068F0] hover:opacity-95 text-white font-bold px-8 py-4 rounded-xl text-sm sm:text-base inline-flex items-center gap-3 shadow-lg shadow-[#0088F8]/20 transition-all duration-200 cursor-pointer active:scale-95"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2.5">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80"
                      alt="Student"
                      className="w-9 h-9 rounded-full border-2 border-white object-cover"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80"
                      alt="Student"
                      className="w-9 h-9 rounded-full border-2 border-white object-cover"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&h=100&q=80"
                      alt="Student"
                      className="w-9 h-9 rounded-full border-2 border-white object-cover"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80"
                      alt="Student"
                      className="w-9 h-9 rounded-full border-2 border-white object-cover"
                    />
                  </div>
                  <span className="text-xs font-mono font-bold tracking-wider text-[#0088F8] uppercase">
                    JOIN THE ELITE CLASS
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: High-tech Blueprint 2.0 Card */}
            <div className="lg:col-span-6">
              <div className="bg-[#101018] border border-[#282830] rounded-3xl p-6 sm:p-8 shadow-2xl text-white relative overflow-hidden">
                {/* Background glow */}
                <div className="absolute top-0 right-0 w-80 h-80 bg-[#0088F8]/20 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 space-y-6">
                  {/* Top Blueprint Graphic */}
                  <div className="relative rounded-2xl overflow-hidden aspect-[16/9] bg-[#1a1a24] border border-[#282830] flex items-center justify-center p-6 text-center">
                    <div className="absolute top-3 left-4 text-[10px] font-mono text-[#0098F8] tracking-widest uppercase">
                      UNIVERSITY BLUEPRINT 2.0
                    </div>

                    {/* Futuristic 3D AI Monogram */}
                    <div className="relative">
                      <div className="text-7xl sm:text-8xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#0088F8] via-[#0098F8] to-blue-400 font-['Sora'] drop-shadow-[0_0_25px_rgba(0,136,248,0.4)]">
                        AI
                      </div>
                      <div className="text-[11px] font-mono text-slate-300 tracking-widest mt-1">
                        NEURAL ARCHITECTURE
                      </div>
                    </div>
                  </div>

                  {/* Middle Cohort & Capacity Row */}
                  <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-[#282830] border border-[#0088F8]/20">
                    <div>
                      <div className="text-[10px] font-mono text-slate-400 uppercase">
                        NEXT COHORT
                      </div>
                      <div className="text-xl sm:text-2xl font-bold font-['Sora'] text-white mt-0.5">
                        March &apos;26
                      </div>
                      <div className="text-[10px] font-mono text-[#0098F8] mt-1">
                        CLASS CAPACITY
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-[10px] font-mono text-slate-400 uppercase">
                        ADMISSION
                      </div>
                      <div className="text-xl sm:text-2xl font-bold font-['Sora'] text-[#0098F8] mt-0.5">
                        Open
                      </div>
                      <div className="text-[10px] font-mono text-slate-300 mt-1">
                        <span className="text-[#0098F8] font-bold">48 / 60</span> FULL
                      </div>
                    </div>
                  </div>

                  {/* Verified Skills Badge */}
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-white text-[#101018]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#0088F8]/10 flex items-center justify-center text-[#0088F8]">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="font-bold text-sm font-['Sora']">
                          VERIFIED SKILLS
                        </div>
                        <div className="text-xs text-[#6B7280] font-mono">
                          GLOBAL CERTIFICATION
                        </div>
                      </div>
                    </div>

                    <span className="px-3 py-1 rounded-full bg-[#0088F8]/10 text-[#0088F8] text-xs font-mono font-bold">
                      ACCREDITED
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Masterclass Trailer Section */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Video Player Thumbnail with Custom Video Option */}
            <div className="lg:col-span-7">
              <EditableVideo
                id="ai_university_trailer"
                defaultVideoUrl="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                defaultThumbnail="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80"
                title="Is AI really replacing our jobs? Full breakdown"
                author="TI Masterclass"
              />
            </div>

            {/* Right: Content details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0088F8]/10 border border-[#0088F8]/30 text-[#0088F8] text-xs font-mono font-bold uppercase">
                <span>MASTERCLASS TRAILER</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101018] font-['Sora'] leading-tight">
                Architecting the <br />
                <span className="text-[#0088F8]">Next Generation</span> <br />
                of AI Leaders
              </h2>

              <p className="text-sm sm:text-base text-[#6B7280] leading-relaxed">
                Watch how we transition professionals into elite AI architects through practical, real-world systems and frameworks.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#0088F8]/10 text-[#0088F8] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span className="text-sm font-semibold text-[#101018]">
                    Live System Walkthroughs
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#0088F8]/10 text-[#0088F8] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span className="text-sm font-semibold text-[#101018]">
                    Student Transformation Stories
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#0088F8]/10 text-[#0088F8] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span className="text-sm font-semibold text-[#101018]">
                    Elite Framework Exposure
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Engineered for Mastery (10 Core Pillars) */}
      <section className="py-16 sm:py-24 bg-[#F8F8F8] border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0088F8]/10 border border-[#0088F8]/30 text-[#0088F8] text-xs font-mono font-bold uppercase mb-3">
              <span>ELITE CURRICULUM</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#101018] font-['Sora'] tracking-tight">
              Engineered for <span className="text-[#0088F8]">Mastery</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#6B7280]">
              Distilled research into 10 core pillars of excellence.
            </p>
          </div>

          {/* 10 Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {CORE_PILLARS.map((pillar) => {
              const IconComponent = pillar.icon;
              return (
                <div
                  key={pillar.id}
                  className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-xs hover:border-[#0088F8] hover:shadow-lg transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#0088F8]/10 text-[#0088F8] flex items-center justify-center mb-4 group-hover:bg-[#0088F8] group-hover:text-white transition-colors">
                      <IconComponent className="w-5 h-5" />
                    </div>

                    <h3 className="font-bold text-base text-[#101018] font-['Sora'] mb-2">
                      {pillar.title}
                    </h3>

                    <p className="text-xs text-[#6B7280] leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. The Builder-First Philosophy Section */}
      <section className="py-16 sm:py-24 bg-[#101018] text-white border-b border-[#282830] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-['Sora'] tracking-tight">
              The <span className="text-[#0088F8]">Builder-First</span> Philosophy
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300">
              We replace passive theory with high-velocity active production.
            </p>
          </div>

          {/* 4 Stat Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <div className="p-6 rounded-2xl bg-[#282830] border border-[#0088F8]/20 text-center">
              <div className="text-4xl sm:text-5xl font-extrabold text-[#0088F8] font-['Sora']">
                40%
              </div>
              <div className="text-xs font-mono text-slate-300 mt-2 uppercase tracking-wider">
                HANDS ON LABS
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#282830] border border-[#0088F8]/20 text-center">
              <div className="text-4xl sm:text-5xl font-extrabold text-[#0098F8] font-['Sora']">
                30%
              </div>
              <div className="text-xs font-mono text-slate-300 mt-2 uppercase tracking-wider">
                REAL PROJECTS
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#282830] border border-[#0088F8]/20 text-center">
              <div className="text-4xl sm:text-5xl font-extrabold text-[#0088F8] font-['Sora']">
                20%
              </div>
              <div className="text-xs font-mono text-slate-300 mt-2 uppercase tracking-wider">
                CASE STUDIES
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#282830] border border-[#0088F8]/20 text-center">
              <div className="text-4xl sm:text-5xl font-extrabold text-slate-200 font-['Sora']">
                10%
              </div>
              <div className="text-xs font-mono text-slate-300 mt-2 uppercase tracking-wider">
                APPLIED THEORY
              </div>
            </div>
          </div>

          {/* Bottom Split: Daily Precision Routine & Select Growth Path */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Daily Precision Routine */}
            <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-[#282830] border border-[#0088F8]/20 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#0088F8]/20 text-[#0098F8] flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-white font-['Sora']">
                    Daily Precision
                  </h3>
                  <div className="text-xs font-mono text-[#0098F8] uppercase">
                    ROUTINE
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between p-4 rounded-xl bg-[#101018] border border-[#282830]">
                  <span className="text-xs font-mono text-[#0098F8]">09:00 - 10:30</span>
                  <span className="text-sm font-semibold text-white">Core Subject Lecture</span>
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl bg-[#101018] border border-[#282830]">
                  <span className="text-xs font-mono text-[#0098F8]">10:45 - 12:15</span>
                  <span className="text-sm font-semibold text-white">Intensive Practical Lab</span>
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl bg-[#101018] border border-[#282830]">
                  <span className="text-xs font-mono text-[#0098F8]">01:15 - 02:45</span>
                  <span className="text-sm font-semibold text-white">Capstone Workshop</span>
                </div>
              </div>
            </div>

            {/* Right: Select Growth Path Tabs */}
            <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-white text-[#101018] space-y-6 shadow-xl">
              <div>
                <div className="text-xs font-mono font-bold text-[#0088F8] uppercase">
                  SELECT YOUR
                </div>
                <h3 className="text-2xl font-bold font-['Sora'] mt-1">
                  Growth Path
                </h3>
              </div>

              {/* Toggle Buttons */}
              <div className="flex rounded-xl bg-[#F8F8F8] p-1 border border-[#E5E7EB]">
                <button
                  onClick={() => setActiveGrowthTrack('intermediate')}
                  className={`flex-1 py-2.5 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer ${
                    activeGrowthTrack === 'intermediate'
                      ? 'bg-[#0088F8] text-white shadow-sm'
                      : 'text-[#6B7280] hover:text-[#101018]'
                  }`}
                >
                  INTERMEDIATE TRACK
                </button>
                <button
                  onClick={() => setActiveGrowthTrack('professional')}
                  className={`flex-1 py-2.5 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer ${
                    activeGrowthTrack === 'professional'
                      ? 'bg-[#0088F8] text-white shadow-sm'
                      : 'text-[#6B7280] hover:text-[#101018]'
                  }`}
                >
                  PROFESSIONAL TRACK
                </button>
              </div>

              {/* Track Content */}
              <div className="space-y-3 text-xs sm:text-sm text-[#101018]">
                <h4 className="font-bold text-base text-[#0088F8] font-['Sora']">
                  The Consultant&apos;s Edge
                </h4>
                <div className="space-y-2 pt-1">
                  <div className="flex items-start gap-2">
                    <span className="font-bold text-[#0088F8]">Goal:</span>
                    <span>AI Consultancies &amp; Founders.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-bold text-[#0088F8]">Focus:</span>
                    <span>Complex logic &amp; system architecting.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-bold text-[#0088F8]">Entrance:</span>
                    <span>Graduation or Professional status.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-bold text-[#0088F8]">Outcome:</span>
                    <span>AI Project Lead or Startup Founder.</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onOpenEnroll('ai-automation-mastery')}
                className="w-full bg-[#101018] hover:bg-[#0088F8] text-white font-bold py-3.5 rounded-xl text-sm transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Get Full Syllabus</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. The Roadmap: Constructing Architects */}
      <section className="py-16 sm:py-24 bg-[#F8F8F8] border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: 6 Stages Roadmap */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="text-xs font-mono font-bold text-[#6B7280] tracking-widest uppercase mb-2">
                  THE ROADMAP
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#101018] font-['Sora'] tracking-tight leading-tight">
                  Constructing <br />
                  <span className="text-[#0088F8]">Architects</span>
                </h2>
              </div>

              {/* Accordion Cards */}
              <div className="space-y-4 pt-2">
                {ROADMAP_STAGES.map((stage) => {
                  const isOpen = openRoadmapId === stage.id;
                  return (
                    <div
                      key={stage.id}
                      className={`border rounded-2xl overflow-hidden transition-all duration-200 ${
                        isOpen
                          ? 'bg-white border-[#0088F8] shadow-md shadow-[#0088F8]/5'
                          : 'bg-white/80 border-[#E5E7EB] hover:border-[#0088F8]/60'
                      }`}
                    >
                      {/* Header bar */}
                      <button
                        onClick={() => toggleRoadmap(stage.id)}
                        className="w-full p-5 sm:p-6 flex items-center justify-between text-left cursor-pointer group"
                      >
                        <div className="flex items-center gap-4">
                          <span className="text-xl sm:text-2xl font-serif italic text-[#6B7280]/70 group-hover:text-[#0088F8] transition-colors">
                            {stage.number}
                          </span>
                          <span className="text-base sm:text-lg font-bold text-[#101018] group-hover:text-[#0088F8] transition-colors font-['Sora']">
                            {stage.title}
                          </span>
                        </div>

                        {/* Plus / Minus toggle symbol */}
                        <div className="w-8 h-8 rounded-full bg-[#F8F8F8] border border-[#E5E7EB] flex items-center justify-center text-[#0088F8] font-mono text-lg font-bold group-hover:bg-[#0088F8]/10 transition-colors shrink-0">
                          {isOpen ? '—' : '+'}
                        </div>
                      </button>

                      {/* Expanded Content with subtitle & pill badges */}
                      {isOpen && (
                        <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-[#E5E7EB]/60 space-y-4 animate-in fade-in duration-150">
                          <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed">
                            {stage.subtitle}
                          </p>

                          {/* Tag Chips */}
                          <div className="flex flex-wrap gap-2 pt-1">
                            {stage.topics.map((t, idx) => (
                              <span
                                key={idx}
                                className="px-3 py-1 rounded-lg bg-[#F8F8F8] border border-[#E5E7EB] text-[11px] font-mono font-semibold text-[#101018] uppercase tracking-wider"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Concrete Deliverables Card */}
            <div className="lg:col-span-5">
              <div className="bg-white border border-[#E5E7EB] rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
                <div>
                  <div className="inline-block px-3 py-1 rounded-full bg-[#0088F8] text-white text-[11px] font-mono font-bold uppercase tracking-wider mb-2">
                    SYSTEM OUTPUTS
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#101018] font-['Sora'] leading-tight">
                    Concrete <br />
                    Deliverables
                  </h3>
                </div>

                {/* Deliverables List */}
                <div className="space-y-3">
                  {[
                    { num: 1, text: 'Personal AI Assistant' },
                    { num: 2, text: 'Prompt Library (50+)' },
                    { num: 3, text: 'AI-Powered Workflow' },
                    { num: 2, text: 'Service Landing Page' },
                    { num: 3, text: 'Lead Funnel System' },
                    { num: 2, text: 'AI-Based Testing System' },
                    { num: 3, text: 'Marketing Blueprint' },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#F8F8F8] border border-[#E5E7EB]"
                    >
                      <span className="w-7 h-7 rounded-lg bg-white border border-[#E5E7EB] text-[#0088F8] text-xs font-mono font-bold flex items-center justify-center shrink-0 shadow-2xs">
                        {item.num}
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-[#101018]">
                        {item.text}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Philosophy Card */}
                <div className="p-5 rounded-2xl bg-[#0088F8]/10 border border-[#0088F8]/30">
                  <div className="text-[10px] font-mono text-[#0088F8] font-bold uppercase mb-1.5 tracking-wider">
                    PHILOSOPHY
                  </div>
                  <blockquote className="text-xs sm:text-sm font-medium text-[#101018] italic leading-relaxed">
                    &ldquo;Your output is your resume in the AI economy.&rdquo;
                  </blockquote>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. The Elite Stack */}
      <section className="py-16 sm:py-24 bg-[#F8F8F8] border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0088F8]/10 border border-[#0088F8]/30 text-[#0088F8] text-xs font-mono font-bold uppercase mb-3">
              <span>INDUSTRY STANDARD MASTERY</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#101018] font-['Sora'] tracking-tight">
              The <span className="text-[#0088F8]">Elite Stack</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#6B7280]">
              Master the exact software ecosystem power users and AI agencies rely on.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-6">
            {ELITE_STACK.map((item, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E5E7EB] rounded-2xl p-5 text-center shadow-2xs hover:border-[#0088F8] hover:shadow-md transition-all flex flex-col items-center justify-between"
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <div>
                  <div className="font-bold text-sm text-[#101018] font-['Sora']">
                    {item.name}
                  </div>
                  <div className="text-[10px] font-mono text-[#0088F8] font-bold mt-1 uppercase">
                    {item.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Deployment Roles & Career Outcomes */}
      <section className="py-16 sm:py-20 bg-[#101018] text-white border-b border-[#282830] text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0088F8] font-['Sora']">
            Deployment
          </h2>
          <p className="text-base sm:text-lg text-slate-300">
            Solve a real-world business problem. Build a live system.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <span className="px-5 py-2.5 rounded-full bg-[#282830] border border-[#0088F8]/30 text-xs font-mono font-bold tracking-wider text-white uppercase">
              AUTOMATION ARCHITECT
            </span>
            <span className="px-5 py-2.5 rounded-full bg-[#282830] border border-[#0088F8]/30 text-xs font-mono font-bold tracking-wider text-[#0098F8] uppercase">
              CONSULTANCY FOUNDER
            </span>
            <span className="px-5 py-2.5 rounded-full bg-[#282830] border border-[#0088F8]/30 text-xs font-mono font-bold tracking-wider text-white uppercase">
              GROWTH ENGINEER
            </span>
          </div>
        </div>
      </section>

      {/* 8. Cohort 01 Admissions Application */}
      <section className="py-16 sm:py-24 bg-[#101018] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Scarcity & Opportunity */}
            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white font-['Sora'] leading-tight">
                Wait for <br />
                <span className="text-[#0088F8]">No One.</span>
              </h2>

              <p className="text-base sm:text-lg text-slate-300 max-w-md">
                Only 60 seats per cohort. Admission is competitive and based on commitment.
              </p>

              <div className="space-y-3 pt-4">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#0088F8]/20 text-[#0098F8] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span className="text-sm font-semibold text-slate-100">
                    Financial Support Available
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#0088F8]/20 text-[#0098F8] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span className="text-sm font-semibold text-slate-100">
                    Merit Scholarships
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Admission Application Form */}
            <div className="lg:col-span-6">
              <div className="bg-white text-[#101018] rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#101018] font-['Sora']">
                    Cohort 01 Admissions
                  </h3>
                  <div className="text-xs font-mono text-[#0088F8] font-bold uppercase mt-1">
                    MARCH 15TH BATCH
                  </div>
                </div>

                {formSubmitted ? (
                  <div className="bg-[#0088F8]/10 border border-[#0088F8]/30 rounded-2xl p-6 text-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-[#0088F8] text-white flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-lg font-['Sora'] text-[#101018]">
                      Application Received!
                    </h4>
                    <p className="text-xs sm:text-sm text-[#6B7280]">
                      Thank you, <strong>{applicantName}</strong>. Our admissions panel will contact you at <strong>{applicantEmail}</strong> within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleLaunchApplication} className="space-y-4">
                    <div>
                      <input
                        type="text"
                        required
                        placeholder="Your Name"
                        value={applicantName}
                        onChange={(e) => setApplicantName(e.target.value)}
                        className="w-full bg-[#F8F8F8] border border-[#E5E7EB] rounded-xl px-4 py-3.5 text-sm text-[#101018] placeholder-[#6B7280] focus:outline-none focus:border-[#0088F8]"
                      />
                    </div>

                    <div>
                      <input
                        type="email"
                        required
                        placeholder="Email Address"
                        value={applicantEmail}
                        onChange={(e) => setApplicantEmail(e.target.value)}
                        className="w-full bg-[#F8F8F8] border border-[#E5E7EB] rounded-xl px-4 py-3.5 text-sm text-[#101018] placeholder-[#6B7280] focus:outline-none focus:border-[#0088F8]"
                      />
                    </div>

                    <div>
                      <input
                        type="tel"
                        placeholder="Phone / WhatsApp Number"
                        value={applicantPhone}
                        onChange={(e) => setApplicantPhone(e.target.value)}
                        className="w-full bg-[#F8F8F8] border border-[#E5E7EB] rounded-xl px-4 py-3.5 text-sm text-[#101018] placeholder-[#6B7280] focus:outline-none focus:border-[#0088F8]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-[#0088F8] to-[#0068F0] hover:opacity-95 text-white font-bold py-4 rounded-xl text-sm transition-all duration-200 shadow-md shadow-[#0088F8]/20 cursor-pointer"
                    >
                      Launch Application
                    </button>

                    <div className="text-center">
                      <span className="text-[11px] font-mono text-[#6B7280] uppercase tracking-wider">
                        MINDSET AUDIT SELECTION
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
