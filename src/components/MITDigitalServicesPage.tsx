import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  ArrowRight,
  Check,
  Phone,
  Mail,
  MapPin,
  Globe,
  Share2,
  CheckCircle2,
  TrendingUp,
  Code,
  Layers,
  Cpu,
  Video,
  Palette,
  ShoppingCart,
  Search,
  ChevronDown,
  ChevronUp,
  Star,
  Send,
  X,
  Menu,
  ExternalLink,
  MessageCircle,
  Clock,
  Shield,
  Zap,
  Users,
  Award,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Bot,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Linkedin,
  Calendar,
  Eye,
  Rocket,
  ArrowLeft
} from 'lucide-react';
import { EditableImage } from './EditableMedia';
import { PortfolioShowcase } from './PortfolioShowcase';
import { AIAgentsShowcase } from './AIAgentsShowcase';
import { ToolsShowcase } from './ToolsShowcase';

export type PageTab =
  | 'home'
  | 'services'
  | 'portfolio'
  | 'ai-automation'
  | 'tools'
  | 'about'
  | 'blogs'
  | 'contact';

interface MITDigitalServicesPageProps {
  onBackToAcademy?: () => void;
}

export const MITDigitalServicesPage: React.FC<MITDigitalServicesPageProps> = ({
  onBackToAcademy,
}) => {
  // Navigation & Page State
  const [activePage, setActivePage] = useState<PageTab>('home');
  const [activeBlogSlug, setActiveBlogSlug] = useState<string | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState<boolean>(false);
  const [selectedServiceModal, setSelectedServiceModal] = useState<any | null>(null);
  const [consultationModalOpen, setConsultationModalOpen] = useState<boolean>(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeTechNode, setActiveTechNode] = useState<string>('ai');

  // Sliders State
  const [servicesSlideIndex, setServicesSlideIndex] = useState<number>(0);
  const [testimonialSlideIndex, setTestimonialSlideIndex] = useState<number>(0);

  // Consultation Form state
  const [consultationData, setConsultationData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    service: '',
    message: '',
  });

  // Contact Form state
  const [contactData, setContactData] = useState({
    fullName: '',
    email: '',
    company: '',
    service: 'Web Development',
    message: '',
  });
  const [contactSubmitted, setContactSubmitted] = useState<boolean>(false);

  // Auto-play sliding for Testimonials
  useEffect(() => {
    const testimonialTimer = setInterval(() => {
      setTestimonialSlideIndex((prev) => (prev + 1) % 5);
    }, 4500);
    return () => clearInterval(testimonialTimer);
  }, []);

  const handleConsultationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi Techrution Institute! I would like to book a free consultation.\n\nName: ${consultationData.firstName} ${consultationData.lastName}\nPhone: ${consultationData.phone}\nService Required: ${consultationData.service || 'General Inquiries'}\nProject Goals: ${consultationData.message}`;
    const url = `https://wa.me/923136024723?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    setConsultationModalOpen(false);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi Techrution Institute!\n\nName: ${contactData.fullName}\nEmail: ${contactData.email}\nCompany: ${contactData.company || 'N/A'}\nService: ${contactData.service}\nMessage: ${contactData.message}`;
    const url = `https://wa.me/923136024723?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    setContactSubmitted(true);
    setTimeout(() => setContactSubmitted(false), 4000);
  };

  const navigateToPage = (page: PageTab) => {
    setActivePage(page);
    setActiveBlogSlug(null);
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Why Choose Cards (00:23 - 00:27 in video)
  const WHY_CHOOSE = [
    {
      id: 1,
      title: 'Trusted & Reliable',
      desc: 'A results-driven digital agency trusted by growing brands to deliver high-quality, secure, and measurable digital solutions.',
      icon: Shield,
    },
    {
      id: 2,
      title: 'Performance-Driven',
      desc: 'Every solution we create is optimized for speed, automation, conversions, and scalability, ensuring long-term digital success.',
      icon: TrendingUp,
    },
    {
      id: 3,
      title: 'Expert AI & Development Team',
      desc: 'A dedicated team of strategists, developers, designers, and AI specialists building intelligent, future-ready digital systems.',
      icon: Users,
    },
    {
      id: 4,
      title: 'Client-First Approach',
      desc: 'Transparent communication, detailed reporting, and continuous support — we function as a true extension of your team.',
      icon: Sparkles,
    },
  ];

  // 8 Services in Carousel (00:28 - 00:36 in video)
  const SERVICES = [
    {
      id: 'perf-marketing',
      title: 'Performance Digital Marketing',
      shortDesc:
        'Expand your online reach with data-driven digital marketing campaigns and conversion-focused funnels designed to attract, engage, and convert the right audience.',
      icon: TrendingUp,
      features: [
        'Multi-channel Paid Ads (Meta, Google, TikTok)',
        'Conversion Rate Optimization (CRO)',
        'Lead Generation & Automated Funnels',
        'Real-time Analytics & ROI Tracking',
      ],
      tag: 'GROWTH ENGINE',
    },
    {
      id: 'wp-cms',
      title: 'WordPress CMS Development',
      shortDesc:
        'Flexible WordPress CMS builds with custom themes, plugins, and SEO-optimized architecture for scalable websites.',
      icon: Code,
      features: [
        'Custom Theme & Plugin Engineering',
        'Enterprise Security & Lightning Speed',
        'Advanced ACF & Gutenberg Blocks',
        'Headless WordPress API Integration',
      ],
      tag: 'CUSTOM WEB',
    },
    {
      id: 'shopify-cms',
      title: 'Shopify CMS Development',
      shortDesc:
        'High-converting Shopify CMS solutions built for scalability, speed, and seamless eCommerce management.',
      icon: ShoppingCart,
      features: [
        'Shopify Plus & Liquid Customization',
        'Custom Checkout & App Integrations',
        'Omnichannel Inventory Syncing',
        'High-velocity Mobile Experience',
      ],
      tag: 'ECOMMERCE',
    },
    {
      id: 'ai-automation',
      title: 'AI Automation and Tools',
      shortDesc:
        'Leverage AI-powered automation tools to streamline workflows, increase efficiency, and optimize business processes.',
      icon: Cpu,
      features: [
        'Autonomous Multi-Agent Systems',
        'Custom LLM & Chatbot Assistants',
        'n8n & Zapier End-to-End Pipelines',
        'Intelligent Document & Data Processing',
      ],
      tag: 'NEXT-GEN AI',
    },
    {
      id: 'video-editing',
      title: 'Video Editing',
      shortDesc:
        'Professional video editing services to create engaging content for social media, advertisements, and brand storytelling.',
      icon: Video,
      features: [
        'High-Retention TikTok / Reels / Shorts',
        'Brand Commercials & Product Promos',
        'Motion Graphics & Dynamic Subtitles',
        'Sound Design & Cinematic Grading',
      ],
      tag: 'CONTENT MEDIA',
    },
    {
      id: 'graphic-design',
      title: 'Graphic Designing',
      shortDesc:
        'Full-featured brand identities, modern UI/UX design systems, payment interface graphics, and high-impact social assets.',
      icon: Palette,
      features: [
        'Modern Design Systems in Figma',
        'Corporate Identity & Vector Branding',
        'Marketing Collateral & Packaging',
        'High-Conversion Ad Creatives',
      ],
      tag: 'BRANDING',
    },
    {
      id: 'luxury-ecommerce',
      title: 'Luxury E-commerce Website',
      shortDesc:
        'Bespoke, high-ticket custom digital stores with frictionless checkout, payment gateway integrations, and CRM sync.',
      icon: Sparkles,
      features: [
        'Ultra-fast Headless React Storefronts',
        'Stripe & Local Payment Integration',
        'Personalized Recommendation Engine',
        'Automated Abandoned Cart Flows',
      ],
      tag: 'FLAGSHIP',
    },
    {
      id: 'seo-backlinks',
      title: 'SEO & Backlink Building',
      shortDesc:
        'Dominate organic search rankings with comprehensive on-page architecture, technical speed optimization, and authoritative backlink outreach.',
      icon: Search,
      features: [
        'High-DA Niche Editorial Backlinks',
        'Technical Site & Speed Audits',
        'Keyword Strategy & Content Silos',
        'Local SEO & Google Business Rank',
      ],
      tag: 'ORGANIC REACH',
    },
  ];

  // Tech Ecosystem HUD Nodes (00:37 - 00:44 in video)
  const TECH_NODES = [
    {
      id: 'luxury',
      label: 'Luxury E-commerce Website',
      category: 'Store Engineering',
      desc: 'Architected for ultra-high conversion, instant loading, and seamless payment flows.',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 'seo',
      label: 'SEO & Backlink Building',
      category: 'Organic Dominance',
      desc: 'Top tier digital authority campaigns that consistently secure rank #1 on Google.',
      image: 'https://images.unsplash.com/photo-1562577309-4932fdd64cd1?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 'wp',
      label: 'WordPress Business Suite',
      category: 'CMS Architecture',
      desc: 'Hardened corporate platforms built on enterprise PHP/WordPress standards.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 'marketing',
      label: 'Digital Marketing',
      category: 'Performance Ads',
      desc: 'High-ROI omnichannel ad strategies driving measurable revenue growth.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 'video',
      label: 'Video Editing',
      category: 'Viral Media',
      desc: 'High-retention storytelling crafted to captivate modern digital audiences.',
      image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 'shopify',
      label: 'Shopify Store Development',
      category: 'D2C Commerce',
      desc: 'Custom Liquid themes, instant checkout, and scalable store operations.',
      image: 'https://images.unsplash.com/photo-1556742049-0a67e557b683?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 'ai',
      label: 'AI & Automations',
      category: 'Smart Operations',
      desc: 'Autonomous agent frameworks, workflow orchestrations, and predictive intelligence.',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 'graphic',
      label: 'Graphic Designing',
      category: 'Visual Identity',
      desc: 'Iconic aesthetics, distinctive typography, and unforgettable brand visuals.',
      image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80'
    },
  ];

  // Global Brands Marquee (00:45 - 00:46 in video)
  const GLOBAL_BRANDS = [
    { name: 'Shopify', logo: '🛍️ Shopify' },
    { name: 'Amazon', logo: '📦 Amazon' },
    { name: 'PSEB Pakistan', logo: '🏛️ PSEB Pakistan' },
    { name: 'Tech Pakistan', logo: '🇵🇰 Tech Pakistan' },
    { name: 'Google Cloud', logo: '☁️ Google Cloud' },
    { name: 'Meta Partner', logo: '♾️ Meta Partner' },
    { name: 'AWS Partner', logo: '🚀 AWS Network' },
    { name: 'WordPress VIP', logo: '🌐 WordPress VIP' },
  ];

  // 4 Steps Process (00:55 - 00:58 in video)
  const PROCESS_STEPS = [
    {
      number: '01',
      title: 'Discovery & Strategy',
      desc: 'We start by analyzing your business goals, brand vision, target audience, and market trends. This phase allows us to define a digital strategy, identify growth opportunities, and create a roadmap that leverages innovative insights for maximum impact.',
      icon: Search,
    },
    {
      number: '02',
      title: 'Design & Experience',
      desc: 'We craft intuitive, user-focused UI/UX designs that create seamless digital experiences. Every interface is optimized for engagement, clarity, and conversion-focused journeys, ensuring your users interact effortlessly with your brand.',
      icon: Palette,
    },
    {
      number: '03',
      title: 'Development & Implementation',
      desc: 'Our team develops scalable, secure, and high-performance digital solutions using modern technologies. Each system is optimized for SEO, speed, and long-term growth, providing a robust foundation for your evolving digital ecosystem.',
      icon: Code,
    },
    {
      number: '04',
      title: 'Launch & Optimization',
      desc: 'We manage deployment, testing, and performance monitoring to ensure a smooth launch. With continuous digital optimization, AI analytics, and ongoing support, we deliver measurable results that drive sustainable business growth.',
      icon: Zap,
    },
  ];

  // Client Testimonials Slider (00:59 - 01:04 in video)
  const TESTIMONIALS = [
    {
      id: 1,
      name: 'Maryam Suleman',
      role: 'Owner — MS Boutique, Karachi',
      review:
        'I’ve worked with multiple agencies, but Techrution Institute stands far ahead. They understand business — not just design. Highly recommended!',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&h=120&q=80',
    },
    {
      id: 2,
      name: 'Bilal Ahmed',
      role: 'E-commerce Seller — Multan',
      review:
        'Their branding and website work took my personal brand to the next level. Extremely creative and detail-oriented team.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80',
    },
    {
      id: 3,
      name: 'Fatima Noor',
      role: 'Digital Creator — Lahore',
      review:
        'Techrution Institute transformed our brand presence completely. Our online sales increased beyond expectations. Their professionalism and delivery speed are unmatched.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80',
    },
    {
      id: 4,
      name: 'Ahmed Raza',
      role: 'Founder — AR Traders, Lahore',
      review:
        'A highly talented team! They redesigned our e-commerce store beautifully and improved our conversions significantly. Their understanding of UI/UX is world-class.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80',
    },
    {
      id: 5,
      name: 'Hira Khan',
      role: 'Marketing Head — HK Fashion, Karachi',
      review:
        'Exceptional experience! From planning to execution, everything was smooth and professional. Techrution Institute is now our long-term digital partner.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&h=120&q=80',
    },
  ];

  // Latest Blogs (00:25 - 00:31 in video)
  const BLOGS = [
    {
      id: 'importance-of-seo-for-business-growth',
      title: 'Why SEO is the Most Powerful Digital Marketing Strategy for Business Growth',
      category: 'SEARCH STRATEGY',
      date: 'Latest',
      author: 'Techrution Institute',
      featured: true,
      img: 'https://images.unsplash.com/photo-1562577309-4932fdd64cd1?auto=format&fit=crop&w=1000&q=80',
      contentIntro: "In today's competitive digital landscape, businesses must find effective ways to stand out online. With millions of websites competing for attention, simply having a website is no longer enough. Businesses need a strategy that helps them reach the right audience and generate consistent traffic.",
      contentBody: "Search Engine Optimization (SEO) has become one of the most powerful digital marketing strategies for businesses looking to grow online. By optimizing websites for search engines, companies can increase visibility, attract potential customers, and build long-term credibility."
    },
    {
      id: 'future-of-digital-marketing-2026',
      title: 'The Future of Digital Marketing in 2026: Strategies Every Business Needs',
      category: 'AI & AUTOMATION',
      date: 'Aug 2026',
      author: 'Techrution Institute',
      featured: false,
      img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80',
      contentIntro: "As artificial intelligence and automated multi-agent frameworks evolve, marketing is shifting from manual campaign execution to algorithmic autonomous distribution.",
      contentBody: "Explore the core technological pillars that will define high-converting customer acquisition funnels over the next decade."
    },
    {
      id: 'top-trending-products-september-2025',
      title: 'Top Trending Products in September 2025',
      category: 'ECOMMERCE INSIGHTS',
      date: 'Sep 2025',
      author: 'Techrution Institute',
      featured: false,
      img: 'https://images.unsplash.com/photo-1556742049-0a67e557b683?auto=format&fit=crop&w=600&q=80',
      contentIntro: "Discover the highest-converting niche products, winning Shopify storefront architectures, and data-backed viral marketing strategies.",
      contentBody: "A comprehensive breakdown of supply chain optimization, micro-influencer scaling, and frictionless checkout implementations."
    },
  ];

  // FAQs (01:07 - 01:14 in video)
  const FAQS = [
    {
      q: 'What services does Techrution Institute offer?',
      a: 'We offer AI automation, web development, SEO & backlinks, digital marketing, Shopify and WordPress solutions, smart research, graphic design, and video editing.',
    },
    {
      q: 'How does AI automation help my business?',
      a: 'AI automation eliminates repetitive manual tasks, automates customer conversations with smart agents, coordinates cross-platform workflows, and allows your team to scale operations without proportional headcount increases.',
    },
    {
      q: 'Do you build custom websites or use templates?',
      a: 'We specialize in both bespoke custom-engineered platforms (React, Next.js, headless architectures) and high-performance custom WordPress / Shopify theme implementations tailored strictly to your branding and conversion goals.',
    },
    {
      q: 'Can you work with businesses in any industry?',
      a: 'Yes, we have served 200+ brands across eCommerce, technology, fashion, education, real estate, healthcare, B2B services, and digital media across Pakistan and internationally.',
    },
    {
      q: 'How do you measure success and performance?',
      a: 'We focus on concrete business metrics: ROAS (Return on Ad Spend), conversion rates, organic search impressions, page load speeds, lead generation volume, and customer acquisition cost reduction.',
    },
    {
      q: 'Do you offer SEO and backlink services together?',
      a: 'Yes, our comprehensive organic growth package combines complete on-page technical optimization with high-authority editorial outreach and backlink building.',
    },
    {
      q: 'Is AI automation suitable for small businesses?',
      a: 'Absolutely. In fact, small businesses benefit the most because AI tools level the playing field, allowing a small team to execute at the speed and scale of a large enterprise.',
    },
    {
      q: 'Do you require long-term contracts?',
      a: 'We offer flexible engagement models: project-based sprints with defined deliverables as well as monthly dedicated retainer partnerships.',
    },
  ];

  // ----------------------------------------------------
  // RENDER: HOME & SERVICES FULL FLOW (Video Match)
  // ----------------------------------------------------
  const renderDigitalAgencyFullView = () => (
    <div id="home-services-full-view" className="animate-in fade-in duration-200">
      {/* 2. Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28 border-b border-[#D5D9E5]/60 bg-gradient-to-b from-[#F0F2FA]/50 via-white to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Headlines & CTAs */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#6256E8]/10 border border-[#6256E8]/20 text-[#6256E8] text-xs font-mono font-bold tracking-wide">
                <Sparkles className="w-3.5 h-3.5" />
                <span>TECHRUTION INSTITUTE DIGITAL AGENCY</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-extrabold text-[#10172D] font-['Sora'] tracking-tight leading-[1.1]">
                Empowering Brands <br />
                With{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4059B5] via-[#6256E8] to-[#7356E8]">
                  Intelligent Digital
                </span>{' '}
                Systems
              </h1>

              <p className="text-base sm:text-lg text-[#10172D]/80 max-w-2xl leading-relaxed">
                We design and scale high-performing websites, automated AI workflows, conversion-optimized funnels, and enterprise digital solutions built for sustainable business growth.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => setConsultationModalOpen(true)}
                  className="px-7 py-3.5 rounded-xl text-sm font-bold text-white shadow-lg shadow-[#6256E8]/25 hover:shadow-xl hover:shadow-[#6256E8]/40 transition-all cursor-pointer bg-gradient-to-r from-[#4059B5] via-[#6256E8] to-[#7356E8] hover:scale-105"
                >
                  Book Free Consultation
                </button>
                <button
                  onClick={() => navigateToPage('portfolio')}
                  className="px-7 py-3.5 rounded-xl text-sm font-bold text-[#10172D] bg-white border border-[#D5D9E5] hover:bg-[#F0F2FA] transition-all cursor-pointer hover:scale-105"
                >
                  View Case Studies
                </button>
              </div>

              {/* Trust Badges */}
              <div className="pt-6 border-t border-[#D5D9E5]/60 grid grid-cols-3 gap-4 font-mono text-xs text-[#10172D]/70">
                <div>
                  <div className="font-extrabold text-xl text-[#10172D] font-['Sora']">150+</div>
                  <div>Projects Delivered</div>
                </div>
                <div>
                  <div className="font-extrabold text-xl text-[#10172D] font-['Sora']">98%</div>
                  <div>Client Satisfaction</div>
                </div>
                <div>
                  <div className="font-extrabold text-xl text-[#10172D] font-['Sora']">10+</div>
                  <div>Years Combined Exp</div>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Visual Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#D5D9E5] bg-[#10172D] aspect-[4/3] group">
                <EditableImage
                  id="techrution_hero_visual_graphic"
                  defaultSrc="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80"
                  alt="Techrution Digital Ecosystem"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#10172D] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1 z-10">
                  <div className="text-xs font-mono text-[#57F2C2] uppercase tracking-wider font-bold">
                    Autonomous Infrastructure
                  </div>
                  <div className="text-lg font-bold font-['Sora']">
                    Enterprise Speed, Conversion &amp; Scale
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Why Choose Cards */}
      <section className="py-20 bg-white border-b border-[#D5D9E5]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-mono font-bold text-[#6256E8] bg-[#6256E8]/10 px-3 py-1 rounded-full uppercase">
              WHY TECHRUTION DIGITAL
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#10172D] font-['Sora']">
              Why High-Growth Businesses Trust Us
            </h2>
            <p className="text-sm text-[#10172D]/70">
              We engineer measurable digital outcomes through strategy, design, and reliable technology execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.id}
                  className="p-8 rounded-3xl bg-[#F8F9FD] border border-[#D5D9E5] hover:border-[#6256E8] hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#6256E8]/10 text-[#6256E8] flex items-center justify-center group-hover:bg-[#6256E8] group-hover:text-white transition-colors">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-extrabold text-[#10172D] font-['Sora']">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#10172D]/75 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Services Carousel (00:28 - 00:36 in video) */}
      <section id="services" className="py-20 bg-white border-b border-[#D5D9E5]/60 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <div className="flex items-center justify-center gap-2 flex-wrap mb-1">
              <span className="text-xs font-mono font-bold text-[#6B7280] uppercase tracking-widest">
                BECAUSE AVERAGE ISN&apos;T AN OPTION
              </span>
              <span className="text-xs font-mono font-bold text-[#4059B5] bg-[#4059B5]/10 border border-[#4059B5]/20 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-2xs">
                <MapPin className="w-3.5 h-3.5 text-[#4059B5]" />
                <span>SABZAZAR METRO STATION NEAR AL-JANNAT PHARMACY BUILDING # 2 MULTAN</span>
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#10172D] font-['Sora'] tracking-tight">
              Ready to Scale Smarter?{' '}
              <span className="text-[#4059B5]">
                Explore Our Services
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#10172D]/75 max-w-2xl mx-auto leading-relaxed">
              We deliver digital marketing and intelligent solutions that automate processes, optimize performance, and accelerate measurable business growth in today&apos;s digital world
            </p>
          </div>

          {/* Cards Display Grid / Slider matching video */}
          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {SERVICES.slice(servicesSlideIndex, servicesSlideIndex + 4).map((service) => {
                const IconComp = service.icon;
                return (
                  <div
                    key={service.id}
                    className="bg-white border border-[#E5E7EB] rounded-3xl p-7 shadow-xs hover:shadow-xl hover:border-[#4059B5] transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div>
                      {/* Circular Icon matching video */}
                      <div className="w-14 h-14 rounded-full border border-[#4059B5]/20 bg-[#4059B5]/10 flex items-center justify-center text-[#4059B5] mb-5 group-hover:scale-110 transition-transform duration-300">
                        <IconComp className="w-7 h-7" />
                      </div>

                      <h3 className="text-lg font-bold text-[#10172D] font-['Sora'] leading-snug mb-3 group-hover:text-[#4059B5] transition-colors">
                        {service.title}
                      </h3>

                      <p className="text-xs text-[#10172D]/70 leading-relaxed">
                        {service.shortDesc}
                      </p>
                    </div>

                    <div className="pt-6 mt-4 border-t border-[#E5E7EB]/60">
                      <button
                        onClick={() => setSelectedServiceModal(service)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4059B5] hover:text-[#2E418A] group-hover:translate-x-1 transition-all cursor-pointer"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Navigation Buttons & Pagination Indicators */}
            <div className="flex items-center justify-center gap-4 mt-10">
              <button
                onClick={() =>
                  setServicesSlideIndex((prev) => (prev === 0 ? SERVICES.length - 4 : prev - 1))
                }
                className="w-10 h-10 rounded-full border border-[#D5D9E5] bg-white hover:bg-[#F0F2FA] text-[#10172D] flex items-center justify-center shadow-xs cursor-pointer transition-colors"
                aria-label="Previous services"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2">
                {Array.from({ length: Math.max(1, SERVICES.length - 3) }).map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setServicesSlideIndex(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      servicesSlideIndex === idx
                        ? 'w-7 bg-[#4059B5]'
                        : 'w-2 bg-[#D5D9E5] hover:bg-[#A6B2E0]'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={() =>
                  setServicesSlideIndex((prev) => (prev >= SERVICES.length - 4 ? 0 : prev + 1))
                }
                className="w-10 h-10 rounded-full border border-[#D5D9E5] bg-white hover:bg-[#F0F2FA] text-[#10172D] flex items-center justify-center shadow-xs cursor-pointer transition-colors"
                aria-label="Next services"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Services Location & Global Delivery Info Strip */}
          <div className="mt-12 bg-[#F8F9FD] border border-[#D5D9E5] rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#4059B5]/10 text-[#4059B5] flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-[#4059B5]" />
              </div>
              <div>
                <div className="text-xs font-mono font-bold text-[#4059B5] uppercase tracking-wider flex items-center gap-1.5">
                  <span>OUR OFFICE LOCATION &amp; WORLDWIDE DELIVERY</span>
                </div>
                <div className="text-base font-bold text-[#10172D] font-['Sora']">
                  SABZAZAR METRO STATION NEAR AL-JANNAT PHARMACY BUILDING # 2 MULTAN
                </div>
                <div className="text-xs text-[#10172D]/70 mt-0.5">
                  Serving clients locally across Pakistan &amp; globally across USA, UK, UAE, Canada, Australia &amp; Europe
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <a
                href="https://maps.google.com/?q=SABZAZAR+METRO+STATION+NEAR+AL-JANNAT+PHARMACY+BUILDING+2+MULTAN"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#10172D] hover:bg-[#4059B5] text-white text-xs font-bold transition-all text-center flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <MapPin className="w-3.5 h-3.5 text-[#57F2C2]" />
                <span>View on Map</span>
              </a>
              <button
                onClick={() => navigateToPage('contact')}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-[#D5D9E5] bg-white hover:bg-[#F0F2FA] text-[#10172D] text-xs font-bold transition-all cursor-pointer text-center whitespace-nowrap"
              >
                Contact Multan Office
              </button>
              <a
                href="https://wa.me/923136024723"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-[#D5D9E5] hover:bg-white text-[#10172D] text-xs font-bold transition-all text-center flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-[#25D366]" />
                <span>+92 313 6024723</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Interactive Tech Ecosystem HUD (00:37 - 00:44 in video) */}
      <section className="relative py-16 sm:py-20 bg-[#10172D] text-white border-b border-[#4059B5]/20 overflow-hidden">
        {/* Background Visual Mockup */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <EditableImage
            id="techrution_ecosystem_bg"
            defaultSrc="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80"
            alt="Digital Agency Workspace"
            containerClassName="w-full h-full"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#10172D]/90" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Top 4 Floating Node Pills from Video (00:37 - 00:44) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8">
            {TECH_NODES.slice(0, 4).map((node) => (
              <button
                key={node.id}
                onClick={() => setActiveTechNode(node.id)}
                className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer text-center border backdrop-blur-md flex items-center justify-center gap-2 ${
                  activeTechNode === node.id
                    ? 'bg-[#4059B5] border-white/40 text-white shadow-lg shadow-[#4059B5]/40 scale-[1.02]'
                    : 'bg-white/10 border-white/10 text-white/80 hover:bg-white/20 hover:text-white'
                }`}
              >
                <span>{node.label}</span>
              </button>
            ))}
          </div>

          {/* Center Dynamic Preview Area */}
          {(() => {
            const current = TECH_NODES.find((n) => n.id === activeTechNode) || TECH_NODES[0];
            return (
              <div className="bg-[#10172D]/80 border border-[#4059B5]/30 rounded-3xl p-6 sm:p-10 backdrop-blur-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-2xl">
                <div className="lg:col-span-6 space-y-4 text-left">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4059B5]/20 border border-[#4059B5]/40 text-[#57F2C2] text-xs font-mono font-bold uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{current.category}</span>
                  </div>

                  <h3 className="text-2xl sm:text-4xl font-extrabold text-white font-['Sora'] leading-tight">
                    {current.label}
                  </h3>

                  <p className="text-sm sm:text-base text-[#D5D9E5] leading-relaxed">
                    {current.desc}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => {
                        setConsultationData((prev) => ({ ...prev, service: current.label }));
                        setConsultationModalOpen(true);
                      }}
                      className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#4059B5] via-[#6256E8] to-[#7356E8] text-white text-xs sm:text-sm font-bold shadow-lg hover:opacity-95 transition-all cursor-pointer flex items-center gap-2"
                    >
                      <span>Get Custom Solution</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <a
                      href={`https://wa.me/923136024723?text=Hi%20Techrution%20Institute%2C%20I%20am%20interested%20in%20${encodeURIComponent(
                        current.label
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-bold transition-all flex items-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4 text-[#25D366]" />
                      <span>WhatsApp Us</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-6 aspect-[16/10] rounded-2xl overflow-hidden border border-[#4059B5]/30 bg-[#0B0F1D] relative shadow-xl group">
                  <EditableImage
                    id={`techrution_node_img_${current.id}`}
                    defaultSrc={current.image}
                    alt={current.label}
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#10172D] via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-4 left-4 right-4 bg-[#10172D]/90 backdrop-blur-md p-3 rounded-xl border border-white/10 flex items-center justify-between text-xs font-mono text-white">
                    <span className="text-[#57F2C2] font-bold">Techrution Architecture</span>
                    <span className="text-[#D5D9E5]/70">Verified Production Stack</span>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Bottom 4 Floating Node Pills from Video (00:37 - 00:44) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-8">
            {TECH_NODES.slice(4, 8).map((node) => (
              <button
                key={node.id}
                onClick={() => setActiveTechNode(node.id)}
                className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer text-center border backdrop-blur-md flex items-center justify-center gap-2 ${
                  activeTechNode === node.id
                    ? 'bg-[#4059B5] border-white/40 text-white shadow-lg shadow-[#4059B5]/40 scale-[1.02]'
                    : 'bg-white/10 border-white/10 text-white/80 hover:bg-white/20 hover:text-white'
                }`}
              >
                <span>{node.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Global Brands Marquee */}
      <section className="py-12 bg-white border-b border-[#D5D9E5]/60 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-xs font-mono font-bold text-[#10172D]/50 uppercase tracking-widest mb-6">
            ENTERPRISE PLATFORMS &amp; ECOSYSTEM PARTNERS
          </div>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14 opacity-75 grayscale hover:grayscale-0 transition-all">
            {GLOBAL_BRANDS.map((brand, idx) => (
              <div key={idx} className="font-bold text-sm sm:text-base font-['Sora'] text-[#10172D]">
                {brand.logo}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. 4 Steps Process (00:55 - 00:58 in video) */}
      <section className="py-20 bg-[#F8F9FD] border-b border-[#D5D9E5]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-mono font-bold text-[#6256E8] bg-[#6256E8]/10 px-3 py-1 rounded-full uppercase">
              OUR PROCESS
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#10172D] font-['Sora'] mt-3">
              How We Turn Ideas Into Results
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step) => {
              const IconComp = step.icon;
              return (
                <div
                  key={step.number}
                  className="bg-white border border-[#D5D9E5] rounded-3xl p-8 shadow-xs flex flex-col justify-between hover:border-[#6256E8] transition-all"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-3xl font-extrabold text-[#6256E8] font-mono">
                        {step.number}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-[#6256E8]/10 text-[#6256E8] flex items-center justify-center">
                        <IconComp className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="text-xl font-extrabold text-[#10172D] font-['Sora']">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#10172D]/75 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Testimonials Carousel (00:59 - 01:04 in video) */}
      <section className="py-20 bg-white border-b border-[#D5D9E5]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
            <div>
              <span className="text-xs font-mono font-bold text-[#6256E8] bg-[#6256E8]/10 px-3 py-1 rounded-full uppercase">
                CLIENT TESTIMONIALS
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-[#10172D] font-['Sora'] mt-3">
                What Our Clients Say
              </h2>
            </div>

            {/* Slide Navigation Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  setTestimonialSlideIndex((prev) =>
                    prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
                  )
                }
                className="w-11 h-11 rounded-full border border-[#D5D9E5] bg-white hover:bg-[#F0F2FA] text-[#10172D] flex items-center justify-center shadow-xs cursor-pointer transition-all hover:scale-105 active:scale-95"
                aria-label="Previous testimonial slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() =>
                  setTestimonialSlideIndex((prev) =>
                    (prev + 1) % TESTIMONIALS.length
                  )
                }
                className="w-11 h-11 rounded-full border border-[#D5D9E5] bg-white hover:bg-[#F0F2FA] text-[#10172D] flex items-center justify-center shadow-xs cursor-pointer transition-all hover:scale-105 active:scale-95"
                aria-label="Next testimonial slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Testimonial Cards Grid with Slide Transition */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 transition-all duration-300">
            {[0, 1, 2].map((offset) => {
              const item = TESTIMONIALS[(testimonialSlideIndex + offset) % TESTIMONIALS.length];
              return (
                <div
                  key={item.id}
                  className="bg-[#F8F9FD] border border-[#D5D9E5] rounded-3xl p-8 shadow-xs flex flex-col justify-between space-y-6 hover:shadow-lg hover:border-[#6256E8]/40 transition-all duration-300"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-xs sm:text-sm text-[#10172D]/85 leading-relaxed italic">
                      "{item.review}"
                    </p>
                  </div>

                  <div className="flex items-center gap-3 pt-4 border-t border-[#D5D9E5]/60">
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-[#D5D9E5]">
                      <EditableImage
                        id={`techrution_testimonial_avatar_${item.id}`}
                        defaultSrc={item.avatar}
                        alt={item.name}
                        containerClassName="w-full h-full"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-bold text-sm text-[#10172D] font-['Sora']">
                        {item.name}
                      </div>
                      <div className="text-[11px] text-[#10172D]/60">{item.role}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Dots Indicator with Slide Counter */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 pt-4">
            <div className="text-xs font-mono text-[#10172D]/60">
              Slide {testimonialSlideIndex + 1} of {TESTIMONIALS.length}
            </div>

            <div className="flex items-center justify-center gap-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setTestimonialSlideIndex(idx)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    testimonialSlideIndex === idx
                      ? 'bg-[#6256E8] w-8'
                      : 'bg-[#D5D9E5] hover:bg-[#A0A8C0] w-2.5'
                  }`}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  setTestimonialSlideIndex((prev) =>
                    prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
                  )
                }
                className="text-xs font-bold font-mono text-[#6256E8] hover:underline cursor-pointer flex items-center gap-1"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Previous</span>
              </button>
              <span className="text-[#D5D9E5]">•</span>
              <button
                onClick={() =>
                  setTestimonialSlideIndex((prev) =>
                    (prev + 1) % TESTIMONIALS.length
                  )
                }
                className="text-xs font-bold font-mono text-[#6256E8] hover:underline cursor-pointer flex items-center gap-1"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQs Section (01:07 - 01:14 in video) */}
      <section className="py-20 bg-[#F8F9FD] border-b border-[#D5D9E5]/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-mono font-bold text-[#6256E8] bg-[#6256E8]/10 px-3 py-1 rounded-full uppercase">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#10172D] font-['Sora'] mt-3">
              Got Questions? We Have Answers.
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#D5D9E5] rounded-2xl overflow-hidden shadow-xs"
              >
                <button
                  onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between font-bold text-sm sm:text-base text-[#10172D] font-['Sora'] cursor-pointer"
                >
                  <span>{faq.q}</span>
                  {openFaqIndex === idx ? (
                    <ChevronUp className="w-5 h-5 text-[#6256E8] flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                {openFaqIndex === idx && (
                  <div className="px-6 pb-5 text-xs sm:text-sm text-[#10172D]/75 leading-relaxed border-t border-[#F0F2FA] pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Call to Action Banner (01:15 - 01:21 in video) */}
      <section className="py-20 bg-gradient-to-r from-[#203a7a] via-[#334ea2] to-[#203a7a] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-['Sora']">
            Ready to Build Something Exceptional?
          </h2>
          <p className="text-base text-white/80 max-w-2xl mx-auto">
            Schedule a free strategy call with our digital experts. We'll analyze your goals and provide an actionable growth blueprint.
          </p>
          <div className="pt-4">
            <button
              onClick={() => setConsultationModalOpen(true)}
              className="px-8 py-4 rounded-xl text-sm font-bold text-[#10172D] bg-[#57F2C2] hover:bg-[#43dbae] shadow-xl hover:scale-105 transition-all cursor-pointer font-mono uppercase tracking-wider"
            >
              Claim Free Consultation Call →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
  // ----------------------------------------------------
  const renderAboutUsPage = () => (
    <div id="about-us-view" className="animate-in fade-in duration-200">
      {/* 1. Hero Section (00:00 - 00:05) */}
      <section className="bg-white py-20 sm:py-28 border-b border-[#D5D9E5]/60 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-6xl font-extrabold text-[#10172D] font-['Sora'] tracking-tight leading-[1.15]">
            We Create Digital Experiences <br />
            That{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4059B5] via-[#6256E8] to-[#7356E8]">
              Fuel Business Growth
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#10172D]/75 max-w-3xl mx-auto leading-relaxed">
            Techrution Institute is a full-service digital agency empowering brands with modern web development, performance marketing, and conversion-driven digital strategies designed to scale businesses in competitive markets.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => navigateToPage('contact')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl text-sm font-bold text-white bg-[#4059B5] hover:bg-[#344896] shadow-md hover:scale-105 transition-all cursor-pointer"
            >
              Work With Us
            </button>
            <button
              onClick={() => navigateToPage('portfolio')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl text-sm font-bold text-[#4059B5] bg-white border border-[#4059B5]/30 hover:bg-[#F0F2FA] hover:scale-105 transition-all cursor-pointer"
            >
              View Portfolio
            </button>
          </div>
        </div>
      </section>

      {/* 2. Blue Metrics Banner (00:06 - 00:08) */}
      <section className="bg-gradient-to-r from-[#203a7a] via-[#334ea2] to-[#203a7a] text-white py-14 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { num: '150+', label: 'PROJECTS DELIVERED', icon: Layers },
              { num: '98%', label: 'CLIENT SATISFACTION', icon: Shield },
              { num: '10+', label: 'INDUSTRIES SERVED', icon: Globe },
              { num: '5+', label: 'YEARS OF EXPERIENCE', icon: Calendar },
            ].map((stat, idx) => {
              const IconComp = stat.icon;
              return (
                <div
                  key={idx}
                  className="bg-white/10 border border-white/20 rounded-3xl p-6 text-center backdrop-blur-md hover:bg-white/15 transition-all duration-300 shadow-md"
                >
                  <div className="w-12 h-12 rounded-2xl bg-white/15 text-white mx-auto flex items-center justify-center mb-4">
                    <IconComp className="w-6 h-6 text-[#57F2C2]" />
                  </div>
                  <div className="text-3xl sm:text-5xl font-extrabold text-white font-['Sora'] mb-1">
                    {stat.num}
                  </div>
                  <div className="text-[11px] sm:text-xs font-mono font-bold tracking-wider text-white/80 uppercase">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Who We Are (00:09 - 00:11) */}
      <section className="py-20 sm:py-28 bg-white border-b border-[#D5D9E5]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#10172D] font-['Sora']">
                Who We Are
              </h2>

              <p className="text-sm sm:text-base text-[#10172D]/80 leading-relaxed">
                Techrution Institute is a results-driven digital agency delivering premium web development, AI automation, branding, SEO, and digital marketing solutions. We blend creativity, strategic thinking, and modern technology to help businesses build strong digital foundations and achieve sustainable growth.
              </p>

              <p className="text-xs sm:text-sm text-[#10172D]/70 leading-relaxed">
                Every project we undertake is crafted with precision, performance insights, and a deep understanding of your business objectives.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  'Strategy-first digital approach',
                  'Conversion-focused execution',
                  'Long-term scalability mindset',
                  'Clear and transparent communication',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-[#10172D]">
                    <div className="w-5 h-5 rounded-full bg-[#4059B5] text-white flex items-center justify-center flex-shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Image with EditableMedia (00:10 in video) */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#D5D9E5] bg-[#10172D] aspect-[4/3]">
                <EditableImage
                  id="techrution_about_who_we_are_img"
                  defaultSrc="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
                  alt="Techrution Digital Agency Team"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Vision & Our Mission (00:12 in video) */}
      <section className="py-16 bg-[#F8F9FD] border-b border-[#D5D9E5]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vision Card */}
            <div className="bg-white border border-[#D5D9E5] rounded-3xl p-8 shadow-xs space-y-4 hover:border-[#4059B5] transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-[#4059B5] text-white flex items-center justify-center">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#10172D] font-['Sora']">Our Vision</h3>
              <p className="text-sm text-[#10172D]/75 leading-relaxed">
                To become a globally trusted digital partner for businesses seeking scalable, innovative, and high-impact digital solutions.
              </p>
            </div>

            {/* Mission Card */}
            <div className="bg-white border border-[#D5D9E5] rounded-3xl p-8 shadow-xs space-y-4 hover:border-[#4059B5] transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-[#4059B5] text-white flex items-center justify-center">
                <Rocket className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#10172D] font-['Sora']">Our Mission</h3>
              <p className="text-sm text-[#10172D]/75 leading-relaxed">
                To help brands grow through intelligent design, modern web technologies, and data-driven marketing strategies that deliver measurable and meaningful results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Businesses Trust Techrution Digital (00:13 - 00:14 in video) */}
      <section className="py-20 sm:py-24 bg-white border-b border-[#D5D9E5]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#10172D] font-['Sora']">
              Why Businesses Trust Techrution Digital
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Proven Results', icon: Rocket },
              { title: 'Industry Expertise', icon: Shield },
              { title: 'Premium Quality Standards', icon: Award },
              { title: 'Transparent & Collaborative Process', icon: Users },
            ].map((card, idx) => {
              const IconComp = card.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#F8F9FD] border border-[#D5D9E5] rounded-3xl p-8 text-center hover:border-[#4059B5] hover:shadow-lg transition-all"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#4059B5]/10 text-[#4059B5] mx-auto flex items-center justify-center mb-4">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-[#10172D] font-['Sora']">
                    {card.title}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Let's Build Something Exceptional CTA (00:15 - 00:20 in video) */}
      <section className="py-20 bg-[#F8F9FD] border-b border-[#D5D9E5]/60 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#10172D] font-['Sora']">
            Let's Build Something Exceptional
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#10172D]/70 max-w-2xl mx-auto">
            Partner with Techrution Institute and transform your online presence into a powerful digital growth engine.
          </p>
          <div className="mt-8">
            <button
              onClick={() => navigateToPage('contact')}
              className="px-8 py-3.5 rounded-xl text-sm font-bold text-white bg-[#4059B5] hover:bg-[#344896] shadow-md hover:scale-105 transition-all cursor-pointer"
            >
              Start Your Project
            </button>
          </div>
        </div>
      </section>
    </div>
  );

  // ----------------------------------------------------
  // RENDER: BLOGS VIEW (Exact Video Match 00:25 - 00:46)
  // ----------------------------------------------------
  const renderBlogsPage = () => {
    // If viewing a specific single blog post (00:32 - 00:45 in video)
    if (activeBlogSlug) {
      const currentBlog = BLOGS.find((b) => b.id === activeBlogSlug) || BLOGS[0];
      return (
        <div id="blog-detail-view" className="animate-in fade-in duration-200 bg-[#F8F9FD]">
          {/* Blog Detail Hero Banner */}
          <section className="bg-[#10172D] text-white pt-16 pb-16 relative overflow-hidden border-b border-[#4059B5]/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <button
                onClick={() => setActiveBlogSlug(null)}
                className="inline-flex items-center gap-2 text-xs font-mono text-[#8A96F0] hover:text-white mb-6 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>← Back to all blogs</span>
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#4059B5]/30 border border-[#8A96F0]/40 text-[#57F2C2] text-xs font-mono font-bold uppercase">
                    {currentBlog.category}
                  </span>
                  <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-['Sora'] leading-tight">
                    {currentBlog.title}
                  </h1>
                  <div className="flex items-center gap-4 text-xs text-[#D5D9E5] font-mono">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#8A96F0]" />
                      <span>{currentBlog.date}</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-[#8A96F0]" />
                      <span>{currentBlog.author}</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="aspect-[16/10] rounded-3xl overflow-hidden border border-white/20 shadow-2xl bg-slate-900">
                    <EditableImage
                      id={`techrution_single_blog_img_${currentBlog.id}`}
                      defaultSrc={currentBlog.img}
                      alt={currentBlog.title}
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Article Body + Sticky Sidebar (00:34 - 00:43 in video) */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Main Article Content */}
              <div className="lg:col-span-8 bg-white border border-[#D5D9E5] rounded-3xl p-8 sm:p-12 shadow-xs space-y-8 text-[#10172D]">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-['Sora'] mb-4">
                    Introduction
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-[#10172D]/80 mb-4">
                    {currentBlog.contentIntro}
                  </p>
                  <p className="text-sm sm:text-base leading-relaxed text-[#10172D]/80">
                    {currentBlog.contentBody}
                  </p>
                </div>

                <div className="border-t border-[#D5D9E5]/60 pt-6 space-y-4">
                  <h3 className="text-xl sm:text-2xl font-bold font-['Sora']">
                    Builds Trust and Credibility
                  </h3>
                  <p className="text-sm leading-relaxed text-[#10172D]/80">
                    Websites that appear on the first page of search results are often perceived as more trustworthy and authoritative. High search rankings signal that your website provides valuable and relevant content.
                  </p>
                  <p className="text-sm leading-relaxed text-[#10172D]/80">
                    Consistently publishing high-quality content and maintaining a well-optimized website helps build credibility with both users and search engines.
                  </p>
                </div>

                <div className="border-t border-[#D5D9E5]/60 pt-6 space-y-4">
                  <h3 className="text-xl sm:text-2xl font-bold font-['Sora']">
                    Cost-Effective Marketing Strategy
                  </h3>
                  <p className="text-sm leading-relaxed text-[#10172D]/80">
                    Unlike paid advertising, SEO focuses on generating long-term organic traffic without continually paying for clicks or impressions.
                  </p>
                </div>

                <div className="border-t border-[#D5D9E5]/60 pt-6 space-y-4">
                  <h3 className="text-xl sm:text-2xl font-bold font-['Sora']">
                    Better User Experience
                  </h3>
                  <p className="text-sm leading-relaxed text-[#10172D]/80">
                    SEO is not just about search engines—it also focuses on improving the overall user experience. A well-optimized website should load quickly, be mobile-friendly, and offer easy navigation.
                  </p>
                </div>

                <div className="border-t border-[#D5D9E5]/60 pt-6 space-y-4">
                  <h3 className="text-xl sm:text-2xl font-bold font-['Sora']">
                    Key Components of an Effective SEO Strategy
                  </h3>
                  <div className="space-y-4 text-sm text-[#10172D]/80">
                    <div className="bg-[#F8F9FD] p-4 rounded-2xl border border-[#D5D9E5]">
                      <div className="font-bold text-[#10172D] mb-1">1. Keyword Research</div>
                      <p className="text-xs">Helps understand what target audiences are searching for online, creating content that directly addresses customer intent.</p>
                    </div>
                    <div className="bg-[#F8F9FD] p-4 rounded-2xl border border-[#D5D9E5]">
                      <div className="font-bold text-[#10172D] mb-1">2. On-Page SEO</div>
                      <p className="text-xs">Optimizing title tags, meta descriptions, image compression, structured content silos, and fast internal linking.</p>
                    </div>
                    <div className="bg-[#F8F9FD] p-4 rounded-2xl border border-[#D5D9E5]">
                      <div className="font-bold text-[#10172D] mb-1">3. Technical SEO</div>
                      <p className="text-xs">Ensuring fast server response times, SSL security, XML sitemaps, clean mobile responsiveness, and high Core Web Vitals scores.</p>
                    </div>
                    <div className="bg-[#F8F9FD] p-4 rounded-2xl border border-[#D5D9E5]">
                      <div className="font-bold text-[#10172D] mb-1">4. Content Marketing &amp; Backlinks</div>
                      <p className="text-xs">Publishing authoritative articles and securing high-domain authority editorial backlinks that elevate organic rankings.</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#D5D9E5]/60 pt-6 space-y-3 bg-[#F0F2FA] p-6 rounded-2xl">
                  <h4 className="font-bold text-base font-['Sora'] text-[#10172D]">
                    How Techrution Institute Helps Businesses Improve SEO
                  </h4>
                  <p className="text-xs text-[#10172D]/80 leading-relaxed">
                    At Techrution Institute, we help businesses achieve higher search rankings through customized SEO strategies including comprehensive keyword research, on-page optimization, technical speed audits, content marketing, and high-impact link-building campaigns.
                  </p>
                </div>
              </div>

              {/* Right Sticky Sidebar (00:35 in video) */}
              <div className="lg:col-span-4 space-y-6 sticky top-28">
                {/* Share Card */}
                <div className="bg-white border border-[#D5D9E5] rounded-3xl p-6 shadow-xs">
                  <div className="text-xs font-mono font-bold text-[#10172D] uppercase tracking-wider mb-4">
                    Share this article
                  </div>
                  <div className="flex items-center gap-3">
                    <a href="https://www.facebook.com/share/19LAvovvGF/?mibextid=wwXIfr" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl bg-[#F0F2FA] hover:bg-[#4059B5] hover:text-white text-[#4059B5] flex items-center justify-center transition-colors">
                      <Facebook className="w-4 h-4" />
                    </a>
                    <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl bg-[#F0F2FA] hover:bg-[#4059B5] hover:text-white text-[#4059B5] flex items-center justify-center transition-colors">
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl bg-[#F0F2FA] hover:bg-[#4059B5] hover:text-white text-[#4059B5] flex items-center justify-center transition-colors">
                      <Twitter className="w-4 h-4" />
                    </a>
                    <a href="https://wa.me/923136024723" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl bg-[#F0F2FA] hover:bg-[#25D366] hover:text-white text-[#25D366] flex items-center justify-center transition-colors">
                      <MessageCircle className="w-4 h-4" />
                    </a>
                    <a href="https://www.instagram.com/techrution_institute_01?igsh=MWwwazk0dmxyeWc1Mg%3D%3D&igsi=MWwwazk0dmxyeWc1Mg%3D%3D&utm_source=qr" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl bg-[#F0F2FA] hover:bg-[#E1306C] hover:text-white text-[#E1306C] flex items-center justify-center transition-colors">
                      <Instagram className="w-4 h-4" />
                    </a>
                    <a href="https://www.youtube.com/@TechrutionInstituteofTechnolog" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl bg-[#F0F2FA] hover:bg-[#FF0000] hover:text-white text-[#FF0000] flex items-center justify-center transition-colors">
                      <Youtube className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Free Strategy Call CTA (00:35 in video) */}
                <div className="bg-gradient-to-br from-[#4059B5] via-[#334ea2] to-[#10172D] text-white rounded-3xl p-8 shadow-xl space-y-4 text-center">
                  <h3 className="text-xl font-extrabold font-['Sora']">
                    Want Results, Not Rankings?
                  </h3>
                  <p className="text-xs text-[#D5D9E5] leading-relaxed">
                    Get a free SEO growth roadmap tailored to your business.
                  </p>
                  <button
                    onClick={() => setConsultationModalOpen(true)}
                    className="w-full py-3.5 rounded-xl bg-white text-[#4059B5] text-xs font-bold shadow-md hover:bg-slate-100 transition-all cursor-pointer"
                  >
                    Free Strategy Call →
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* More Insights from Techrution Institute (00:44 - 00:45 in video) */}
          <section className="bg-white py-16 border-t border-[#D5D9E5]/60">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h3 className="text-2xl font-extrabold text-[#10172D] font-['Sora'] mb-8 text-center">
                More Insights from Techrution Institute
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {BLOGS.filter((b) => b.id !== activeBlogSlug).map((blog) => (
                  <div
                    key={blog.id}
                    className="bg-[#F8F9FD] border border-[#D5D9E5] rounded-3xl overflow-hidden p-6 flex flex-col justify-between hover:border-[#4059B5] transition-all shadow-xs"
                  >
                    <div>
                      <h4 className="font-bold text-lg text-[#10172D] font-['Sora'] mb-2">
                        {blog.title}
                      </h4>
                      <p className="text-xs text-[#10172D]/70 line-clamp-2 mb-4">
                        {blog.contentIntro}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setActiveBlogSlug(blog.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4059B5] hover:underline cursor-pointer"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      );
    }

    // Default Blogs Index (00:25 - 00:31 in video)
    const featuredBlog = BLOGS[0];
    const otherBlogs = BLOGS.slice(1);

    return (
      <div id="blogs-index-view" className="animate-in fade-in duration-200">
        {/* Blogs Hero (00:25 in video) */}
        <section className="bg-gradient-to-r from-[#2A4596] via-[#3d5bb0] to-[#2A4596] text-white pt-20 pb-20 relative overflow-hidden text-center border-b border-white/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <h1 className="text-4xl sm:text-6xl font-extrabold text-white font-['Sora'] tracking-tight">
              Blogs &amp; Insights
            </h1>
            <p className="mt-4 text-base sm:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
              Expert insights, strategies, and trends to help your business grow digitally with confidence.
            </p>
          </div>
        </section>

        {/* Featured Article Card (00:26 - 00:28 in video) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-white border border-[#D5D9E5] rounded-3xl overflow-hidden shadow-md grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 aspect-[16/10] overflow-hidden bg-slate-900">
              <EditableImage
                id="techrution_featured_blog_main_img"
                defaultSrc={featuredBlog.img}
                alt={featuredBlog.title}
                containerClassName="w-full h-full"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="lg:col-span-6 p-8 sm:p-12 space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-[#4059B5]/10 text-[#4059B5] text-xs font-mono font-bold uppercase">
                Featured
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#10172D] font-['Sora'] leading-snug">
                {featuredBlog.title}
              </h2>
              <div className="flex items-center gap-4 text-xs text-[#10172D]/60 font-mono">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#4059B5]" />
                  <span>{featuredBlog.date}</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#4059B5]" />
                  <span>{featuredBlog.author}</span>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => {
                    setActiveBlogSlug(featuredBlog.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-6 py-3 rounded-xl bg-[#4059B5] hover:bg-[#344896] text-white text-xs font-bold shadow-md hover:scale-105 transition-all inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Latest Articles Grid (00:29 - 00:31 in video) */}
        <section className="bg-[#F8F9FD] py-16 border-t border-[#D5D9E5]/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#10172D] font-['Sora'] mb-10 text-center">
              Latest Articles
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {otherBlogs.map((blog) => (
                <article
                  key={blog.id}
                  className="bg-white border border-[#D5D9E5] rounded-3xl overflow-hidden shadow-xs hover:border-[#4059B5] hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[16/9] overflow-hidden bg-slate-900">
                      <EditableImage
                        id={`techrution_blog_thumb_${blog.id}`}
                        defaultSrc={blog.img}
                        alt={blog.title}
                        containerClassName="w-full h-full"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6 sm:p-8">
                      <span className="text-[10px] font-mono font-bold text-[#4059B5] uppercase">
                        {blog.category}
                      </span>
                      <h4 className="font-bold text-xl text-[#10172D] font-['Sora'] mt-1 leading-snug">
                        {blog.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#10172D]/70 mt-2 line-clamp-2">
                        {blog.contentIntro}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 pt-0">
                    <button
                      onClick={() => {
                        setActiveBlogSlug(blog.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4059B5] hover:underline cursor-pointer"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  };

  // ----------------------------------------------------
  // RENDER: CONTACT US VIEW (Exact Video Match 00:21 - 00:24, 00:47 - 00:58)
  // ----------------------------------------------------
  const renderContactUsPage = () => (
    <div id="contact-us-view" className="animate-in fade-in duration-200">
      {/* 1. Contact Hero (00:21, 00:48 in video) */}
      <section className="bg-gradient-to-r from-[#2A4596] via-[#3d5bb0] to-[#2A4596] text-white pt-20 pb-20 relative overflow-hidden text-center border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white font-['Sora'] tracking-tight">
            Let's Build Something <br />
            Exceptional Together
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
            Have a project in mind or need expert guidance? Our team is ready to help you design, scale, and grow powerful digital experiences that deliver real business results.
          </p>
        </div>
      </section>

      {/* 2. Contact Main Section (00:49 - 00:52 in video) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Get in Touch Info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#10172D] font-['Sora'] mb-3">
                Get in Touch with Techrution Digital
              </h2>
              <p className="text-sm text-[#10172D]/75 leading-relaxed">
                Whether you're planning to build a high-performance website, strengthen your digital presence, or scale your business online — our specialists are just one message away.
              </p>
            </div>

            <div className="space-y-6">
              {/* Email Us */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#4059B5]/10 text-[#4059B5] flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm text-[#10172D] font-['Sora']">
                    Email Us
                  </div>
                  <a
                    href="mailto:jonibaba868@gmail.com"
                    className="text-xs text-[#10172D]/75 hover:text-[#4059B5] font-mono transition-colors"
                  >
                    jonibaba868@gmail.com
                  </a>
                </div>
              </div>

              {/* Call Us */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#4059B5]/10 text-[#4059B5] flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm text-[#10172D] font-['Sora']">
                    Call Us
                  </div>
                  <a
                    href="tel:+923136024723"
                    className="text-xs text-[#10172D]/75 hover:text-[#4059B5] font-mono transition-colors"
                  >
                    +92 313 6024723
                  </a>
                </div>
              </div>

              {/* Office Location */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#4059B5]/10 text-[#4059B5] flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm text-[#10172D] font-['Sora']">
                    Office Location
                  </div>
                  <div className="text-xs text-[#10172D]/75">
                    Pakistan • Serving Clients Worldwide
                  </div>
                  <div className="text-[11px] text-[#10172D]/60 mt-0.5">
                    SABZAZAR METRO STATION NEAR AL-JANNAT PHARMACY BUILDING # 2 MULTAN
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Start Your Project Form Card (00:50 - 00:52 in video) */}
          <div className="lg:col-span-7 bg-white border border-[#D5D9E5] rounded-3xl p-8 sm:p-10 shadow-lg">
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#10172D] font-['Sora'] mb-6">
              Start Your Project
            </h3>

            {contactSubmitted ? (
              <div className="p-4 rounded-xl bg-[#57F2C2]/20 border border-[#57F2C2] text-[#10172D] text-sm font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#4059B5]" />
                <span>Your message has been sent to our desk!</span>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={contactData.fullName}
                      onChange={(e) =>
                        setContactData({ ...contactData, fullName: e.target.value })
                      }
                      className="w-full bg-[#F8F9FD] border border-[#D5D9E5] rounded-xl px-4 py-3.5 text-xs sm:text-sm text-[#10172D] focus:outline-none focus:border-[#4059B5]"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      required
                      placeholder="Email Address"
                      value={contactData.email}
                      onChange={(e) =>
                        setContactData({ ...contactData, email: e.target.value })
                      }
                      className="w-full bg-[#F8F9FD] border border-[#D5D9E5] rounded-xl px-4 py-3.5 text-xs sm:text-sm text-[#10172D] focus:outline-none focus:border-[#4059B5]"
                    />
                  </div>
                </div>

                <div>
                  <input
                    type="text"
                    placeholder="Company / Brand (Optional)"
                    value={contactData.company}
                    onChange={(e) =>
                      setContactData({ ...contactData, company: e.target.value })
                    }
                    className="w-full bg-[#F8F9FD] border border-[#D5D9E5] rounded-xl px-4 py-3.5 text-xs sm:text-sm text-[#10172D] focus:outline-none focus:border-[#4059B5]"
                  />
                </div>

                <div>
                  <select
                    value={contactData.service}
                    onChange={(e) =>
                      setContactData({ ...contactData, service: e.target.value })
                    }
                    className="w-full bg-[#F8F9FD] border border-[#D5D9E5] rounded-xl px-4 py-3.5 text-xs sm:text-sm text-[#10172D] focus:outline-none focus:border-[#4059B5]"
                  >
                    <option value="Web Development">Web Development</option>
                    <option value="Shopify CMS">Shopify CMS</option>
                    <option value="WordPress CMS">WordPress CMS</option>
                    <option value="Performance Marketing">Performance Marketing</option>
                    <option value="AI Automation & Tools">AI Automation &amp; Tools</option>
                    <option value="Graphic Design">Graphic Design</option>
                    <option value="Video Editing">Video Editing</option>
                    <option value="SEO & Backlink Building">SEO &amp; Backlink Building</option>
                  </select>
                </div>

                <div>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about your project"
                    value={contactData.message}
                    onChange={(e) =>
                      setContactData({ ...contactData, message: e.target.value })
                    }
                    className="w-full bg-[#F8F9FD] border border-[#D5D9E5] rounded-xl px-4 py-3.5 text-xs sm:text-sm text-[#10172D] focus:outline-none focus:border-[#4059B5]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl text-sm font-bold text-white bg-[#4059B5] hover:bg-[#344896] transition-all shadow-md cursor-pointer hover:scale-[1.01]"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 3. Bottom 4 Metric Badges (00:53 in video) */}
      <section className="bg-gradient-to-r from-[#203a7a] via-[#334ea2] to-[#203a7a] text-white py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl sm:text-5xl font-extrabold text-white font-['Sora']">150+</div>
              <div className="text-xs text-white/80 font-mono mt-1 uppercase tracking-wider">Projects Delivered</div>
            </div>
            <div>
              <div className="text-3xl sm:text-5xl font-extrabold text-white font-['Sora']">98%</div>
              <div className="text-xs text-white/80 font-mono mt-1 uppercase tracking-wider">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-3xl sm:text-5xl font-extrabold text-white font-['Sora']">10+</div>
              <div className="text-xs text-white/80 font-mono mt-1 uppercase tracking-wider">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl sm:text-5xl font-extrabold text-white font-['Sora']">24/7</div>
              <div className="text-xs text-white/80 font-mono mt-1 uppercase tracking-wider">Support Available</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  return (
    <div className="min-h-screen bg-white text-[#10172D] font-sans selection:bg-[#6256E8] selection:text-white flex flex-col justify-between">
      {/* 0. Top Thin Line Bar with Adjusted Text & Responsive Alignment */}
      <div className="bg-[#10172D] border-b border-[#4059B5]/20 text-[#D5D9E5] text-xs py-2 px-4 sm:px-8 sticky top-0 z-50 shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-y-2 gap-x-4">
          {/* Left Contact & Location Items */}
          <div className="flex items-center gap-3 sm:gap-5 font-mono text-[11px] flex-wrap">
            <a
              href="mailto:jonibaba868@gmail.com"
              className="flex items-center gap-1.5 hover:text-[#57F2C2] transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-[#8A96F0]" />
              <span>jonibaba868@gmail.com</span>
            </a>
            <span className="text-white/20 hidden sm:inline">|</span>
            <a
              href="https://wa.me/923136024723"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 hover:text-[#57F2C2] transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#8A96F0]" />
              <span>+92 313 6024723</span>
            </a>
            <span className="text-white/20 hidden md:inline">|</span>
            <a
              href="https://maps.google.com/?q=MIT+Institute+Multan+New+Shalimar+Colony+Bosan+Road+Multan"
              target="_blank"
              rel="noreferrer"
              className="hidden md:flex items-center gap-1.5 hover:text-[#57F2C2] transition-colors whitespace-nowrap"
            >
              <MapPin className="w-3.5 h-3.5 text-[#57F2C2]" />
              <span>Multan, Pakistan</span>
            </a>
          </div>

          {/* Right Brand Text & Social Links */}
          <div className="flex items-center gap-3 sm:gap-4 text-xs font-medium">
            <span className="text-[#8A96F0] font-mono text-[11px] hidden xl:inline whitespace-nowrap">
              TECHRUTION INSTITUTE
            </span>
            <div className="flex items-center gap-2.5 sm:gap-3 text-xs whitespace-nowrap">
              <a
                href="https://www.facebook.com/share/19LAvovvGF/?mibextid=wwXIfr"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors flex items-center gap-1 text-[11px]"
                aria-label="Facebook"
              >
                <Facebook className="w-3.5 h-3.5 text-[#8A96F0]" />
                <span className="hidden sm:inline">Facebook</span>
              </a>
              <span className="text-white/20">•</span>
              <a
                href="https://www.instagram.com/techrution_institute_01?igsh=MWwwazk0dmxyeWc1Mg%3D%3D&igsi=MWwwazk0dmxyeWc1Mg%3D%3D&utm_source=qr"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors flex items-center gap-1 text-[11px]"
                aria-label="Instagram"
              >
                <Instagram className="w-3.5 h-3.5 text-[#8A96F0]" />
                <span className="hidden sm:inline">Instagram</span>
              </a>
              <span className="text-white/20">•</span>
              <a
                href="https://www.youtube.com/@TechrutionInstituteofTechnolog"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors flex items-center gap-1 text-[11px]"
                aria-label="YouTube"
              >
                <Youtube className="w-3.5 h-3.5 text-[#8A96F0]" />
                <span className="hidden sm:inline">YouTube</span>
              </a>
              <span className="text-white/20">•</span>
              <a
                href="https://wa.me/923136024723"
                target="_blank"
                rel="noreferrer"
                className="text-[#57F2C2] hover:text-[#43dbae] font-bold transition-colors flex items-center gap-1 text-[11px]"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 1. Header / Navbar with Editable Logo & Direct Page Switching */}
      <header className="bg-white/95 border-b border-[#D5D9E5]/60 sticky top-8 sm:top-9 z-40 shadow-xs backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div
              onClick={() => navigateToPage('home')}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-xl overflow-hidden shadow-md flex items-center justify-center bg-gradient-to-br from-[#4059B5] via-[#6256E8] to-[#7356E8] p-0.5 relative">
                <EditableImage
                  id="techrution_brand_logo_main"
                  defaultSrc=""
                  alt="Techrution Logo"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover rounded-[10px]"
                  fallbackContent={
                    <div className="w-full h-full bg-[#10172D] rounded-[10px] flex items-center justify-center font-bold text-white font-mono text-base">
                      TI
                    </div>
                  }
                />
              </div>
              <div>
                <div className="font-extrabold text-lg sm:text-xl text-[#10172D] tracking-tight font-['Sora'] leading-tight group-hover:text-[#6256E8] transition-colors">
                  TECHRUTION INSTITUTE
                </div>
                <div className="text-[10px] font-mono font-bold tracking-wider text-[#6256E8] uppercase">
                  OF TECHNOLOGY
                </div>
              </div>
            </div>

            {/* Desktop Navigation Links with responsive flexible adjustable spacing */}
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 2xl:gap-2 text-xs xl:text-sm font-semibold text-[#10172D]">
              {[
                { id: 'home', label: 'Home' },
                { id: 'services', label: 'Services' },
                { id: 'portfolio', label: 'Portfolio' },
                { id: 'ai-automation', label: 'AI & Automation' },
                { id: 'tools', label: 'Tools' },
                { id: 'about', label: 'About Us' },
                { id: 'blogs', label: 'Blogs' },
                { id: 'contact', label: 'Contact Us' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => navigateToPage(tab.id as PageTab)}
                  className={`px-2.5 xl:px-3 py-1.5 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                    activePage === tab.id
                      ? 'text-[#6256E8] font-bold bg-[#6256E8]/10 shadow-xs'
                      : 'hover:text-[#6256E8] hover:bg-[#F0F2FA] text-[#10172D]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>

            {/* CTA Button & Mobile Hamburger Toggle */}
            <div className="flex items-center gap-2 sm:gap-3">
              {onBackToAcademy && (
                <button
                  onClick={onBackToAcademy}
                  className="hidden md:inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#4059B5] hover:text-[#10172D] bg-[#D5D9E5]/30 hover:bg-[#D5D9E5]/60 px-3 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>← Academy</span>
                </button>
              )}

              <button
                onClick={() => setConsultationModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white shadow-md hover:shadow-lg transition-all cursor-pointer bg-gradient-to-r from-[#4059B5] via-[#6256E8] to-[#7356E8] hover:opacity-95 whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Contact Now</span>
              </button>

              {/* Mobile menu trigger */}
              <button
                onClick={() => setMobileNavOpen(!mobileNavOpen)}
                className="lg:hidden p-2 rounded-xl bg-[#F0F2FA] text-[#10172D] hover:bg-[#E5ECEA] transition-colors cursor-pointer"
                aria-label="Toggle navigation menu"
              >
                {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileNavOpen && (
          <div className="lg:hidden bg-white border-t border-[#D5D9E5]/60 px-4 py-4 space-y-1.5 shadow-lg animate-in slide-in-from-top-2 duration-200">
            {[
              { id: 'home', label: 'Home' },
              { id: 'services', label: 'Services' },
              { id: 'portfolio', label: 'Portfolio' },
              { id: 'ai-automation', label: 'AI & Automation' },
              { id: 'tools', label: 'Tools' },
              { id: 'about', label: 'About Us' },
              { id: 'blogs', label: 'Blogs' },
              { id: 'contact', label: 'Contact Us' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => navigateToPage(item.id as PageTab)}
                className={`w-full text-left block px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  activePage === item.id
                    ? 'bg-[#6256E8]/10 text-[#6256E8] font-bold'
                    : 'text-[#10172D] hover:bg-[#F0F2FA] hover:text-[#6256E8]'
                }`}
              >
                {item.label}
              </button>
            ))}

            {onBackToAcademy && (
              <button
                onClick={() => {
                  setMobileNavOpen(false);
                  onBackToAcademy();
                }}
                className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-[#4059B5] bg-[#D5D9E5]/30 hover:bg-[#D5D9E5]/50 transition-colors mt-2 flex items-center justify-between cursor-pointer"
              >
                <span>← Back to Academy Courses</span>
              </button>
            )}
          </div>
        )}
      </header>

      {/* MAIN CONTENT: Rendered strictly according to activePage */}
      <main className="flex-1">
        {/* ==================== 1. HOME & SERVICES FULL FLOW (00:00 - 01:41 in previous video) ==================== */}
        {(activePage === 'home' || activePage === 'services') && renderDigitalAgencyFullView()}

        {/* ==================== 2. PORTFOLIO VIEW ==================== */}
        {activePage === 'portfolio' && (
          <div>
            <PortfolioShowcase
              onSelectService={() => navigateToPage('services')}
              onContactClick={() => setConsultationModalOpen(true)}
            />
          </div>
        )}

        {/* ==================== 3. AI & AUTOMATION VIEW ==================== */}
        {activePage === 'ai-automation' && (
          <div>
            <AIAgentsShowcase />
          </div>
        )}

        {/* ==================== 4. TOOLS VIEW ==================== */}
        {activePage === 'tools' && (
          <div>
            <ToolsShowcase />
          </div>
        )}

        {/* ==================== 5. ABOUT US VIEW (Exact Video Match 00:00 - 00:20) ==================== */}
        {activePage === 'about' && renderAboutUsPage()}

        {/* ==================== 6. BLOGS VIEW (Exact Video Match 00:25 - 00:46) ==================== */}
        {activePage === 'blogs' && renderBlogsPage()}

        {/* ==================== 7. CONTACT US VIEW (Exact Video Match 00:21 - 00:24, 00:47 - 00:58) ==================== */}
        {activePage === 'contact' && renderContactUsPage()}
      </main>

      {/* 14. Footer (Deep Navy) with Direct Page Switch Links */}
      <footer className="bg-[#10172D] text-white pt-16 pb-12 border-t border-[#4059B5]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            {/* Brand column */}
            <div className="space-y-4">
              <div
                onClick={() => navigateToPage('home')}
                className="flex items-center gap-3 cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl overflow-hidden shadow-sm flex items-center justify-center bg-gradient-to-br from-[#4059B5] via-[#6256E8] to-[#7356E8] p-0.5 relative group">
                  <EditableImage
                    id="techrution_brand_logo_footer"
                    defaultSrc=""
                    alt="Techrution Logo Footer"
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover rounded-[10px]"
                    fallbackContent={
                      <div className="w-full h-full bg-[#10172D] rounded-[10px] flex items-center justify-center font-bold text-white font-mono text-sm">
                        TI
                      </div>
                    }
                  />
                </div>
                <div className="font-extrabold text-xl text-white font-['Sora']">
                  Techrution Institute
                </div>
              </div>

              <p className="text-xs text-[#D5D9E5] leading-relaxed">
                TECHRUTION INSTITUTE delivers innovative digital solutions, empowering brands with technology, creativity, and strategic expertise.
              </p>

              <div className="flex items-center gap-3 text-xs text-[#8A96F0]">
                <a href="https://www.facebook.com/share/19LAvovvGF/?mibextid=wwXIfr" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">FB</a>
                <span>•</span>
                <a href="https://www.instagram.com/techrution_institute_01?igsh=MWwwazk0dmxyeWc1Mg%3D%3D&igsi=MWwwazk0dmxyeWc1Mg%3D%3D&utm_source=qr" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">IG</a>
                <span>•</span>
                <a href="https://www.youtube.com/@TechrutionInstituteofTechnolog" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">YT</a>
                <span>•</span>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">IN</a>
                <span>•</span>
                <a href="https://wa.me/923136024723" target="_blank" rel="noreferrer" className="hover:text-[#57F2C2] transition-colors">WA</a>
              </div>
            </div>

            {/* Column 2: Our Services */}
            <div>
              <div className="text-xs font-mono font-bold text-[#57F2C2] uppercase tracking-wider mb-4">
                OUR SERVICES
              </div>
              <ul className="space-y-2 text-xs text-[#D5D9E5]">
                {['Web Development', 'Shopify Solutions', 'WordPress & CMS', 'SEO & Optimization', 'Digital Marketing', 'AI Automation', 'Graphic Design', 'Video Editing'].map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => navigateToPage('services')}
                      className="hover:text-white transition-colors text-left cursor-pointer"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Quick Links */}
            <div>
              <div className="text-xs font-mono font-bold text-[#57F2C2] uppercase tracking-wider mb-4">
                QUICK LINKS
              </div>
              <ul className="space-y-2 text-xs text-[#D5D9E5]">
                {[
                  { id: 'about', label: 'About Us' },
                  { id: 'portfolio', label: 'Portfolio' },
                  { id: 'tools', label: 'Software & Tools' },
                  { id: 'ai-automation', label: 'AI Agents' },
                  { id: 'blogs', label: 'Latest Blogs' },
                  { id: 'contact', label: 'Contact Us' },
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => navigateToPage(link.id as PageTab)}
                      className="hover:text-white transition-colors text-left cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Contact Info */}
            <div>
              <div className="text-xs font-mono font-bold text-[#57F2C2] uppercase tracking-wider mb-4">
                CONTACT INFO
              </div>
              <ul className="space-y-3 text-xs text-[#D5D9E5]">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#8A96F0] flex-shrink-0 mt-0.5" />
                  <span>SABZAZAR METRO STATION NEAR AL-JANNAT PHARMACY BUILDING # 2 MULTAN</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#8A96F0] flex-shrink-0" />
                  <a href="tel:+923136024723" className="hover:text-white">+92 313 6024723</a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#8A96F0] flex-shrink-0" />
                  <a href="mailto:jonibaba868@gmail.com" className="hover:text-white">jonibaba868@gmail.com</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#D5D9E5]/60 font-mono">
            <div>
              © 2026 TECHRUTION INSTITUTE — All rights reserved.
            </div>
            {onBackToAcademy && (
              <button
                onClick={onBackToAcademy}
                className="mt-2 sm:mt-0 text-[#8A96F0] hover:text-white underline cursor-pointer"
              >
                Switch to Techrution Academy Catalog
              </button>
            )}
          </div>
        </div>
      </footer>

      {/* 15. Free Consultation Modal */}
      {consultationModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-white border border-[#D5D9E5] rounded-3xl max-w-3xl w-full shadow-2xl overflow-hidden relative grid grid-cols-1 lg:grid-cols-12 max-h-[90vh]">
            <button
              onClick={() => setConsultationModalOpen(false)}
              className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-[#10172D] flex items-center justify-center shadow-md cursor-pointer border border-[#D5D9E5]"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="lg:col-span-5 bg-[#10172D] text-white p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-extrabold font-['Sora'] leading-tight">
                  Book Your Free <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4059B5] to-[#7356E8]">
                    Consultation
                  </span> <br />
                  with Techrution Experts
                </h3>

                <p className="text-xs text-[#D5D9E5] mt-3 leading-relaxed">
                  We help businesses grow with modern digital solutions: strategy, automation &amp; online presence that actually performs.
                </p>

                <div className="mt-6 space-y-3 text-xs text-[#D5D9E5]">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#57F2C2] flex-shrink-0 mt-0.5" />
                    <span>Business Growth Strategy Planning</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#57F2C2] flex-shrink-0 mt-0.5" />
                    <span>Branding, Website &amp; Automation Solutions</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#57F2C2] flex-shrink-0 mt-0.5" />
                    <span>Clear Roadmap &amp; Cost Estimation</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 text-[11px] font-mono text-[#57F2C2]">
                ⚡ 100% Free • No Obligation
              </div>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 overflow-y-auto max-h-[90vh]">
              <form onSubmit={handleConsultationSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-mono font-bold text-[#10172D] mb-1 uppercase">
                      First Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Talha"
                      value={consultationData.firstName}
                      onChange={(e) =>
                        setConsultationData({ ...consultationData, firstName: e.target.value })
                      }
                      className="w-full bg-[#F8F9FD] border border-[#D5D9E5] rounded-xl px-3.5 py-2.5 text-xs text-[#10172D] focus:outline-none focus:border-[#4059B5]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono font-bold text-[#10172D] mb-1 uppercase">
                      Last Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Hameed"
                      value={consultationData.lastName}
                      onChange={(e) =>
                        setConsultationData({ ...consultationData, lastName: e.target.value })
                      }
                      className="w-full bg-[#F8F9FD] border border-[#D5D9E5] rounded-xl px-3.5 py-2.5 text-xs text-[#10172D] focus:outline-none focus:border-[#4059B5]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono font-bold text-[#10172D] mb-1 uppercase">
                    Phone / WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+92 313 6024723"
                    value={consultationData.phone}
                    onChange={(e) =>
                      setConsultationData({ ...consultationData, phone: e.target.value })
                    }
                    className="w-full bg-[#F8F9FD] border border-[#D5D9E5] rounded-xl px-3.5 py-2.5 text-xs text-[#10172D] focus:outline-none focus:border-[#4059B5]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono font-bold text-[#10172D] mb-1 uppercase">
                    Select Required Service
                  </label>
                  <select
                    value={consultationData.service}
                    onChange={(e) =>
                      setConsultationData({ ...consultationData, service: e.target.value })
                    }
                    className="w-full bg-[#F8F9FD] border border-[#D5D9E5] rounded-xl px-3.5 py-2.5 text-xs text-[#10172D] focus:outline-none focus:border-[#4059B5]"
                  >
                    <option value="AI Automation and Tools">AI Automation and Tools</option>
                    <option value="Software & Tools Development">Software &amp; Tools Development</option>
                    <option value="Performance Digital Marketing">Performance Digital Marketing</option>
                    <option value="WordPress CMS Development">WordPress CMS Development</option>
                    <option value="Shopify CMS Development">Shopify CMS Development</option>
                    <option value="Luxury E-commerce Website">Luxury E-commerce Website</option>
                    <option value="SEO & Backlink Building">SEO &amp; Backlink Building</option>
                    <option value="Graphic Designing & Branding">Graphic Designing &amp; Branding</option>
                    <option value="Video Editing & Media">Video Editing &amp; Media</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-mono font-bold text-[#10172D] mb-1 uppercase">
                    Project Goals / Message
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your brand vision..."
                    value={consultationData.message}
                    onChange={(e) =>
                      setConsultationData({ ...consultationData, message: e.target.value })
                    }
                    className="w-full bg-[#F8F9FD] border border-[#D5D9E5] rounded-xl px-3.5 py-2.5 text-xs text-[#10172D] focus:outline-none focus:border-[#4059B5]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#4059B5] via-[#6256E8] to-[#7356E8] hover:opacity-95 transition-all shadow-md shadow-[#6256E8]/30 flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.01]"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Confirm Free Consultation Call</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* 16. Service Detail Modal */}
      {selectedServiceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-white border border-[#D5D9E5] rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setSelectedServiceModal(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#F0F2FA] text-gray-500 hover:text-gray-800 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="text-[10px] font-mono font-bold text-[#6256E8] bg-[#6256E8]/10 px-2.5 py-1 rounded-full uppercase">
              {selectedServiceModal.tag}
            </span>

            <h3 className="text-2xl font-extrabold text-[#10172D] font-['Sora'] mt-3 mb-2">
              {selectedServiceModal.title}
            </h3>

            <p className="text-xs sm:text-sm text-[#10172D]/80 leading-relaxed mb-6">
              {selectedServiceModal.shortDesc}
            </p>

            <div className="space-y-2.5 mb-8 p-4 bg-[#F8F9FD] rounded-2xl border border-[#D5D9E5]">
              <div className="text-xs font-mono font-bold text-[#10172D] uppercase">
                What's Included:
              </div>
              {selectedServiceModal.features.map((feat: string, idx: number) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-[#10172D]">
                  <CheckCircle2 className="w-4 h-4 text-[#6256E8] flex-shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  const s = selectedServiceModal.title;
                  setSelectedServiceModal(null);
                  setConsultationData((prev) => ({ ...prev, service: s }));
                  setConsultationModalOpen(true);
                }}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#4059B5] to-[#6256E8] text-white text-xs sm:text-sm font-bold shadow-md hover:opacity-95 transition-all text-center cursor-pointer"
              >
                Request Proposal
              </button>

              <a
                href={`https://wa.me/923136024723?text=Hi%20Techrution%20Institute%2C%20I%20am%20interested%20in%20${encodeURIComponent(
                  selectedServiceModal.title
                )}`}
                target="_blank"
                rel="noreferrer"
                className="py-3 px-4 rounded-xl bg-[#25D366] text-white text-xs sm:text-sm font-bold shadow-md hover:bg-[#1EBE5D] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
