import React, { useState, useMemo } from 'react';
import {
  Code,
  Layers,
  Cpu,
  Search,
  TrendingUp,
  Zap,
  ShoppingCart,
  Globe,
  ExternalLink,
  Eye,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Filter,
  Monitor,
  Tablet,
  Smartphone,
  X,
  MessageCircle
} from 'lucide-react';
import { EditableImage } from './EditableMedia';

export interface PortfolioProject {
  id: string;
  title: string;
  category: 'web-development' | 'solutions' | 'seo-blogging' | 'digital-marketing' | 'tools' | 'shopify' | 'wordpress';
  categoryLabel: string;
  description: string;
  image: string;
  liveUrl?: string;
  features?: string[];
  techStack?: string[];
}

export const PORTFOLIO_CATEGORIES = [
  { id: 'all', name: 'All', icon: Layers },
  { id: 'web-development', name: 'Web Development', icon: Code },
  { id: 'solutions', name: 'Solutions', icon: Cpu },
  { id: 'seo-blogging', name: 'SEO & Blogging', icon: Search },
  { id: 'digital-marketing', name: 'Digital Marketing', icon: TrendingUp },
  { id: 'tools', name: 'Tools', icon: Zap },
  { id: 'shopify', name: 'Shopify', icon: ShoppingCart },
  { id: 'wordpress', name: 'WordPress', icon: Globe },
];

export const ALL_PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'kobu-wp',
    title: 'Kobu WordPress Website',
    category: 'wordpress',
    categoryLabel: 'WORDPRESS',
    description: 'High-Performance WordPress website with custom features and seamless UX. Also the complete solution including the Admin Panel.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://kobu-wp-demo.example.com',
    features: ['Custom WP Block Engine', 'Responsive Theme', 'Admin Control Panel', 'High-Speed Caching'],
    techStack: ['WordPress', 'PHP 8.2', 'Tailwind', 'MySQL']
  },
  {
    id: 'fb-downloader',
    title: 'Facebook Video Downloader Tool',
    category: 'tools',
    categoryLabel: 'TOOLS',
    description: 'High-Performance Facebook Video downloader tool with custom features and seamless UX. It will allow us to download videos from facebook.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://fb-downloader-tool.example.com',
    features: ['HD & 4K Reel Extractor', 'Instant Audio MP3 Conversion', 'No Watermark API', 'Fast Cloud CDN'],
    techStack: ['React', 'Node.js', 'FFmpeg', 'Express']
  },
  {
    id: 'eroski-ecommerce',
    title: 'Eroski Complete Ecommerce Website',
    category: 'web-development',
    categoryLabel: 'WEB DEVELOPMENT',
    description: 'High-Performance Ecommerce website with custom features and seamless UX. Also the complete solution including the Admin Panel.',
    image: 'https://images.unsplash.com/photo-1556742049-0a67e557b683?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://eroski-store-demo.example.com',
    features: ['Multi-currency Gateway', 'Real-time Stock Sync', 'Flash Sale Countdown', 'Custom Checkout'],
    techStack: ['Next.js', 'Tailwind CSS', 'PostgreSQL', 'Stripe']
  },
  {
    id: 'herbix-ecommerce',
    title: 'HerbiX Complete Ecommerce Website',
    category: 'web-development',
    categoryLabel: 'WEB DEVELOPMENT',
    description: 'High-Performance Ecommerce website with custom features and seamless UX. Also the complete solution including the Admin Panel.',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://herbix-herbal-store.example.com',
    features: ['Herbal Catalog', 'Instant WhatsApp Order', 'Customer Reviews', 'Coupons Engine'],
    techStack: ['React', 'Node.js', 'MongoDB', 'Redux Toolkit']
  },
  {
    id: 'full-teacher-mgmt',
    title: 'Full Teacher Management System',
    category: 'solutions',
    categoryLabel: 'SOLUTIONS',
    description: 'Control Your Faculty here with fully functionality, dynamic schedule coordination, and real-time class tracking.',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://faculty-portal-demo.example.com',
    features: ['Faculty Timetable Planner', 'Payroll & Allowances', 'Performance Metric Scorecard', 'Leave Requests'],
    techStack: ['Laravel', 'Vue.js', 'PostgreSQL', 'Tailwind']
  },
  {
    id: 'bunyaad-school-mgmt',
    title: 'Bunyaad School Management System — Complete School Management',
    category: 'solutions',
    categoryLabel: 'SOLUTIONS',
    description: 'Bunyaad School Management System is a comprehensive digital platform designed to simplify and streamline school administration, teacher portals, and student records.',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://bunyaad-school-cloud.example.com',
    features: ['Online Admission Portal', 'Gradebook & SMS Alerts', 'Fee Vouchers with QR Code', 'Exam Scheduler'],
    techStack: ['Next.js', 'NestJS', 'PostgreSQL', 'Redis']
  },
  {
    id: 'gsc-dashboard',
    title: 'Google Search Console Performance Dashboard — 24-Hour Overview',
    category: 'seo-blogging',
    categoryLabel: 'SEO & BLOGGING',
    description: 'Real-time indexing telemetry, ranking trends, and automated organic search monitoring with instant alerts.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://gsc-telemetry-engine.example.com',
    features: ['Live Rank Tracker', 'Keyword Cannibalization Audit', 'Backlink Toxicity Monitor', 'Instant CTR Alerts'],
    techStack: ['Python API', 'React Dashboard', 'Google Search API', 'Chart.js']
  },
  {
    id: 'shopify-perf-report',
    title: 'Shopify Performance Report: PKR 668K Revenue In 90 Days',
    category: 'digital-marketing',
    categoryLabel: 'DIGITAL MARKETING',
    description: 'Detailed review of store performance and sales trends across Meta, TikTok ads, and Google Search funnels.',
    image: 'https://images.unsplash.com/photo-1533750516457-a7f992034fec?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://growth-case-study.example.com',
    features: ['4.2x ROAS Optimization', 'High-Converting UGC Creative', 'Abandoned Cart Automation', 'Omnichannel Retargeting'],
    techStack: ['Shopify Plus', 'Meta Ads API', 'TikTok Pixel', 'Klaviyo']
  },
  {
    id: 'yt-downloader',
    title: 'YouTube Video Downloader Tool',
    category: 'tools',
    categoryLabel: 'TOOLS',
    description: 'High-Performance Youtube Video downloader Tool with custom features and seamless UX. It will allow us to download videos in 4K, 1080p, and MP3 formats.',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://yt-media-downloader.example.com',
    features: ['Batch Video Queue', 'Subtitle Extractor', 'Zero Quality Loss Audio', 'Fast Cloud Proxy'],
    techStack: ['React', 'FastAPI', 'Node Streams', 'Tailwind']
  },
  {
    id: 'rahat-organics',
    title: 'Rahat Organics Complete Ecommerce Website',
    category: 'shopify',
    categoryLabel: 'SHOPIFY',
    description: 'High-Performance organic wellness ecommerce website with custom features, high conversion landing pages, and seamless checkout.',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://rahat-organics-store.example.com',
    features: ['Liquid Custom Theme', 'Bundle Builder App', '1-Page Express Checkout', 'Customer Loyalty Points'],
    techStack: ['Shopify Liquid', 'Alpine.js', 'Tailwind CSS', 'Judge.me']
  },
  {
    id: 'eleve-hotel',
    title: 'Eleve Hotel WordPress Website',
    category: 'wordpress',
    categoryLabel: 'WORDPRESS',
    description: 'Luxury boutique hotel reservation portal with real-time room availability, calendar booking engine, and virtual room tour features.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://eleve-luxury-resort.example.com',
    features: ['Live Room Calendar', 'Multi-Language Support', 'Direct Payment Engine', 'Concierge Service Chat'],
    techStack: ['WordPress', 'Elementor Pro', 'WooCommerce Bookings', 'WPML']
  },
  {
    id: 'al-sana-meat',
    title: 'AL-SANA Meat Portfolio Website',
    category: 'web-development',
    categoryLabel: 'WEB DEVELOPMENT',
    description: 'High-Performance fresh meat supply chain & delivery platform with temperature-tracked logistics and customer ordering app.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://alsana-meat-distribution.example.com',
    features: ['Weight-based Dynamic Pricing', 'Cold-chain Temperature GPS', 'Scheduled Weekly Delivery', 'B2B Wholesale Portal'],
    techStack: ['React', 'Express', 'PostgreSQL', 'Socket.io']
  },
  {
    id: 'keyboard-tester',
    title: 'Keyboard and Mouse Tester Tool',
    category: 'tools',
    categoryLabel: 'TOOLS',
    description: 'High-Performance Hardware Testing Tool with custom features and seamless UX. It will allow us to test keyboard and mouse functionality.',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://keyboard-mouse-test.example.com',
    features: ['N-Key Rollover Test', 'Polling Rate Benchmark', 'Mouse DPI & Click Speed', 'Custom Keymap Export'],
    techStack: ['Vanilla JS', 'Canvas API', 'Web Audio API', 'CSS Grid']
  },
  {
    id: 'aziz-farms',
    title: 'AzizFarms Mango Complete Ecommerce Website',
    category: 'shopify',
    categoryLabel: 'SHOPIFY',
    description: 'Export-grade farm fresh Pakistani mangoes online store with seasonal pre-orders, gift packing options, and international shipping.',
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://azizfarms-mangoes.example.com',
    features: ['International Express Air Freight', 'Custom Gift Note Box', 'WhatsApp Live Tracking', 'Pre-order Booking Engine'],
    techStack: ['Shopify', 'Liquid', 'DHL API', 'Klaviyo']
  },
  {
    id: 'tesol-smart-edu',
    title: 'Tesol Smart Education Management System',
    category: 'web-development',
    categoryLabel: 'WEB DEVELOPMENT',
    description: 'Manage your education system smartly with attendance tracking, grade books, automated fee slips, and parent communication.',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://tesol-edu-cloud.example.com',
    features: ['Multi-Branch Coordination', 'Teacher Lesson Plans', 'Parent Mobile App', 'Automated Report Cards'],
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Tailwind']
  },
  {
    id: 'rani-foods',
    title: 'Rani Foods PK – Premium Pakistani Food & Gourmet Desserts',
    category: 'web-development',
    categoryLabel: 'WEB DEVELOPMENT',
    description: 'Rani Foods PK is a modern food brand website showcasing a delicious range of premium frozen foods, ready-to-eat delicacies, and sweets.',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://ranifoods-pk.example.com',
    features: ['Interactive Flavor Menu', 'Store Locator with Maps', 'Nutritional Calculator', 'Bulk Catering Bookings'],
    techStack: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Sanity CMS']
  },
  {
    id: 'lebanon-delivery',
    title: 'Lebanon Delivery System – Smart Delivery & Logistics Management',
    category: 'web-development',
    categoryLabel: 'WEB DEVELOPMENT',
    description: 'Lebanon Delivery System is a modern delivery and logistics management platform designed to streamline order processing and live GPS tracking.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://lebanon-logistics-cloud.example.com',
    features: ['Rider Dispatch Engine', 'Live Map GPS Fleet Tracking', 'SMS Delivery Status', 'Automated Waybill Print'],
    techStack: ['React', 'Mapbox GL', 'Node.js', 'MongoDB']
  },
  {
    id: 'razaarts-ecommerce',
    title: 'Razaarts Complete Ecommerce Website',
    category: 'web-development',
    categoryLabel: 'WEB DEVELOPMENT',
    description: 'High-Performance Islamic calligraphy, luxury wall art, and custom home decor ecommerce storefront with 3D room preview.',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://razaarts-gallery.example.com',
    features: ['Augmented Reality Wall Visualizer', 'Custom Frame Chooser', 'Worldwide DHL Courier', 'COD & Card Payments'],
    techStack: ['Three.js', 'React', 'Tailwind', 'Stripe']
  },
  {
    id: 'resume-builder-tool',
    title: 'Online Free Resume Builder Tool',
    category: 'tools',
    categoryLabel: 'TOOLS',
    description: 'High-Performance Resume Builder Tool with custom features and seamless UX. It will allow us to build resume for free with ATS scoring.',
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://free-resume-builder-tool.example.com',
    features: ['12+ Executive ATS Formats', 'Instant PDF Engine', 'AI Keyword Suggester', 'No Sign-up Friction'],
    techStack: ['React', 'jsPDF', 'HTML2Canvas', 'Tailwind']
  },
  {
    id: 'tesol-fees-mgmt',
    title: 'Tesol Fees Management System',
    category: 'web-development',
    categoryLabel: 'WEB DEVELOPMENT',
    description: 'Manage your finance in one touch with invoice generation, bank reconciliation, and automated WhatsApp payment reminders.',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://tesol-finance-hub.example.com',
    features: ['1-Click WhatsApp Fee Slip', 'Bank Challan Generator', 'Defaulter Alert Notifications', 'Annual Financial Audit'],
    techStack: ['React', 'Express', 'PostgreSQL', 'Tailwind']
  },
  {
    id: 'profit-calculator',
    title: 'Market Profit Calculator Tool',
    category: 'tools',
    categoryLabel: 'TOOLS',
    description: 'High-Performance Ecommerce Tool with custom features and seamless UX. It will allow us to calculate the profit margin on Shopify products.',
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://ecommerce-profit-margin.example.com',
    features: ['Ad Spend vs ROAS Matrix', 'Shipping & Gateway Deduction', 'Break-even Point Visualizer', 'Exportable CSV Reports'],
    techStack: ['React', 'Tailwind', 'Chart.js', 'LocalState']
  },
  {
    id: 'sajex-freight',
    title: 'SAJEX Freight – Global Freight Forwarding & Logistics Solutions',
    category: 'web-development',
    categoryLabel: 'WEB DEVELOPMENT',
    description: 'SAJEX Freight is a professional global logistics and freight forwarding platform offering air, sea, and land freight quotations and tracking.',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://sajex-freight-intl.example.com',
    features: ['Container Sea Freight Calculator', 'Customs Clearance Form', 'Real-time Cargo Tracking', 'Multi-currency Quotes'],
    techStack: ['Next.js', 'Tailwind CSS', 'Node.js', 'PostgreSQL']
  },
  {
    id: 'multaniti-wp',
    title: 'Multaniti Complete Website',
    category: 'wordpress',
    categoryLabel: 'WORDPRESS',
    description: 'High-Performance website with custom features and seamless UX. Also the complete solution including the Admin Panel.',
    image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://multaniti-heritage.example.com',
    features: ['Handicraft Showcase', 'Artisan Story Pages', 'Wholesale Inquiry Desk', 'Fast Load Optimization'],
    techStack: ['WordPress', 'WooCommerce', 'PHP 8.2', 'Tailwind']
  },
  {
    id: 'global-mobility',
    title: 'My Global Mobility – Global Relocation & Mobility Solutions',
    category: 'web-development',
    categoryLabel: 'WEB DEVELOPMENT',
    description: 'My Global Mobility is a professional platform focused on helping individuals, businesses, and organizations navigate international mobility and relocation.',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://myglobalmobility-hub.example.com',
    features: ['Visa Eligibility Assessment', 'Document Vault Encryption', 'Live Consultant Booking', 'Corporate Expat Relocation'],
    techStack: ['React', 'Tailwind', 'Express', 'MongoDB']
  },
  {
    id: 'customer-support-sol',
    title: 'Customer Technical Support – Professional IT Support Solutions',
    category: 'solutions',
    categoryLabel: 'SOLUTIONS',
    description: 'A professional customer technical support platform designed to help users resolve technical issues, access support services, and track SLA timelines.',
    image: 'https://images.unsplash.com/photo-1534536281715-e28d76689b4d?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://tech-support-portal.example.com',
    features: ['Omnichannel Ticketing Queue', 'Live Agent Desk', 'Knowledge Base Search', 'SLA Escalation Trigger'],
    techStack: ['Next.js', 'Socket.io', 'PostgreSQL', 'Tailwind']
  },
  {
    id: 'sufaaz-developers',
    title: 'Sufaaz Developers WordPress Website',
    category: 'wordpress',
    categoryLabel: 'WORDPRESS',
    description: 'High-Performance WordPress website with custom features and seamless UX. Also the complete solution including the Admin Panel.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://sufaaz-developers.example.com',
    features: ['Project Blueprint Gallery', 'Floor Plan 3D Viewer', 'Investor ROI Calculator', 'Instant Schedule Tour'],
    techStack: ['WordPress', 'Elementor Pro', 'PHP', 'Tailwind']
  },
  {
    id: 'library-mgmt',
    title: 'Library Management System',
    category: 'solutions',
    categoryLabel: 'SOLUTIONS',
    description: 'Manage Your Books from here within the single platform with barcode cataloging, student memberships, and loan history.',
    image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://digital-library-system.example.com',
    features: ['ISBN / Barcode Scanner', 'E-Book PDF Reader', 'Overdue Fine Automation', 'Student Card Generator'],
    techStack: ['React', 'Node.js', 'SQLite', 'Tailwind']
  },
  {
    id: 'khan-fruits',
    title: 'KhanFruits WordPress Website',
    category: 'wordpress',
    categoryLabel: 'WORDPRESS',
    description: 'High-Performance WordPress website with custom features and seamless UX. Also the complete solution including the Admin Panel.',
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://khanfruits-orchard.example.com',
    features: ['Seasonal Fruit Pre-Order', 'Export Container Quotes', 'Quality Inspection Badges', 'Direct Farm Video Tour'],
    techStack: ['WordPress', 'WooCommerce', 'MySQL', 'Tailwind']
  },
  {
    id: 'preshay-fragrance',
    title: 'Preshay Fragrance Complete Ecommerce Website',
    category: 'shopify',
    categoryLabel: 'SHOPIFY',
    description: 'High-Performance ecommerce website with custom features and seamless UX. Also the complete solution including the Admin Panel.',
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://preshay-perfumes.example.com',
    features: ['Perfume Fragrance Pyramid', 'Discovery Sample Kit', 'Customer Reviews Carousel', 'Gift Wrapping Option'],
    techStack: ['Shopify Plus', 'Liquid', 'Tailwind', 'Klaviyo']
  },
  {
    id: 'omway-wp',
    title: 'Omway WordPress Website',
    category: 'wordpress',
    categoryLabel: 'WORDPRESS',
    description: 'High-Performance WordPress website with custom features and seamless UX. Also the complete solution including the Admin Panel.',
    image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://omway-corporate.example.com',
    features: ['Corporate Services Catalog', 'Fast Quote Generator', 'Interactive Locations Map', 'Career & Job Portal'],
    techStack: ['WordPress', 'Elementor', 'PHP', 'Tailwind']
  },
  {
    id: 'unit-converter-tool',
    title: 'Unit Converter to All Formats',
    category: 'tools',
    categoryLabel: 'TOOLS',
    description: 'High-Performance Unit Converter tool with custom features and seamless UX. It will allow us to convert units to all formats.',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://all-in-one-converter.example.com',
    features: ['60+ Scientific Conversion Units', 'Real-time Live Forex Currency', 'Offline IndexedDB Support', 'Dark & Light Theme'],
    techStack: ['React', 'TypeScript', 'Tailwind', 'LocalState']
  },
  {
    id: 'snapchat-downloader',
    title: 'Snapchat Video Downloader Tool',
    category: 'tools',
    categoryLabel: 'TOOLS',
    description: 'High-Performance Snapchat Video downloader tool with custom features and seamless UX. It will allow us to download videos from snapchat.',
    image: 'https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://snap-spotlight-downloader.example.com',
    features: ['Spotlight Video Extractor', 'Direct MP4 High Speed Download', 'Zero Ads Clean Interface', 'Mobile PWA Support'],
    techStack: ['React', 'Node.js', 'Puppeteer API', 'Tailwind']
  },
  {
    id: 'gulzaad-ecommerce',
    title: 'Gulzaad Ecommerce Website',
    category: 'shopify',
    categoryLabel: 'SHOPIFY',
    description: 'High-Performance ecommerce website with custom features and seamless UX. Also the complete solution including the Admin Panel.',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://gulzaad-fashion-store.example.com',
    features: ['Size Chart Modal with Visuals', 'Pret & Unstitched Filters', 'COD Auto-Confirmation SMS', 'Mega Navigation Menu'],
    techStack: ['Shopify', 'Liquid', 'Tailwind CSS', 'Yotpo']
  },
  {
    id: 'shazia-nauman',
    title: 'Shazia Nauman Complete Ecommerce Website',
    category: 'shopify',
    categoryLabel: 'SHOPIFY',
    description: 'High-Performance ecommerce website with custom features and seamless UX. Also the complete solution including the Admin Panel.',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://shazianauman-couture.example.com',
    features: ['Bespoke Bridal Appointment Form', 'High-Res Fabric Zoom', 'Worldwide Currency Switcher', 'VIP Client Portal'],
    techStack: ['Shopify Plus', 'Liquid', 'Tailwind CSS', 'Klaviyo']
  },
  {
    id: 'expidra-business',
    title: 'Expidra - Modern Digital Business Website',
    category: 'web-development',
    categoryLabel: 'WEB DEVELOPMENT',
    description: 'A modern, responsive business website designed with a clean and professional interface.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://expidra-systems.example.com',
    features: ['SaaS Product Showcase', 'Interactive Pricing Calculator', 'Book a Demo Calendar', 'Customer Case Studies'],
    techStack: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Sanity']
  },
  {
    id: 'orienhub-ecommerce',
    title: 'OrienHub Complete Ecommerce Website',
    category: 'web-development',
    categoryLabel: 'WEB DEVELOPMENT',
    description: 'High-Performance Ecommerce website with custom features and seamless UX. Also the complete solution including the Admin Panel.',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://orienhub-travel-bags.example.com',
    features: ['360 Product Spin View', 'Anti-theft Feature Hotspots', 'Customer Video Unboxing', 'Express Shipping Tracker'],
    techStack: ['React', 'Express', 'Tailwind', 'Stripe']
  },
  {
    id: 'school-mgmt-system',
    title: 'School Management System',
    category: 'solutions',
    categoryLabel: 'SOLUTIONS',
    description: 'Manage Your Complete Education System in one platform with online exams, digital report cards, and automated timetable generation.',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://school-cloud-suite.example.com',
    features: ['Complete Student Information System', 'Library & Inventory Tracker', 'Online Exam Portal', 'Automated Fee Vouchers'],
    techStack: ['Laravel', 'Vue.js', 'MySQL', 'Bootstrap/Tailwind']
  },
  {
    id: 'fresh-mango-farms',
    title: 'Fresh Mango Fruit Farms E-Commerce',
    category: 'shopify',
    categoryLabel: 'SHOPIFY',
    description: 'Mango Nutrition Explained: Fresh Farm To Door Organic Delivery Portal featuring Chaunsa, Sindhri, Anwar Ratol, and Dussehri.',
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://fresh-mango-farms.example.com',
    features: ['Seasonal Harvest Reservation', 'Wooden Crate Gift Boxes', 'Same-Day Air Express Delivery', 'Bulk Corporate Gifting'],
    techStack: ['Shopify', 'Liquid', 'Tailwind', 'WhatsApp API']
  },
  {
    id: 'fees-mgmt-system',
    title: 'Fees Management System Solution',
    category: 'solutions',
    categoryLabel: 'SOLUTIONS',
    description: 'Manage your Finance here within the single platform with installment plans, scholarship discounts, and audit logs.',
    image: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://institute-fees-portal.example.com',
    features: ['Automated Fine Deduction', 'Bank Statement Reconciler', 'Scholarship Quota Manager', 'Customizable PDF Receipt'],
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Tailwind']
  },
  {
    id: 'al-sana-water',
    title: 'AI SANA Water Refreshment Portal',
    category: 'web-development',
    categoryLabel: 'WEB DEVELOPMENT',
    description: 'Refresh Your World with AL-SANA Mineral Water: Bulk office dispenser delivery subscription & purity lab test reports.',
    image: 'https://images.unsplash.com/photo-1548839140-29a749e1bc4e?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://alsana-water-bottles.example.com',
    features: ['Weekly 19L Bottle Refill Schedule', 'Corporate Account Billing', 'Water Quality Mineral Reports', 'Instant WhatsApp Refill'],
    techStack: ['Next.js', 'Tailwind', 'PostgreSQL', 'Framer Motion']
  }
];

interface PortfolioShowcaseProps {
  onOpenConsultation?: () => void;
}

export const PortfolioShowcase: React.FC<PortfolioShowcaseProps> = ({ onOpenConsultation }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [selectedLiveProject, setSelectedLiveProject] = useState<PortfolioProject | null>(null);
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  const itemsPerPage = 6;

  // Filter projects by category and search
  const filteredProjects = useMemo(() => {
    return ALL_PORTFOLIO_PROJECTS.filter((proj) => {
      const matchesCategory = selectedCategory === 'all' || proj.category === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === '' ||
        proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        proj.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        proj.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Reset pagination on filter change
  const handleCategoryChange = (catId: string) => {
    setSelectedCategory(catId);
    setCurrentPage(1);
  };

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setCurrentPage(1);
  };

  // Compute category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: ALL_PORTFOLIO_PROJECTS.length };
    ALL_PORTFOLIO_PROJECTS.forEach((proj) => {
      counts[proj.category] = (counts[proj.category] || 0) + 1;
    });
    return counts;
  }, []);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / itemsPerPage));
  const paginatedProjects = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProjects.slice(start, start + itemsPerPage);
  }, [filteredProjects, currentPage, itemsPerPage]);

  const currentCategoryName =
    PORTFOLIO_CATEGORIES.find((c) => c.id === selectedCategory)?.name || 'All';

  return (
    <div id="portfolio-section" className="bg-[#F8F8F8] min-h-screen">
      {/* 1. Deep Black Hero Header */}
      <section className="bg-[#101018] text-white pt-20 pb-16 relative overflow-hidden border-b border-[#282830]">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#0088F8]/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#0070F8]/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0088F8]/15 border border-[#0088F8]/30 text-[#0098F8] text-xs font-mono font-bold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#0088F8]" />
            <span>PROVEN DIGITAL EXCELLENCE</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white font-['Sora'] tracking-tight">
            Our{' '}
            <span className="text-[#0088F8] drop-shadow-[0_0_35px_rgba(0,136,248,0.4)]">
              Portfolio
            </span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Explore our curated showcase of high-performance web applications, Shopify stores, WordPress portals, AI automation, and digital marketing engines.
          </p>

          {/* 3 Stats Badges */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            <div className="p-4 rounded-2xl bg-[#282830] border border-[#0088F8]/20 backdrop-blur-md flex items-center justify-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#0088F8]" />
              <span className="font-bold text-sm text-white">50+ Projects Delivered</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#282830] border border-[#0088F8]/20 backdrop-blur-md flex items-center justify-center gap-3">
              <Sparkles className="w-5 h-5 text-[#0098F8]" />
              <span className="font-bold text-sm text-white">7+ Core Specializations</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#282830] border border-[#0088F8]/20 backdrop-blur-md flex items-center justify-center gap-3">
              <TrendingUp className="w-5 h-5 text-[#0088F8]" />
              <span className="font-bold text-sm text-white">100% Client Satisfaction</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Portfolio Layout with Left Sidebar Categories & Right Projects Grid */}
      <section className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Categories Sidebar */}
          <aside className="lg:col-span-3 bg-white border border-[#E5E7EB] rounded-3xl p-5 shadow-xs sticky top-24">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E5E7EB]">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#101018] uppercase tracking-wider">
                <Filter className="w-4 h-4 text-[#0088F8]" />
                <span>CATEGORIES</span>
              </div>
              <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[#0088F8]/10 text-[#0088F8]">
                {categoryCounts.all} Total
              </span>
            </div>

            <div className="space-y-1.5">
              {PORTFOLIO_CATEGORIES.map((cat) => {
                const IconComponent = cat.icon;
                const isSelected = selectedCategory === cat.id;
                const count = categoryCounts[cat.id] || 0;

                return (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer text-left ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#0088F8] to-[#0068F0] text-white shadow-md shadow-[#0088F8]/20 scale-[1.01]'
                        : 'text-[#101018]/80 hover:bg-[#F8F8F8] hover:text-[#101018]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-7 h-7 rounded-xl flex items-center justify-center transition-colors ${
                          isSelected ? 'bg-white/20 text-white' : 'bg-[#E5E7EB]/50 text-[#0088F8]'
                        }`}
                      >
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <span className="truncate">{cat.name}</span>
                    </div>

                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                        isSelected ? 'bg-white/20 text-white' : 'bg-[#F8F8F8] text-[#0088F8]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Need Custom Project Box in Sidebar */}
            <div className="mt-8 p-4 rounded-2xl bg-[#101018] text-white border border-[#282830] text-center">
              <div className="text-xs font-mono font-bold text-[#0098F8] uppercase mb-1">
                Have a Custom Project?
              </div>
              <p className="text-[11px] text-slate-300 mb-3">
                Let&apos;s build an exceptional high-growth digital product tailored for you.
              </p>
              <a
                href="https://wa.me/923136024723?text=Hi%20Techrution%20Institute%2C%20I%20want%20to%20discuss%20a%20new%20custom%20project"
                target="_blank"
                rel="noreferrer"
                className="w-full py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#0088F8] to-[#0068F0] hover:opacity-95 transition-all flex items-center justify-center gap-1.5 shadow-sm"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Discuss on WhatsApp</span>
              </a>
            </div>
          </aside>

          {/* Right Projects Area */}
          <main className="lg:col-span-9 space-y-6">
            {/* Top Bar with Category Title & Search Bar */}
            <div className="bg-white border border-[#E5E7EB] rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#101018] font-['Sora']">
                  {currentCategoryName === 'All' ? 'All Projects' : `${currentCategoryName} Projects`}
                </h2>
                <p className="text-xs font-mono text-[#6B7280] mt-0.5">
                  Showing {filteredProjects.length} projects in this category
                </p>
              </div>

              {/* Search projects input */}
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Search projects..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#F8F8F8] border border-[#E5E7EB] text-xs font-medium text-[#101018] placeholder-[#6B7280] focus:outline-none focus:border-[#0088F8] focus:bg-white transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => handleSearchChange('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* 2-Column Projects Grid */}
            {filteredProjects.length === 0 ? (
              <div className="bg-white border border-[#E5E7EB] rounded-3xl p-12 text-center">
                <p className="text-base text-[#6B7280] mb-4">No projects found matching &ldquo;{searchQuery}&rdquo;</p>
                <button
                  onClick={() => {
                    handleCategoryChange('all');
                    handleSearchChange('');
                  }}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-[#0088F8] hover:bg-[#0070F8] transition-all cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                  {paginatedProjects.map((project) => (
                    <article
                      key={project.id}
                      className="bg-white border border-[#E5E7EB] rounded-3xl overflow-hidden hover:border-[#0088F8] hover:shadow-2xl hover:shadow-[#0088F8]/10 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group shadow-xs"
                    >
                      <div>
                        {/* Image container with 'View Live' overlay button */}
                        <div className="relative aspect-[16/10] overflow-hidden bg-[#101018]">
                          <EditableImage
                            id={`techrution_portfolio_${project.id}`}
                            defaultSrc={project.image}
                            alt={project.title}
                            containerClassName="w-full h-full"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />

                          {/* View Live Floating Overlay Button */}
                          <div className="absolute inset-0 bg-[#101018]/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 p-4">
                            <button
                              onClick={() => setSelectedLiveProject(project)}
                              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0088F8] to-[#0068F0] text-white text-xs sm:text-sm font-bold shadow-xl hover:scale-105 transition-all cursor-pointer flex items-center gap-2"
                            >
                              <Eye className="w-4 h-4" />
                              <span>View Live</span>
                            </button>
                          </div>

                          {/* Small Badge Top-Left */}
                          <div className="absolute top-3 left-3 bg-[#101018]/80 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] font-mono text-[#0098F8] uppercase font-bold border border-white/10">
                            {project.categoryLabel}
                          </div>
                        </div>

                        {/* Card Content */}
                        <div className="p-6">
                          <div className="text-[11px] font-mono font-bold text-[#0088F8] uppercase tracking-wider mb-1.5">
                            {project.categoryLabel}
                          </div>

                          <h3 className="font-bold text-base sm:text-lg text-[#101018] font-['Sora'] leading-snug group-hover:text-[#0088F8] transition-colors mb-2">
                            {project.title}
                          </h3>

                          <p className="text-xs text-[#6B7280] leading-relaxed line-clamp-3">
                            {project.description}
                          </p>
                        </div>
                      </div>

                      {/* Bottom Action Footer */}
                      <div className="p-6 pt-0 flex items-center justify-between border-t border-[#E5E7EB]/60 pt-4 mt-2">
                        <button
                          onClick={() => setSelectedLiveProject(project)}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0088F8] hover:text-[#0070F8] group-hover:translate-x-1 transition-all cursor-pointer"
                        >
                          <span>Explore Case Study</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>

                        <a
                          href={`https://wa.me/923136024723?text=Hi%20Techrution%20Institute%2C%20I%20am%20interested%20in%20a%20project%20like%20${encodeURIComponent(
                            project.title
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[11px] font-mono font-semibold text-[#6B7280] hover:text-[#0088F8] transition-colors flex items-center gap-1"
                        >
                          <span>Order Similar</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Pagination Controls Bar */}
                {totalPages > 1 && (
                  <div className="bg-white border border-[#E5E7EB] rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 shadow-xs">
                    <div className="text-xs font-mono text-[#6B7280]">
                      Showing{' '}
                      <span className="font-bold text-[#101018]">
                        {(currentPage - 1) * itemsPerPage + 1}
                      </span>{' '}
                      to{' '}
                      <span className="font-bold text-[#101018]">
                        {Math.min(currentPage * itemsPerPage, filteredProjects.length)}
                      </span>{' '}
                      of{' '}
                      <span className="font-bold text-[#0088F8]">
                        {filteredProjects.length}
                      </span>{' '}
                      projects
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          currentPage === 1
                            ? 'bg-[#F8F8F8] text-gray-400 cursor-not-allowed'
                            : 'bg-[#F8F8F8] text-[#101018] hover:bg-[#0088F8] hover:text-white border border-[#E5E7EB]'
                        }`}
                      >
                        Prev
                      </button>

                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`w-9 h-9 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                            currentPage === pageNum
                              ? 'bg-gradient-to-r from-[#0088F8] to-[#0068F0] text-white shadow-md shadow-[#0088F8]/30'
                              : 'bg-[#F8F8F8] text-[#101018] hover:bg-[#E5E7EB] border border-[#E5E7EB]'
                          }`}
                        >
                          {pageNum}
                        </button>
                      ))}

                      <button
                        onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          currentPage === totalPages
                            ? 'bg-[#F8F8F8] text-gray-400 cursor-not-allowed'
                            : 'bg-[#F8F8F8] text-[#101018] hover:bg-[#0088F8] hover:text-white border border-[#E5E7EB]'
                        }`}
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </section>

      {/* 2b. Portfolio Bottom / CTA Footer Section */}
      <section className="bg-[#101018] text-white py-16 sm:py-20 border-t border-[#282830] relative overflow-hidden">
        {/* Glow Accents */}
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#0088F8]/15 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-[#101018] border border-[#282830] rounded-3xl p-8 sm:p-12 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0088F8]/15 border border-[#0088F8]/30 text-[#0098F8] text-xs font-mono font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-[#0088F8]" />
                  <span>READY TO ELEVATE YOUR BRAND?</span>
                </div>

                <h3 className="text-2xl sm:text-4xl font-extrabold text-white font-['Sora'] tracking-tight">
                  Have a Project in Mind?{' '}
                  <span className="text-[#0088F8]">
                    Let&apos;s Build Something Incredible
                  </span>
                </h3>

                <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
                  From scalable custom web platforms and high-converting ecommerce storefronts to intelligent autonomous AI workflows — Techrution Institute of Technology turns your business goals into high-impact digital realities.
                </p>

                {/* 3 Core Trust Pillars */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#282830]">
                  <div className="flex items-center gap-2.5 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-[#0088F8] shrink-0" />
                    <span>24/7 Dedicated Client Support</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-[#0088F8] shrink-0" />
                    <span>100% Milestone-Based Delivery</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-[#0088F8] shrink-0" />
                    <span>Free 30-Day Post-Launch Warranty</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="lg:col-span-4 flex flex-col gap-3.5 sm:justify-center">
                <a
                  href="https://wa.me/923136024723?text=Hi%20Techrution%20Institute%2C%20I%20want%20to%20discuss%20a%20new%20project%20and%20get%20a%20quote"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#0088F8] to-[#0068F0] hover:opacity-95 text-white font-bold text-sm shadow-xl shadow-[#0088F8]/20 flex items-center justify-center gap-2.5 transition-all hover:scale-[1.02] cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Start Project on WhatsApp</span>
                </a>

                {onOpenConsultation && (
                  <button
                    onClick={onOpenConsultation}
                    className="w-full py-3.5 px-6 rounded-2xl bg-[#282830] hover:bg-[#0088F8] border border-[#0088F8]/30 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <span>Schedule Free Strategy Call</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}

                <div className="text-center text-[11px] font-mono text-slate-400 pt-1">
                  Direct Line / WhatsApp: +923136024723
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Live Preview Modal */}
      {selectedLiveProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#101018]/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl shadow-2xl border border-[#E5E7EB] w-full max-w-5xl max-h-[92vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="p-5 sm:p-6 bg-[#101018] text-white flex items-center justify-between border-b border-[#282830]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#0088F8] flex items-center justify-center text-white font-bold text-xs font-mono">
                  TI
                </div>
                <div>
                  <div className="text-[10px] font-mono text-[#0098F8] uppercase font-bold">
                    {selectedLiveProject.categoryLabel}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white font-['Sora'] leading-tight">
                    {selectedLiveProject.title}
                  </h3>
                </div>
              </div>

              {/* Device switcher and close button */}
              <div className="flex items-center gap-2 sm:gap-4">
                <div className="hidden sm:flex items-center bg-[#282830] rounded-xl p-1 border border-[#E5E7EB]/20">
                  <button
                    onClick={() => setPreviewDevice('desktop')}
                    className={`p-1.5 rounded-lg transition-all ${
                      previewDevice === 'desktop' ? 'bg-[#0088F8] text-white' : 'text-white/60 hover:text-white'
                    }`}
                    title="Desktop Preview"
                  >
                    <Monitor className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setPreviewDevice('tablet')}
                    className={`p-1.5 rounded-lg transition-all ${
                      previewDevice === 'tablet' ? 'bg-[#0088F8] text-white' : 'text-white/60 hover:text-white'
                    }`}
                    title="Tablet Preview"
                  >
                    <Tablet className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setPreviewDevice('mobile')}
                    className={`p-1.5 rounded-lg transition-all ${
                      previewDevice === 'mobile' ? 'bg-[#0088F8] text-white' : 'text-white/60 hover:text-white'
                    }`}
                    title="Mobile Preview"
                  >
                    <Smartphone className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={() => setSelectedLiveProject(null)}
                  className="w-9 h-9 rounded-xl bg-[#282830] hover:bg-[#0088F8] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body with Mock Browser Viewport & Details */}
            <div className="flex-1 overflow-y-auto p-6 bg-[#F8F8F8] space-y-6">
              {/* Responsive Container */}
              <div
                className={`mx-auto transition-all duration-300 bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden shadow-md ${
                  previewDevice === 'desktop'
                    ? 'w-full'
                    : previewDevice === 'tablet'
                    ? 'max-w-2xl'
                    : 'max-w-sm'
                }`}
              >
                {/* Browser Mock Tab Bar */}
                <div className="bg-[#E5E7EB] px-4 py-2.5 flex items-center justify-between border-b border-[#E5E7EB]">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                  </div>
                  <div className="text-[11px] font-mono text-[#101018]/60 bg-white px-4 py-1 rounded-md border border-[#E5E7EB] max-w-xs truncate">
                    https://{selectedLiveProject.id}.techrution.institute
                  </div>
                  <div className="w-10" />
                </div>

                {/* Screenshot & Interactive Preview Area */}
                <div className="p-4 sm:p-6 bg-slate-50">
                  <div className="rounded-xl overflow-hidden shadow-inner border border-slate-200 aspect-[16/10] relative">
                    <EditableImage
                      id={`techrution_portfolio_modal_${selectedLiveProject.id}`}
                      defaultSrc={selectedLiveProject.image}
                      alt={selectedLiveProject.title}
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Project Case Study Details */}
              <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 space-y-4">
                <div>
                  <h4 className="text-lg font-bold text-[#101018] font-['Sora']">
                    Project Overview &amp; Specifications
                  </h4>
                  <p className="text-sm text-[#6B7280] mt-1 leading-relaxed">
                    {selectedLiveProject.description}
                  </p>
                </div>

                {selectedLiveProject.features && (
                  <div>
                    <div className="text-xs font-mono font-bold text-[#0088F8] uppercase mb-2">
                      Key Highlights &amp; Architecture:
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selectedLiveProject.features.map((feat, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-[#101018]">
                          <CheckCircle2 className="w-4 h-4 text-[#0088F8] shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedLiveProject.techStack && (
                  <div className="pt-3 border-t border-[#E5E7EB] flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono font-bold text-[#6B7280] uppercase">
                      Tech Stack:
                    </span>
                    {selectedLiveProject.techStack.map((tech, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-md bg-[#F8F8F8] border border-[#E5E7EB] text-[#0088F8] font-mono text-[11px] font-bold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 sm:p-5 bg-white border-t border-[#E5E7EB] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-[#6B7280]">
                Want a custom platform like <strong className="text-[#101018]">{selectedLiveProject.title}</strong>?
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <a
                  href={`https://wa.me/923136024723?text=Hi%20Techrution%20Institute%2C%20I%20reviewed%20the%20portfolio%20project%20'${encodeURIComponent(
                    selectedLiveProject.title
                  )}'%20and%20want%20a%20similar%20custom%20solution`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 sm:flex-initial px-6 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#0088F8] to-[#0068F0] hover:opacity-95 shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Order on WhatsApp</span>
                </a>

                <button
                  onClick={() => setSelectedLiveProject(null)}
                  className="px-5 py-3 rounded-xl text-xs sm:text-sm font-bold text-[#101018] bg-[#F8F8F8] hover:bg-[#E5E7EB] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
