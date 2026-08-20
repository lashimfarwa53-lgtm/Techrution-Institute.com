import React, { useState } from 'react';
import {
  Play,
  Bot,
  Layers,
  TrendingUp,
  Cpu,
  X,
  ExternalLink
} from 'lucide-react';
import { EditableImage } from './EditableMedia';

export interface AIAgentItem {
  id: string;
  title: string;
  category: 'automation' | 'analytics';
  description: string;
  image: string;
  hasVideo?: boolean;
}

export const AI_AGENTS_DATA: AIAgentItem[] = [
  {
    id: 'word-counter-agent',
    title: 'Word Counter',
    category: 'automation',
    description: 'High-performance text intelligence agent with keyword density metrics, readability scoring, and instant re-writer.',
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=600&q=80',
    hasVideo: false
  },
  {
    id: 'resume-builder-agent',
    title: 'Resume Builder',
    category: 'analytics',
    description: 'HEllo! Automated AI career resume compiler that parses job requirements and tailors bullet points for ATS compliance.',
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=600&q=80',
    hasVideo: true
  }
];

export const AIAgentsShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'automation' | 'analytics'>('all');
  const [selectedVideoAgent, setSelectedVideoAgent] = useState<AIAgentItem | null>(null);

  const filteredAgents = AI_AGENTS_DATA.filter((agent) => {
    if (activeTab === 'all') return true;
    return agent.category === activeTab;
  });

  return (
    <div id="ai-automation-page" className="bg-[#F8F8F8] min-h-screen">
      {/* Hero Header */}
      <section className="bg-[#101018] text-white pt-20 pb-16 relative overflow-hidden border-b border-[#282830]">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#0088F8]/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#0070F8]/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0088F8]/15 border border-[#0088F8]/30 text-[#0098F8] text-xs font-mono font-bold uppercase tracking-wider mb-4 shadow-sm">
            <Bot className="w-3.5 h-3.5 text-[#0088F8]" />
            <span>Next-Gen Automation</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white font-['Sora'] tracking-tight">
            Intelligent{' '}
            <span className="text-[#0088F8]">
              AI Agents
            </span>{' '}
            for Your Business
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Deploy 24/7 custom AI workforce to handle support, sales, and operations with human-like intelligence.
          </p>

          {/* Filter Tabs */}
          <div className="mt-8 inline-flex items-center p-1.5 rounded-2xl bg-[#282830] border border-[#0088F8]/30 backdrop-blur-md">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-6 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'all'
                  ? 'bg-gradient-to-r from-[#0088F8] to-[#0068F0] text-white shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>All</span>
            </button>

            <button
              onClick={() => setActiveTab('automation')}
              className={`px-6 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'automation'
                  ? 'bg-gradient-to-r from-[#0088F8] to-[#0068F0] text-white shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>Automation</span>
            </button>

            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-6 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'analytics'
                  ? 'bg-gradient-to-r from-[#0088F8] to-[#0068F0] text-white shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Analytics</span>
            </button>
          </div>
        </div>
      </section>

      {/* Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAgents.map((agent) => (
            <article
              key={agent.id}
              className="bg-white border border-[#E5E7EB] rounded-3xl overflow-hidden hover:border-[#0088F8] hover:shadow-2xl hover:shadow-[#0088F8]/10 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group shadow-xs"
            >
              <div>
                {/* Visual Thumbnail with Category Badge */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#101018]">
                  <EditableImage
                    id={`techrution_agent_${agent.id}`}
                    defaultSrc={agent.image}
                    alt={agent.title}
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#101018]/90 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] font-mono text-[#0098F8] uppercase font-bold border border-white/10">
                    {agent.category}
                  </div>
                </div>

                {/* Card Title & Content */}
                <div className="p-6">
                  <h3 className="font-extrabold text-lg sm:text-xl text-[#101018] font-['Sora'] leading-snug group-hover:text-[#0088F8] transition-colors mb-2">
                    {agent.title}
                  </h3>
                  <p className="text-xs text-[#6B7280] leading-relaxed line-clamp-3">
                    {agent.description}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-6 pt-0 space-y-2.5">
                {agent.hasVideo && (
                  <button
                    onClick={() => setSelectedVideoAgent(agent)}
                    className="w-full py-2.5 rounded-xl bg-[#F8F8F8] hover:bg-[#E5E7EB] text-[#101018] text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current text-[#0088F8]" />
                    <span>Watch Video</span>
                  </button>
                )}

                <a
                  href={`https://wa.me/923136024723?text=hello%2C%20I%27m%20interested%20in%20a%20live%20demo%20of%20the%20AI%20Agent:%20${encodeURIComponent(
                    agent.title
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#0088F8] to-[#0068F0] hover:opacity-95 text-white text-xs sm:text-sm font-bold shadow-md shadow-[#0088F8]/20 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <span>Request Live Demo</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Video Modal */}
      {selectedVideoAgent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#101018]/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl shadow-2xl border border-[#E5E7EB] w-full max-w-3xl overflow-hidden relative animate-in zoom-in-95 duration-200">
            <div className="p-4 bg-[#101018] text-white flex items-center justify-between border-b border-[#282830]">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#0088F8] animate-pulse" />
                <span className="text-xs font-bold font-mono">{selectedVideoAgent.title} – Live Walkthrough Demo</span>
              </div>
              <button
                onClick={() => setSelectedVideoAgent(null)}
                className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#F8F8F8] p-6 space-y-4">
              <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-sm space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-[#6B7280] border-b border-[#E5E7EB] pb-3">
                  <span className="font-bold text-[#0088F8]">1. Paste Content</span>
                  <span className="font-bold text-gray-400">2. Processing</span>
                  <span className="font-bold text-gray-400">3. Done</span>
                </div>
                <div className="bg-[#F8F8F8] border border-dashed border-[#E5E7EB] rounded-xl p-6 text-xs text-[#6B7280] space-y-2">
                  <div className="font-bold text-[#101018]">Resume Compiler</div>
                  <p className="leading-relaxed">
                    Senior Software Engineer with 7+ years of experience in distributed systems, high-scale web platforms, and automated workflow pipelines. Led engineering teams to 40% performance gain.
                  </p>
                </div>
              </div>

              <div className="bg-[#101018] rounded-xl p-3 flex items-center justify-between text-white text-xs font-mono">
                <div className="flex items-center gap-3">
                  <button className="w-7 h-7 rounded-lg bg-[#0088F8] text-white flex items-center justify-center">
                    <Play className="w-3.5 h-3.5 fill-current" />
                  </button>
                  <span className="text-gray-400">0:00 / 0:16</span>
                </div>
                <a
                  href={`https://wa.me/923136024723?text=Hi%20Techrution%20Institute%2C%20I%20want%20the%20${encodeURIComponent(
                    selectedVideoAgent.title
                  )}%20agent`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-[#0088F8] to-[#0068F0] text-white text-xs font-bold hover:opacity-95 transition-colors"
                >
                  Request Full Access
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
