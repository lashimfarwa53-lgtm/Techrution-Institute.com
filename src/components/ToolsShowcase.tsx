import React, { useState } from 'react';
import {
  Play,
  ExternalLink,
  MessageCircle,
  Mail,
  X,
  Sparkles,
  Bot,
  Layers,
  Search,
  CheckCircle2
} from 'lucide-react';
import { EditableImage } from './EditableMedia';

export interface ToolItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  videoUrl?: string;
  hasVideo?: boolean;
}

export const TOOLS_DATA: ToolItem[] = [
  {
    id: 'crm-management',
    title: 'All-in-One Business CRM – Leads, Deals, Projects & Finance Management',
    category: 'BUSINESS CRM',
    description: 'TECHRUTION DIGITAL CRM is a powerful Customer Relationship Management system designed to help businesses manage customers, leads, tasks, and finance in one dashboard.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    hasVideo: true
  },
  {
    id: 'ai-voice-agent',
    title: 'AI Voice Agent Tool – Smart AI Call Assistant for Businesses',
    category: 'AI CALL AGENT',
    description: 'AI Voice Agent Tool aik powerful AI based voice assistant hai jo automatically calls handle karta hai. Yeh AI technology ki madad se customer queries resolve karta hai.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    hasVideo: true
  },
  {
    id: 'whatsapp-chatbot',
    title: 'WhatsApp AI Chatbot Tool – Automate Replies & Customer Support',
    category: 'WHATSAPP AI',
    description: 'WhatsApp AI Chatbot Tool ek smart AI powered solution hai jo aapke WhatsApp messages ko automatically reply karta hai. Is tool ki madad se 24/7 sales aur support handle hota hai.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    hasVideo: true
  },
  {
    id: 'chatgpt-detector',
    title: 'ChatGPT Detector',
    category: 'AI DETECTOR',
    description: 'A ChatGPT Detector is an advanced tool that identifies AI-generated text. It analyzes writing patterns, language structure, and style to distinguish human vs AI content.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    hasVideo: true
  },
  {
    id: 'image-translator',
    title: 'Image Translator',
    category: 'IMAGE TRANSLATOR',
    description: 'An Image Translator is a smart tool that translates text from images, photos, or screenshots into different languages instantly. It helps users understand foreign content with OCR.',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
    hasVideo: false
  },
  {
    id: 'ocr-tool',
    title: 'OCR (Optical Character Recognition)',
    category: 'OCR',
    description: 'OCR (Optical Character Recognition) is a technology that converts printed or handwritten text from images, scanned documents, or PDFs into editable, searchable digital text.',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80',
    hasVideo: true
  },
  {
    id: 'sentence-changer',
    title: 'Sentence Changer',
    category: 'SENTENCE CHANGER',
    description: 'A sentence changer is a versatile writing tool that rewrites individual sentences while maintaining their original meaning. It improves clarity, enhances vocabulary, and removes fluff.',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80',
    hasVideo: true
  },
  {
    id: 'paraphrase-generator',
    title: 'Paraphrase Generator',
    category: 'AI PARAPHRASE',
    description: 'A paraphrase generator is a smart writing tool that rewrites text while preserving its original meaning. It removes repetitive structure and creates fresh content.',
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=800&q=80',
    hasVideo: true
  },
  {
    id: 'sentence-checker',
    title: 'Sentence Checker',
    category: 'SENTENCE CHECKER',
    description: 'Sentence Checker is a smart writing tool that rephrases sentences to improve clarity, readability, and originality, making your content unique and SEO-friendly.',
    image: 'https://images.unsplash.com/photo-1507842229451-7f01dd8610ad?auto=format&fit=crop&w=800&q=80',
    hasVideo: true
  },
  {
    id: 'reword-text',
    title: 'reword text',
    category: 'REWORD TEXT',
    description: 'Reword Text is a smart writing tool that rephrases sentences and paragraphs to create unique, readable, and SEO-friendly content without changing the original message.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
    hasVideo: true
  },
  {
    id: 'text-summarizer',
    title: 'Text Summarizer',
    category: 'TEXT SUMMARIZER',
    description: 'A text summarizer is a smart tool that shortens long content into a clear and meaningful summary while keeping key ideas intact. It helps researchers grasp content quickly.',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80',
    hasVideo: true
  },
  {
    id: 'punctuation-checker',
    title: 'Punctuation Checker',
    category: 'PUNCTUATION CHECKER',
    description: 'Punctuation Checker is an intelligent writing tool that detects and corrects punctuation errors, improving sentence clarity, structure, and professional tone.',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
    hasVideo: true
  },
  {
    id: 'essay-rewriter',
    title: 'Easy Rewriter',
    category: 'ESSAY REWRITER',
    description: 'An Essay Rewriter is a smart writing tool that rephrases essays to create unique, well-structured, and plagiarism-free content without changing the underlying meaning.',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80',
    hasVideo: true
  },
  {
    id: 'article-rewriter',
    title: 'Artical Rewriter',
    category: 'ARTICLE REWRITER',
    description: 'An Article Rewriter is an advanced tool that rephrases articles to generate unique, high-quality, and SEO-friendly content without changing the contextual essence.',
    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80',
    hasVideo: true
  },
  {
    id: 'grammar-checker',
    title: 'Grammar Checker',
    category: 'GRAMMAR CHECKER',
    description: 'A Grammar Checker is an intelligent writing tool that detects and corrects grammar, spelling, and punctuation errors. It improves sentence structure and style.',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80',
    hasVideo: true
  },
  {
    id: 'paraphrase-tool',
    title: 'Paraphrase',
    category: 'AI PARAPHRASE',
    description: 'Paraphrase is a smart writing tool that rewords sentences and paragraphs without changing their meaning. It helps create unique, plagiarism-free, and natural-sounding text.',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
    hasVideo: true
  },
  {
    id: 'paragraph-rewriter',
    title: 'Paragraph Rewriter',
    category: 'PARAGRAPH REWRITER',
    description: 'A Paragraph Rewriter is an advanced tool designed to rephrase sentences and paragraphs without changing their meaning. It enhances content quality and flow.',
    image: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=800&q=80',
    hasVideo: true
  },
  {
    id: 'word-counter-tool',
    title: 'Word counter',
    category: 'WORD COUNTER',
    description: 'A Word Counter is a fast and accurate tool that counts words, characters (with and without spaces), sentences, and paragraphs. It is ideal for writers and SEO specialists.',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80',
    hasVideo: true
  }
];

export const ToolsShowcase: React.FC = () => {
  const [selectedDemoTool, setSelectedDemoTool] = useState<ToolItem | null>(null);
  const [selectedVideoTool, setSelectedVideoTool] = useState<ToolItem | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredTools = TOOLS_DATA.filter((tool) => {
    if (!searchQuery.trim()) return true;
    return (
      tool.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <div id="tools-page" className="bg-[#F8F8F8] min-h-screen">
      {/* 1. Header */}
      <section className="bg-[#101018] text-white pt-20 pb-16 relative overflow-hidden border-b border-[#282830]">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#0088F8]/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#0070F8]/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white font-['Sora'] tracking-tight">
            Explore Our{' '}
            <span className="text-[#0088F8]">
              Tools
            </span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Discover mini-solutions crafted to make your business growth faster and smarter.
          </p>
        </div>
      </section>

      {/* 2. 3-Column Tools Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTools.map((tool) => (
            <article
              key={tool.id}
              className="bg-white border border-[#E5E7EB] rounded-3xl overflow-hidden hover:border-[#0088F8] hover:shadow-2xl hover:shadow-[#0088F8]/10 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group shadow-xs"
            >
              <div>
                {/* Visual Thumbnail */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#101018]">
                  <EditableImage
                    id={`techrution_tool_${tool.id}`}
                    defaultSrc={tool.image}
                    alt={tool.title}
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#101018]/90 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] font-mono text-[#0098F8] uppercase font-bold border border-white/10">
                    {tool.category}
                  </div>
                </div>

                {/* Card Title & Content */}
                <div className="p-6">
                  <h3 className="font-extrabold text-base sm:text-lg text-[#101018] font-['Sora'] leading-snug group-hover:text-[#0088F8] transition-colors mb-3">
                    {tool.title}
                  </h3>
                  <p className="text-xs text-[#6B7280] leading-relaxed line-clamp-3">
                    {tool.description}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-6 pt-0 space-y-2.5">
                {tool.hasVideo !== false && (
                  <button
                    onClick={() => setSelectedVideoTool(tool)}
                    className="w-full py-2.5 rounded-xl bg-[#F8F8F8] hover:bg-[#E5E7EB] text-[#101018] text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current text-[#0088F8]" />
                    <span>Watch Video</span>
                  </button>
                )}

                <button
                  onClick={() => setSelectedDemoTool(tool)}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#0088F8] to-[#0068F0] hover:opacity-95 text-white text-xs sm:text-sm font-bold shadow-md shadow-[#0088F8]/20 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <span>Request Live Demo</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Request a Demo Modal */}
      {selectedDemoTool && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#101018]/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl shadow-2xl border border-[#E5E7EB] w-full max-w-md p-6 sm:p-8 relative animate-in zoom-in-95 duration-200 text-center">
            <button
              onClick={() => setSelectedDemoTool(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#F8F8F8] text-gray-500 hover:text-gray-800 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-xl sm:text-2xl font-extrabold text-[#101018] font-['Sora'] mb-1">
              Request a Demo
            </h3>
            <p className="text-xs text-[#6B7280] mb-6">
              Interested in <span className="font-bold text-[#0088F8]">{selectedDemoTool.title}</span>? Get a live walkthrough today.
            </p>

            <div className="space-y-3">
              {/* WhatsApp Option */}
              <a
                href={`https://wa.me/923136024723?text=hello%2C%20I%27m%20interested%20in%20a%20live%20demo%20of%20the%20AI%20Tool:%20${encodeURIComponent(
                  selectedDemoTool.title
                )}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 px-4 rounded-2xl bg-[#F8F8F8] border border-[#0088F8]/30 text-[#101018] hover:bg-[#0088F8]/5 transition-all flex items-center justify-between font-bold text-sm cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#0088F8] text-white flex items-center justify-center">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <div>WhatsApp</div>
                    <div className="text-[10px] text-[#6B7280] font-normal">Fastest Response</div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#0088F8]" />
              </a>

              {/* Email Option */}
              <a
                href={`mailto:jonibaba868@gmail.com?subject=Live%20Demo%20Request%20for%20${encodeURIComponent(
                  selectedDemoTool.title
                )}&body=Hello,%20I%20am%20interested%20in%20a%20live%20walkthrough%20demo%20of%20${encodeURIComponent(
                  selectedDemoTool.title
                )}.`}
                className="w-full py-3.5 px-4 rounded-2xl bg-[#F8F8F8] border border-[#E5E7EB] text-[#101018] hover:bg-[#E5E7EB] transition-all flex items-center justify-between font-bold text-sm cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#101018] text-white flex items-center justify-center">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <div>Email</div>
                    <div className="text-[10px] text-[#6B7280] font-normal">Official Inquiry</div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#6B7280]" />
              </a>
            </div>

            <div className="mt-6 text-[11px] text-[#6B7280]">
              We typically reply within a few hours.
            </div>
          </div>
        </div>
      )}

      {/* 4. Watch Video Modal */}
      {selectedVideoTool && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#101018]/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl shadow-2xl border border-[#E5E7EB] w-full max-w-3xl overflow-hidden relative animate-in zoom-in-95 duration-200">
            {/* Modal Top Bar */}
            <div className="p-4 bg-[#101018] text-white flex items-center justify-between border-b border-[#282830]">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#0088F8] animate-pulse" />
                <span className="text-xs font-bold font-mono">{selectedVideoTool.title} – Live Demo Walkthrough</span>
              </div>
              <button
                onClick={() => setSelectedVideoTool(null)}
                className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Video Interactive Mock Viewport */}
            <div className="bg-[#F8F8F8] p-6 space-y-4">
              <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-sm space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-[#6B7280] border-b border-[#E5E7EB] pb-3">
                  <span className="font-bold text-[#0088F8]">1. Paste Content</span>
                  <span className="font-bold text-gray-400">2. Processing</span>
                  <span className="font-bold text-gray-400">3. Done</span>
                </div>
                <div className="bg-[#F8F8F8] border border-dashed border-[#E5E7EB] rounded-xl p-6 text-xs text-[#6B7280] space-y-2">
                  <div className="font-bold text-[#101018]">Conclusion</div>
                  <p className="leading-relaxed">
                    Cats are intelligent, graceful, and loving animals that make wonderful pets. Their unique combination of independence and affection makes them special companions. By caring for cats responsibly, humans can enjoy a long-lasting and rewarding relationship with these fascinating creatures.
                  </p>
                </div>
              </div>

              {/* Video Player Bar */}
              <div className="bg-[#101018] rounded-xl p-3 flex items-center justify-between text-white text-xs font-mono">
                <div className="flex items-center gap-3">
                  <button className="w-7 h-7 rounded-lg bg-[#0088F8] text-white flex items-center justify-center">
                    <Play className="w-3.5 h-3.5 fill-current" />
                  </button>
                  <span className="text-gray-400">0:00 / 0:16</span>
                </div>
                <a
                  href={`https://wa.me/923136024723?text=Hi%20Techrution%20Institute%2C%20I%20want%20a%20demo%20of%20${encodeURIComponent(
                    selectedVideoTool.title
                  )}`}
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
