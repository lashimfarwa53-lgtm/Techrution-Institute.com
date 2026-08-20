import { Course, Article, FAQ } from '../types';

export const COURSES_DATA: Course[] = [
  {
    id: 'ai-automation-mastery',
    slug: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    category: 'ai',
    categoryLabel: 'AI & ROBOTICS',
    badge: '★ MUST ENROLL',
    duration: '3 Months',
    level: 'Beginner',
    lectures: 'Professional Lessons',
    certificate: 'Professional Certificate',
    shortDesc: "Don't just watch the AI revolution—lead it. Our flagship course transforms you into an automation expert, capable of building intelligent systems that scale businesses.",
    fullOverview: 'This course provides a comprehensive introduction to Artificial Intelligence (AI) and its applications across various fields, from creativity and fun to learning and career development. It covers AI fundamentals, modern AI tools, and hands-on projects that will help you build practical AI skills. You\'ll explore AI\'s impact on social media, art, videos, and education, and learn how to use tools like ChatGPT and Leonardo AI for creativity. The course culminates in a final project where you will apply your knowledge to create an AI-powered creative project.',
    detailedDescription: 'Throughout this course, you will understand how AI works and how it is used in everyday life, explore cutting-edge creative tools, develop hands-on technical and prompt engineering skills, and launch your career in the modern digital ecosystem.',
    descriptionBulletPoints: [
      'Understand AI: Understand how AI works and how it\'s used in everyday life, including its applications across various fields.',
      'Explore Creative AI Tools: Gain hands-on experience with AI-powered tools like ChatGPT, Leonardo AI, and Google VEO to create art, videos, memes, and educational content.',
      'Develop Practical Skills: Learn to use AI for fun and social media, design digital art, and generate educational quizzes with AI.',
      'Build a Final Project: Apply all the skills learned by creating a final project, showcasing your ability to use AI tools creatively.',
      'Explore Career Paths in AI: Learn about the future of AI and career opportunities, and how to monetize AI-generated content.'
    ],
    keyHighlights: [
      'Master GenAI Agents & Chatbots',
      'Automate Workflows with n8n & Zapier',
      'Build AI-Powered SaaS Products',
      'Monetize Your Skills Globally'
    ],
    features: ['LLM Integration', 'AI Agents', 'Automation Pipelines', 'Hands-on Projects'],
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80',
    hasBannerFeatured: true,
    syllabusModules: [
      {
        id: 'mod-1',
        moduleNumber: 'MODULE 1',
        title: 'AI Foundations',
        topicsCount: '3 topics',
        topics: [
          {
            title: 'What is AI?',
            description: 'Learn AI basics and its real-life applications across modern digital business.'
          },
          {
            title: 'ChatGPT Basics',
            description: 'Use ChatGPT for creativity, prompt design, workflow automation, and fun.'
          },
          {
            title: 'AI for Video/Audios',
            description: 'Create AI-generated videos and audio with cutting-edge tools like Sora and Google VEO.'
          }
        ]
      },
      {
        id: 'mod-2',
        moduleNumber: 'MODULE 2',
        title: 'Modern AI Stack',
        topicsCount: '3 topics',
        topics: [
          {
            title: 'AI for Art & Images',
            description: 'Use AI tools like Midjourney & Leonardo AI to create digital art, characters, and photorealistic assets.'
          },
          {
            title: 'AI for Fun & Social Media',
            description: 'Design viral memes, posters, and automated social media content using AI workflows.'
          },
          {
            title: 'AI in School & Learning',
            description: 'Leverage AI for educational purposes like quizzes, research synthesis, and smart study tools.'
          }
        ]
      },
      {
        id: 'mod-3',
        moduleNumber: 'MODULE 3',
        title: 'AI Agent Build',
        topicsCount: '2 topics',
        topics: [
          {
            title: 'Final Project & Showcase',
            description: 'Build and deploy a creative capstone project using AI tools and custom prompt chains.'
          },
          {
            title: 'Outcomes & Earning Opportunities',
            description: 'Gain confidence, create a portfolio, and explore lucrative earning opportunities through AI-generated content & agency services.'
          }
        ]
      }
    ]
  },
  {
    id: 'full-stack-development',
    slug: 'full-stack-development',
    title: 'Full Stack Development',
    category: 'web-dev',
    categoryLabel: 'WEB DEVELOPMENT',
    duration: '6 Months',
    level: 'Intermediate to Advanced',
    lectures: 'Professional Lessons',
    certificate: 'Professional Certificate',
    shortDesc: 'Course Overview: The Full Stack Development Course is designed to equip students with complete end-to-end web development skills.',
    fullOverview: 'Master modern full-stack web engineering from frontend user interfaces with React & Next.js to scalable backend services with Node.js, Express, and distributed databases. Build and deploy production-grade software applications with enterprise architectural patterns.',
    descriptionBulletPoints: [
      'Frontend Architecture: React, TypeScript, Tailwind CSS, State Management.',
      'Backend Infrastructure: Node.js, Express, REST APIs, GraphQL, Microservices.',
      'Databases & Storage: MongoDB, PostgreSQL, Redis Caching, and Prisma ORM.',
      'DevOps & CI/CD: Docker containers, Cloud deployment on AWS/GCP, automated pipelines.',
      'Capstone Project: Full commercial SaaS application deployment with authentication and billing.'
    ],
    keyHighlights: ['MERN Stack Mastery', 'Project Architecture', 'Cloud Deployment', 'Live Portfolio'],
    features: ['MERN Stack Mastery', 'Project Architecture'],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    syllabusModules: [
      {
        id: 'fs-mod-1',
        moduleNumber: 'MODULE 1',
        title: 'Frontend Engineering Core',
        topicsCount: '3 topics',
        topics: [
          { title: 'Modern React & TypeScript', description: 'Components, hooks, custom states, and strong type safety.' },
          { title: 'Tailwind CSS & Responsive UI', description: 'Pixel-perfect mobile-first designs with animation and UX polish.' },
          { title: 'Global State & API Clients', description: 'Zustand, React Query, and asynchronous cache synchronization.' }
        ]
      },
      {
        id: 'fs-mod-2',
        moduleNumber: 'MODULE 2',
        title: 'Backend Systems & Database',
        topicsCount: '3 topics',
        topics: [
          { title: 'Node.js & Express REST APIs', description: 'Robust routing, controllers, middlewares, and error handlers.' },
          { title: 'Relational & NoSQL Databases', description: 'PostgreSQL and MongoDB schema modeling, indexing, and queries.' },
          { title: 'Authentication & Security', description: 'JWT tokens, OAuth2, RBAC, input sanitization, and rate limiting.' }
        ]
      },
      {
        id: 'fs-mod-3',
        moduleNumber: 'MODULE 3',
        title: 'DevOps & Full Stack Deployment',
        topicsCount: '2 topics',
        topics: [
          { title: 'Containerization & Docker', description: 'Dockerizing frontend, backend, and database microservices.' },
          { title: 'Live SaaS Deployment & Capstone', description: 'Deploying live systems to cloud servers with CI/CD GitHub Actions.' }
        ]
      }
    ]
  },
  {
    id: 'frontend-development',
    slug: 'frontend-development',
    title: 'Frontend Development',
    category: 'web-dev',
    categoryLabel: 'WEB DEVELOPMENT',
    duration: '3 Months',
    level: 'Beginner to Intermediate',
    lectures: 'Professional Lessons',
    certificate: 'Professional Certificate',
    shortDesc: 'Course Overview: The Front-End Development Course is designed to teach students how to build modern, responsive, and interactive user interfaces.',
    fullOverview: 'Learn to transform Figma designs and UI wireframes into responsive, lightning-fast web experiences using HTML5, CSS3, JavaScript ES6+, React, and modern CSS frameworks.',
    descriptionBulletPoints: [
      'HTML5 semantic structure & accessibility standards.',
      'Modern CSS3: Flexbox, Grid, animations, and Tailwind CSS.',
      'JavaScript ES6+ essentials: Async/Await, DOM manipulation, APIs.',
      'React Components, state hooks, and client-side routing.'
    ],
    keyHighlights: ['HTML5 & CSS3 Mastery', 'Modern JavaScript (ES6+)', 'Interactive UI Projects'],
    features: ['HTML5 & CSS3 Mastery', 'Modern JavaScript (ES6+)'],
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    syllabusModules: [
      {
        id: 'fe-mod-1',
        moduleNumber: 'MODULE 1',
        title: 'HTML5, CSS3 & Responsive Design',
        topicsCount: '3 topics',
        topics: [
          { title: 'Semantic Web & Accessibility', description: 'Writing clean, semantic, SEO-friendly HTML5 markup.' },
          { title: 'CSS Grid & Flexbox Systems', description: 'Mastering modern layout engines and responsive media queries.' },
          { title: 'Tailwind CSS Utility Framework', description: 'Rapid UI development with modern utility classes.' }
        ]
      },
      {
        id: 'fe-mod-2',
        moduleNumber: 'MODULE 2',
        title: 'JavaScript ES6+ Deep Dive',
        topicsCount: '2 topics',
        topics: [
          { title: 'Core Logic & DOM Manipulation', description: 'Data structures, events, and dynamic DOM rendering.' },
          { title: 'Async JS & REST API Fetching', description: 'Promises, Async/Await, and consuming JSON endpoints.' }
        ]
      },
      {
        id: 'fe-mod-3',
        moduleNumber: 'MODULE 3',
        title: 'React.js Component Architecture',
        topicsCount: '2 topics',
        topics: [
          { title: 'React Fundamentals & Hooks', description: 'JSX, props, useState, useEffect, and custom hooks.' },
          { title: 'Final Production Project', description: 'Building a responsive single-page web app and publishing to Vercel.' }
        ]
      }
    ]
  },
  {
    id: 'backend-development',
    slug: 'backend-development',
    title: 'Backend Development',
    category: 'web-dev',
    categoryLabel: 'WEB DEVELOPMENT',
    duration: '4 Months',
    level: 'Intermediate',
    lectures: 'Professional Lessons',
    certificate: 'Professional Certificate',
    shortDesc: 'Course Overview: This course is designed to provide a deep understanding of back-end development, focusing on server-side architecture and databases.',
    fullOverview: 'Learn how to architect high-throughput server backends, database engines, secure authentication pipelines, and cloud APIs utilizing Node.js, Express, MongoDB, and Redis.',
    descriptionBulletPoints: [
      'Server-side JavaScript architecture with Node.js and Express.',
      'Database design with MongoDB, Mongoose, and PostgreSQL.',
      'Authentication, authorization, and data encryption techniques.',
      'API performance optimization, caching, and server deployment.'
    ],
    keyHighlights: ['Node.js & Express', 'MongoDB & Databases', 'API Security & Auth'],
    features: ['Node.js & Express', 'MongoDB & Databases'],
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
    syllabusModules: [
      {
        id: 'be-mod-1',
        moduleNumber: 'MODULE 1',
        title: 'Node.js & Architecture',
        topicsCount: '3 topics',
        topics: [
          { title: 'Event Loop & Streams', description: 'Asynchronous event-driven programming and I/O.' },
          { title: 'Express.js Framework', description: 'Middleware chaining, RESTful endpoints, and input validation.' },
          { title: 'MVC Pattern', description: 'Structuring scalable backend codebases.' }
        ]
      },
      {
        id: 'be-mod-2',
        moduleNumber: 'MODULE 2',
        title: 'Databases & ORM',
        topicsCount: '2 topics',
        topics: [
          { title: 'MongoDB & Mongoose Modeling', description: 'Aggregations, schema relations, and indexing.' },
          { title: 'PostgreSQL & SQL Queries', description: 'Relational data design, joins, and transactions.' }
        ]
      },
      {
        id: 'be-mod-3',
        moduleNumber: 'MODULE 3',
        title: 'Security, Testing & Cloud',
        topicsCount: '2 topics',
        topics: [
          { title: 'Security Best Practices', description: 'CORS, Helmet, rate limiting, and JWT authentication.' },
          { title: 'Cloud Deployment & Docker', description: 'Deploying servers to Linux VPS and Cloud Run.' }
        ]
      }
    ]
  },
  {
    id: 'python-for-data-ai',
    slug: 'python-data-ai',
    title: 'Python for Data & AI',
    category: 'ai',
    categoryLabel: 'WEB DEVELOPMENT',
    duration: '3 Months',
    level: 'Beginner to Intermediate',
    lectures: 'Professional Lessons',
    certificate: 'Professional Certificate',
    shortDesc: 'Course Overview: This comprehensive 3-month program is designed to equip you with mastery in Python programming, focusing on data science and machine learning.',
    fullOverview: 'Learn Python from foundational syntax to advanced data manipulation with Pandas, NumPy, visualization libraries, and practical machine learning algorithms.',
    descriptionBulletPoints: [
      'Python core syntax, data structures, and object-oriented programming.',
      'Data cleaning, analysis, and transformation with Pandas and NumPy.',
      'Data visualization with Matplotlib, Seaborn, and interactive dashboards.',
      'Introduction to Scikit-learn machine learning models and predictions.'
    ],
    keyHighlights: ['Python Core', 'Data Structures', 'Machine Learning Basics'],
    features: ['Python Core', 'Data Structures'],
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
    syllabusModules: [
      {
        id: 'py-mod-1',
        moduleNumber: 'MODULE 1',
        title: 'Python Foundations',
        topicsCount: '3 topics',
        topics: [
          { title: 'Python Syntax & Data Types', description: 'Variables, loops, functions, and OOP principles.' },
          { title: 'Data Structures & Algorithms', description: 'Lists, dictionaries, sets, tuples, and recursion.' },
          { title: 'File Handling & Modules', description: 'Reading CSV/JSON files, APIs, and virtual environments.' }
        ]
      },
      {
        id: 'py-mod-2',
        moduleNumber: 'MODULE 2',
        title: 'Data Analysis & Manipulation',
        topicsCount: '2 topics',
        topics: [
          { title: 'NumPy & Vectorized Computing', description: 'Multi-dimensional arrays, mathematical calculations.' },
          { title: 'Pandas DataFrames', description: 'Filtering, grouping, cleaning, and time-series analysis.' }
        ]
      },
      {
        id: 'py-mod-3',
        moduleNumber: 'MODULE 3',
        title: 'Applied AI & ML Models',
        topicsCount: '2 topics',
        topics: [
          { title: 'Data Visualization', description: 'Charts with Matplotlib, Seaborn, and Plotly.' },
          { title: 'Intro to Machine Learning', description: 'Supervised vs unsupervised models and regression with Scikit-learn.' }
        ]
      }
    ]
  },
  {
    id: 'youtube-automation',
    slug: 'youtube-automation',
    title: 'YouTube Automation',
    category: 'marketing',
    categoryLabel: 'WEB DEVELOPMENT',
    duration: '2 Months',
    level: 'All Levels',
    lectures: 'Professional Lessons',
    certificate: 'Professional Certificate',
    shortDesc: 'Build faceless YouTube channels that earn passive income through AI and automation.',
    fullOverview: 'Master the end-to-end framework for launching, automating, and scaling faceless YouTube channels utilizing AI scriptwriting, voice cloning, video generators, and SEO optimization.',
    descriptionBulletPoints: [
      'Profitable niche selection and competitive channel research.',
      'AI-powered scriptwriting with ChatGPT and Claude.',
      'Automated voiceover generation and AI video editing.',
      'Thumbnail psychology, CTR optimization, and monetization strategies.'
    ],
    keyHighlights: ['Niche Selection', 'Script Writing with AI', 'Monetization Secrets'],
    features: ['Niche Selection', 'Script Writing with AI'],
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80',
    syllabusModules: [
      {
        id: 'yt-mod-1',
        moduleNumber: 'MODULE 1',
        title: 'Niche Research & Channel Setup',
        topicsCount: '2 topics',
        topics: [
          { title: 'High-CPM Niches', description: 'Finding viral topics in finance, tech, storytelling, and mysteries.' },
          { title: 'Channel Branding & Architecture', description: 'Optimized channel setup, tags, and banner design.' }
        ]
      },
      {
        id: 'yt-mod-2',
        moduleNumber: 'MODULE 2',
        title: 'AI Production Pipeline',
        topicsCount: '2 topics',
        topics: [
          { title: 'AI Scriptwriting & Hooks', description: 'Generating retention-based scripts using custom prompts.' },
          { title: 'Voiceovers & Video Assembly', description: 'ElevenLabs voice cloning and editing with CapCut/Premiere.' }
        ]
      },
      {
        id: 'yt-mod-3',
        moduleNumber: 'MODULE 3',
        title: 'Thumbnails, SEO & Scaling',
        topicsCount: '2 topics',
        topics: [
          { title: 'High CTR Thumbnails', description: 'Photoshop and AI generative thumbnail tricks.' },
          { title: 'YouTube Algorithm & Scaling', description: 'Keyword ranking, sponsorship deals, and affiliate monetization.' }
        ]
      }
    ]
  },
  {
    id: 'advanced-digital-marketing',
    slug: 'advanced-digital-marketing',
    title: 'Advanced Digital Marketing',
    category: 'marketing',
    categoryLabel: 'DIGITAL MARKETING',
    duration: '3 Months',
    level: 'Intermediate to Advanced',
    lectures: 'Professional Lessons',
    certificate: 'Professional Certificate',
    shortDesc: 'Advanced strategies for professional marketers including data analytics and conversion optimization.',
    fullOverview: 'Comprehensive training in paid ad acquisition (Meta & Google Ads), performance marketing funnels, search engine optimization (SEO), conversion rate optimization (CRO), and attribution modeling.',
    descriptionBulletPoints: [
      'Meta Ads Manager & Google Ads Performance Max campaigns.',
      'Sales funnel architecture and landing page conversion optimization.',
      'Google Analytics 4 (GA4) and Google Tag Manager tracking setups.',
      'Email marketing automation and customer retention loops.'
    ],
    keyHighlights: ['Advanced Analytics', 'Conversion Rate Optimi...', 'Paid Media Mastery'],
    features: ['Advanced Analytics', 'Conversion Rate Optimi...'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    syllabusModules: [
      {
        id: 'dm-mod-1',
        moduleNumber: 'MODULE 1',
        title: 'Paid Acquisition & Media Buying',
        topicsCount: '2 topics',
        topics: [
          { title: 'Meta Ads Strategy', description: 'Targeting, creative testing, CBO/ABO budgets, and ROAS scaling.' },
          { title: 'Google Ads & Search Campaigns', description: 'Keyword bidding, Quality Score, and Performance Max.' }
        ]
      },
      {
        id: 'dm-mod-2',
        moduleNumber: 'MODULE 2',
        title: 'Funnel Optimization & CRO',
        topicsCount: '2 topics',
        topics: [
          { title: 'Landing Page Copywriting & UI', description: 'Crafting high-converting sales pages and offer structures.' },
          { title: 'A/B Testing & User Recordings', description: 'Heatmaps, user friction analysis, and conversion lifts.' }
        ]
      },
      {
        id: 'dm-mod-3',
        moduleNumber: 'MODULE 3',
        title: 'Analytics, Tracking & Scale',
        topicsCount: '2 topics',
        topics: [
          { title: 'GA4 & GTM Event Tracking', description: 'Setting up custom conversion events and tracking pixels.' },
          { title: 'Multi-Channel Growth Scaling', description: 'Omni-channel marketing and agency client acquisition.' }
        ]
      }
    ]
  },
  {
    id: 'ui-ux-designing',
    slug: 'ui-ux-designing',
    title: 'UI / UX Designing',
    category: 'design',
    categoryLabel: 'GRAPHIC DESIGN',
    duration: '2.5 Months',
    level: 'Beginner to Intermediate',
    lectures: 'Professional Lessons',
    certificate: 'Professional Certificate',
    shortDesc: 'Course Overview: This UI/UX Design course offers a comprehensive introduction to the principles of user interface (UI) and user experience (UX) design.',
    fullOverview: 'Learn how to conduct user research, create wireframes, establish modern design systems, and craft high-fidelity interactive prototypes in Figma for web and mobile applications.',
    descriptionBulletPoints: [
      'Design thinking methodology, user personas, and journey mapping.',
      'Wireframing, user flows, and information architecture.',
      'Figma auto-layout, components, variables, and design tokens.',
      'Usability testing, interactive micro-animations, and developer handoff.'
    ],
    keyHighlights: ['Figma Mastery', 'User Research', 'Design Systems'],
    features: ['Figma Mastery', 'User Research'],
    image: 'https://images.unsplash.com/photo-1581291518655-9523c932dede?auto=format&fit=crop&w=800&q=80',
    syllabusModules: [
      {
        id: 'ux-mod-1',
        moduleNumber: 'MODULE 1',
        title: 'UX Research & Information Architecture',
        topicsCount: '2 topics',
        topics: [
          { title: 'User Research & Personas', description: 'Conducting interviews and formulating problem statements.' },
          { title: 'User Flows & Low-Fi Wireframing', description: 'Mapping user journeys and low-fidelity prototypes.' }
        ]
      },
      {
        id: 'ux-mod-2',
        moduleNumber: 'MODULE 2',
        title: 'Figma & UI Visual Design',
        topicsCount: '2 topics',
        topics: [
          { title: 'Figma Auto-Layout & Tokens', description: 'Responsive components, typography scales, and color systems.' },
          { title: 'High-Fidelity Interface Design', description: 'Polishing web and mobile app interfaces with visual hierarchy.' }
        ]
      },
      {
        id: 'ux-mod-3',
        moduleNumber: 'MODULE 3',
        title: 'Prototyping & Portfolio Showcase',
        topicsCount: '2 topics',
        topics: [
          { title: 'Interactive Smart Animations', description: 'Creating interactive clickable micro-interactions in Figma.' },
          { title: 'Case Study & Portfolio Building', description: 'Documenting a complete Behance/Dribbble UI/UX case study.' }
        ]
      }
    ]
  },
  {
    id: 'graphic-designing',
    slug: 'graphic-designing',
    title: 'Graphic Designing',
    category: 'design',
    categoryLabel: 'GRAPHIC DESIGN',
    duration: '2 Months',
    level: 'Beginner',
    lectures: 'Professional Lessons',
    certificate: 'Professional Certificate',
    shortDesc: 'Course Overview: This Graphic Design course is designed to equip students with the essential skills needed to succeed as a professional visual designer.',
    fullOverview: 'Master Adobe Photoshop, Adobe Illustrator, and visual branding principles to create stunning logos, social media marketing assets, print collateral, and digital illustrations.',
    descriptionBulletPoints: [
      'Adobe Photoshop photo manipulation, retouching, and compositing.',
      'Adobe Illustrator vector illustration, logo design, and typography.',
      'Brand identity creation: Color psychology, brand guides, and stationery.',
      'Exporting print-ready files and digital social media creatives.'
    ],
    keyHighlights: ['Adobe Photoshop', 'Adobe Illustrator', 'Brand Identity'],
    features: ['Adobe Photoshop', 'Adobe Illustrator'],
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80',
    syllabusModules: [
      {
        id: 'gd-mod-1',
        moduleNumber: 'MODULE 1',
        title: 'Adobe Photoshop Mastery',
        topicsCount: '2 topics',
        topics: [
          { title: 'Photo Retouching & Masking', description: 'Advanced selection, background removal, and color correction.' },
          { title: 'Creative Social Media Posters', description: 'Compositing, typography, and advertising banners.' }
        ]
      },
      {
        id: 'gd-mod-2',
        moduleNumber: 'MODULE 2',
        title: 'Adobe Illustrator & Vectors',
        topicsCount: '2 topics',
        topics: [
          { title: 'Pen Tool & Vector Art', description: 'Creating custom icons, illustrations, and vector graphics.' },
          { title: 'Logo Design & Typography', description: 'Brand marks, monogram design, and typography rules.' }
        ]
      },
      {
        id: 'gd-mod-3',
        moduleNumber: 'MODULE 3',
        title: 'Brand Systems & Freelancing',
        topicsCount: '2 topics',
        topics: [
          { title: 'Brand Identity Guidelines', description: 'Packaging, business cards, and brand kits.' },
          { title: 'Freelancing on Fiverr & Upwork', description: 'Setting up gigs, bidding on jobs, and client communications.' }
        ]
      }
    ]
  },
  {
    id: 'shopify-mastery',
    slug: 'shopify-mastery',
    title: 'Shopify Mastery',
    category: 'ecommerce',
    categoryLabel: 'E-COMMERCE',
    duration: '2 Months',
    level: 'Beginner to Intermediate',
    lectures: 'Professional Lessons',
    certificate: 'Professional Certificate',
    shortDesc: 'Course Overview: This course provides essential knowledge and skills for building, launching, and marketing a high-converting Shopify store.',
    fullOverview: 'Learn how to launch profitable e-commerce brands on Shopify. From selecting winning products to custom theme customization, payment gateways, and scalable marketing campaigns.',
    descriptionBulletPoints: [
      'Shopify store setup, domain mapping, and payment gateways.',
      'Theme customization with Liquid and visual page builders.',
      'Product sourcing, supplier negotiation, and dropshipping setup.',
      'App integrations, upselling, and conversion checkout optimization.'
    ],
    keyHighlights: ['Store Design', 'Product Research', 'High-Converting Funnels'],
    features: ['Store Design', 'Product Research'],
    image: 'https://images.unsplash.com/photo-1556742049-0a67c55768ac?auto=format&fit=crop&w=800&q=80',
    syllabusModules: [
      {
        id: 'sh-mod-1',
        moduleNumber: 'MODULE 1',
        title: 'Store Setup & Theme Customization',
        topicsCount: '2 topics',
        topics: [
          { title: 'Shopify Store Architecture', description: 'Collections, products, navigation, and payment integrations.' },
          { title: 'Theme Customization', description: 'Customizing Dawn and premium themes for maximum conversion.' }
        ]
      },
      {
        id: 'sh-mod-2',
        moduleNumber: 'MODULE 2',
        title: 'Product Research & Sourcing',
        topicsCount: '2 topics',
        topics: [
          { title: 'Winning Product Hunting', description: 'Spy tools, trend identification, and profit margin analysis.' },
          { title: 'Supplier Sourcing & Apps', description: 'Direct suppliers, AliExpress/CJ Dropshipping, and private labeling.' }
        ]
      },
      {
        id: 'sh-mod-3',
        moduleNumber: 'MODULE 3',
        title: 'Marketing & Order Fulfillment',
        topicsCount: '2 topics',
        topics: [
          { title: 'TikTok & Meta Ads for Ecom', description: 'Creative ad video formats and scaling campaigns.' },
          { title: 'Order Fulfillment & Customer Care', description: 'Tracking, automated emails, and returns management.' }
        ]
      }
    ]
  },
  {
    id: 'amazon-fba-wholesale',
    slug: 'amazon-fba-wholesale',
    title: 'Amazon FBA Wholesale',
    category: 'ecommerce',
    categoryLabel: 'E-COMMERCE',
    duration: '2.5 Months',
    level: 'Beginner to Advanced',
    lectures: 'Professional Lessons',
    certificate: 'Professional Certificate',
    shortDesc: 'Course Overview: This course provides a detailed roadmap for building and managing an Amazon Wholesale FBA business with verified suppliers.',
    fullOverview: 'Complete blueprint for Amazon FBA Wholesale. Master brand hunting with Keepa and Helium 10, supplier approval scripts, Buy Box strategies, and inventory management.',
    descriptionBulletPoints: [
      'Amazon Seller Central account setup and US/UK LLC guidelines.',
      'Brand hunting with Keepa, Helium 10, and manual scans.',
      'Supplier outreach, cold calling, and brand authorization.',
      'Shipment plans, 3PL prep centers, and Buy Box winning algorithms.'
    ],
    keyHighlights: ['Brand Hunting', 'Supplier Approval', 'Buy Box Strategy'],
    features: ['Brand Hunting', 'Supplier Approval'],
    image: 'https://images.unsplash.com/photo-1523474253243-78e200894a44?auto=format&fit=crop&w=800&q=80',
    syllabusModules: [
      {
        id: 'amz-mod-1',
        moduleNumber: 'MODULE 1',
        title: 'Amazon Ecosystem & Tools',
        topicsCount: '2 topics',
        topics: [
          { title: 'Wholesale Business Model', description: 'How Amazon FBA wholesale works vs private label.' },
          { title: 'Keepa & Helium 10 Mastery', description: 'Reading sales charts, BSR drops, and price histories.' }
        ]
      },
      {
        id: 'amz-mod-2',
        moduleNumber: 'MODULE 2',
        title: 'Brand Approval & Supplier Outreach',
        topicsCount: '2 topics',
        topics: [
          { title: 'Finding Authorized Distributors', description: 'Brand directories, trade shows, and wholesale accounts.' },
          { title: 'Email & Phone Pitching', description: 'Professional scripts to open wholesale accounts with top brands.' }
        ]
      },
      {
        id: 'amz-mod-3',
        moduleNumber: 'MODULE 3',
        title: 'Shipments, Prep & Profit Scaling',
        topicsCount: '2 topics',
        topics: [
          { title: '3PL Prep & Amazon Warehousing', description: 'Labeling, bundling, and creating FBA shipment plans.' },
          { title: 'Buy Box Rotation & Re-ordering', description: 'Repricing strategies and automating recurring inventory.' }
        ]
      }
    ]
  },
  {
    id: 'wordpress-development',
    slug: 'wordpress-development',
    title: 'WordPress Development',
    category: 'web-dev',
    categoryLabel: 'WEB DEVELOPMENT',
    duration: '2 Months',
    level: 'Beginner',
    lectures: 'Professional Lessons',
    certificate: 'Professional Certificate',
    shortDesc: 'Course Overview: This course offers a complete guide to creating, maintaining, and securing WordPress websites for clients worldwide.',
    fullOverview: 'Learn how to build custom, high-speed corporate websites, blogs, and WooCommerce e-commerce stores using WordPress, Elementor Pro, custom post types, and plugins.',
    descriptionBulletPoints: [
      'Domain, hosting, and WordPress core installation.',
      'Visual page building with Elementor Pro and responsive layouts.',
      'WooCommerce store setup, cart funnels, and payment gateways.',
      'Website speed optimization, SEO plugins, and security hardening.'
    ],
    keyHighlights: ['Custom Theme Building', 'Elementor & Builders', 'WooCommerce Stores'],
    features: ['Custom Theme Building', 'Elementor & Builders'],
    image: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=800&q=80',
    syllabusModules: [
      {
        id: 'wp-mod-1',
        moduleNumber: 'MODULE 1',
        title: 'WordPress Foundations & Elementor',
        topicsCount: '2 topics',
        topics: [
          { title: 'Installation & Architecture', description: 'Hosting, databases, cPanel, and dashboard navigation.' },
          { title: 'Elementor Pro Builder', description: 'Headers, footers, dynamic popups, and responsive layouts.' }
        ]
      },
      {
        id: 'wp-mod-2',
        moduleNumber: 'MODULE 2',
        title: 'WooCommerce & Dynamic Content',
        topicsCount: '2 topics',
        topics: [
          { title: 'WooCommerce Store Setup', description: 'Product variations, checkout customization, and shipping.' },
          { title: 'Custom Post Types & ACF', description: 'Advanced Custom Fields and dynamic template rendering.' }
        ]
      },
      {
        id: 'wp-mod-3',
        moduleNumber: 'MODULE 3',
        title: 'Speed, Security & Client Handoff',
        topicsCount: '2 topics',
        topics: [
          { title: 'Speed Optimization & Caching', description: 'Achieving 90+ Google PageSpeed scores with WP Rocket.' },
          { title: 'Security & Migration', description: 'Malware protection, backups, and live server migrations.' }
        ]
      }
    ]
  },
  {
    id: 'n8n-automation',
    slug: 'n8n-automation',
    title: 'n8n Automation',
    category: 'automation',
    categoryLabel: 'AUTOMATION & WORKFLOWS',
    duration: '3 Months',
    level: 'Intermediate',
    lectures: 'Professional Lessons',
    certificate: 'Professional Certificate',
    shortDesc: 'Course Overview: Master automation workflows using n8n and Zapier to connect APIs and automate complex business operations.',
    fullOverview: 'Build enterprise-grade AI automation pipelines without code. Connect webhooks, CRM databases, Google Workspace, Slack, OpenAI models, and WhatsApp bots with n8n.',
    descriptionBulletPoints: [
      'n8n self-hosting setup on VPS and cloud docker instances.',
      'Node architecture, webhook triggers, and JSON data transformations.',
      'Integrating OpenAI, Anthropic, and LangChain AI nodes.',
      'Building commercial AI automation agency (AAA) client solutions.'
    ],
    keyHighlights: ['Workflow & Integration Course', 'API Webhooks', 'AI Agents'],
    features: ['Workflow & Integration Course', 'API Webhooks'],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
    syllabusModules: [
      {
        id: 'n8n-mod-1',
        moduleNumber: 'MODULE 1',
        title: 'n8n Architecture & Setup',
        topicsCount: '2 topics',
        topics: [
          { title: 'n8n Self-Hosting & Docker', description: 'Running n8n on cloud servers with persistent PostgreSQL storage.' },
          { title: 'Triggers, Nodes & Data Flows', description: 'Mastering webhooks, schedules, loops, and condition nodes.' }
        ]
      },
      {
        id: 'n8n-mod-2',
        moduleNumber: 'MODULE 2',
        title: 'AI Node Integrations',
        topicsCount: '2 topics',
        topics: [
          { title: 'OpenAI & LLM Chains in n8n', description: 'Automating customer support emails and data categorization.' },
          { title: 'RAG & Vector Memory Nodes', description: 'Connecting Pinecone/Qdrant vector databases to n8n workflows.' }
        ]
      },
      {
        id: 'n8n-mod-3',
        moduleNumber: 'MODULE 3',
        title: 'Business Bots & Agency Systems',
        topicsCount: '2 topics',
        topics: [
          { title: 'WhatsApp & Telegram Bots', description: 'Automating leads, appointments, and client onboarding.' },
          { title: 'Packaging Automation Services', description: 'Pricing, selling, and delivering automations to global clients.' }
        ]
      }
    ]
  },
  {
    id: 'digital-advertising',
    slug: 'digital-advertising',
    title: 'Digital Advertising',
    category: 'marketing',
    categoryLabel: 'DIGITAL MARKETING',
    duration: '2 Months',
    level: 'Beginner',
    lectures: 'Professional Lessons',
    certificate: 'Professional Certificate',
    shortDesc: 'Master paid advertising campaigns across Google, Facebook, Instagram, and TikTok to drive targeted traffic and sales.',
    fullOverview: 'Learn how to plan, build, and optimize high-ROI advertising campaigns across top ad platforms for e-commerce and local businesses.',
    descriptionBulletPoints: [
      'Campaign objective selection and audience research.',
      'High-converting ad copywriting and visual design.',
      'Pixel tracking, custom audiences, and lookalikes.',
      'Budget management and scaling profitably.'
    ],
    keyHighlights: ['Paid Ads Mastery', 'Campaign Architecture', 'ROAS Optimization'],
    features: ['Paid Ads Mastery', 'Campaign Architecture'],
    image: 'https://images.unsplash.com/photo-1533750516457-a7f992034fec?auto=format&fit=crop&w=800&q=80',
    syllabusModules: [
      {
        id: 'da-mod-1',
        moduleNumber: 'MODULE 1',
        title: 'Ad Fundamentals & Creatives',
        topicsCount: '2 topics',
        topics: [
          { title: 'Direct-Response Ad Copy', description: 'Writing compelling ad hooks, headlines, and call-to-actions.' },
          { title: 'Creative Formats & Video Ads', description: 'Designing static, carousel, and UGC video ad formats.' }
        ]
      },
      {
        id: 'da-mod-2',
        moduleNumber: 'MODULE 2',
        title: 'Meta & Google Campaign Execution',
        topicsCount: '2 topics',
        topics: [
          { title: 'Facebook & IG Ads Manager', description: 'Setting up campaigns, targeting interests, and CBO structures.' },
          { title: 'Google Search & Display Ads', description: 'Keyword matching, negative keywords, and responsive search ads.' }
        ]
      },
      {
        id: 'da-mod-3',
        moduleNumber: 'MODULE 3',
        title: 'Conversion Tracking & Scaling',
        topicsCount: '2 topics',
        topics: [
          { title: 'CAPI & Pixel Diagnostics', description: 'Ensuring accurate data tracking and attribution.' },
          { title: 'Scaling Profitable Campaigns', description: 'Horizontal and vertical scaling methodologies.' }
        ]
      }
    ]
  },
  {
    id: 'basic-computer',
    slug: 'basic-computer',
    title: 'Basic Computer',
    category: 'web-dev',
    categoryLabel: 'WEB DEVELOPMENT',
    duration: '1 Month',
    level: 'Beginner',
    lectures: 'Professional Lessons',
    certificate: 'Professional Certificate',
    shortDesc: 'Course Overview: The Basic Computer Course is designed for beginners who want to learn essential computer skills for daily use and digital literacy.',
    fullOverview: 'Comprehensive introductory foundation covering operating systems, typing, Microsoft Word, Excel, PowerPoint, internet security, and digital productivity tools.',
    descriptionBulletPoints: [
      'Windows OS management, file systems, and shortcuts.',
      'Microsoft Office Suite: Word documents, Excel spreadsheets, PowerPoint presentations.',
      'Internet browsing, email etiquette, and cloud storage (Google Drive).',
      'Cybersecurity hygiene, safe downloads, and anti-phishing practices.'
    ],
    keyHighlights: ['Computer Basics', 'MS Office Suite', 'Digital Productivity'],
    features: ['Computer Basics', 'MS Office Suite'],
    image: 'https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=800&q=80',
    syllabusModules: [
      {
        id: 'bc-mod-1',
        moduleNumber: 'MODULE 1',
        title: 'Computer Essentials',
        topicsCount: '2 topics',
        topics: [
          { title: 'Hardware & OS Navigation', description: 'Understanding CPU, RAM, storage, and Windows navigation.' },
          { title: 'Typing & Shortcuts', description: 'Mastering touch typing and essential productivity key combos.' }
        ]
      },
      {
        id: 'bc-mod-2',
        moduleNumber: 'MODULE 2',
        title: 'MS Office & Google Workspace',
        topicsCount: '2 topics',
        topics: [
          { title: 'MS Word & Excel', description: 'Formatting reports, tables, formulas, and data charts.' },
          { title: 'PowerPoint & Presentations', description: 'Creating professional slide decks with visuals.' }
        ]
      },
      {
        id: 'bc-mod-3',
        moduleNumber: 'MODULE 3',
        title: 'Internet & Cloud Tools',
        topicsCount: '2 topics',
        topics: [
          { title: 'Email & Professional Communication', description: 'Gmail, business correspondence, and calendar scheduling.' },
          { title: 'Cloud Storage & Online Safety', description: 'Google Drive, file sharing, and online security awareness.' }
        ]
      }
    ]
  },
  {
    id: 'ebay-ecommerce',
    slug: 'ebay-ecommerce',
    title: 'eBay E-Commerce',
    category: 'ecommerce',
    categoryLabel: 'E-COMMERCE',
    duration: '2 Months',
    level: 'Beginner',
    lectures: 'Professional Lessons',
    certificate: 'Professional Certificate',
    shortDesc: 'Course Overview: Learn how to launch, manage, and scale an eBay business selling products globally.',
    fullOverview: 'Step-by-step masterclass on setting up eBay seller accounts, finding hot-selling items, optimizing product listings with Cassini SEO, and scaling global orders.',
    descriptionBulletPoints: [
      'eBay seller account creation and account health metrics.',
      'Product hunting and supplier arbitrage techniques.',
      'Cassini algorithm optimization, titles, and item specifics.',
      'Shipping policies, customer dispute handling, and feedback management.'
    ],
    keyHighlights: ['eBay Marketplace', 'Product Sourcing', 'Global Sales'],
    features: ['eBay Marketplace', 'Product Sourcing'],
    image: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=800&q=80',
    syllabusModules: [
      {
        id: 'eb-mod-1',
        moduleNumber: 'MODULE 1',
        title: 'eBay Account & Store Setup',
        topicsCount: '2 topics',
        topics: [
          { title: 'Account Verification', description: 'Setting up business/individual seller accounts with Payoneer.' },
          { title: 'Policy Configuration', description: 'Shipping, return, and payment policy structures.' }
        ]
      },
      {
        id: 'eb-mod-2',
        moduleNumber: 'MODULE 2',
        title: 'Product Hunting & Listing',
        topicsCount: '2 topics',
        topics: [
          { title: 'Zik Analytics & Hunting', description: 'Finding high-demand, low-competition items to list.' },
          { title: 'Cassini SEO Listing', description: 'Writing titles, descriptions, and high-impact images.' }
        ]
      },
      {
        id: 'eb-mod-3',
        moduleNumber: 'MODULE 3',
        title: 'Order Processing & Growth',
        topicsCount: '2 topics',
        topics: [
          { title: 'Order Fulfillment & Tracking', description: 'Automating tracking numbers and packaging.' },
          { title: 'Promoted Listings & Store Scaling', description: 'Using eBay advertising and scaling monthly sales.' }
        ]
      }
    ]
  },
  {
    id: 'ai-youtube-creators',
    slug: 'ai-youtube-creators',
    title: 'AI for YouTube Content Creators',
    category: 'ai',
    categoryLabel: 'WEB DEVELOPMENT',
    duration: '2 Months',
    level: 'Beginner',
    lectures: 'Professional Lessons',
    certificate: 'Professional Certificate',
    shortDesc: 'Course Overview: Master modern AI tools to accelerate video production, generate scripts, and create engaging visuals.',
    fullOverview: 'Empower your content creation workflow with AI. Learn to generate video scripts, voiceovers, background music, b-roll footage, and captivating thumbnail art in minutes.',
    descriptionBulletPoints: [
      'Storytelling frameworks and AI prompt engineering for YouTube scripts.',
      'Voice synthesis with ElevenLabs and Murf.ai.',
      'AI video generation tools (Runway, Pika, Midjourney).',
      'Automated captions, sound effects, and thumbnail generation.'
    ],
    keyHighlights: ['Video Creation with AI', 'Script Generation', 'Workflow Acceleration'],
    features: ['Video Creation with AI', 'Script Generation'],
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80',
    syllabusModules: [
      {
        id: 'aiyt-mod-1',
        moduleNumber: 'MODULE 1',
        title: 'Scripting with AI',
        topicsCount: '2 topics',
        topics: [
          { title: 'High-Retention Hook Prompts', description: 'Crafting the first 30 seconds to maximize viewer watch time.' },
          { title: 'Full Video Script Structuring', description: 'Pacing, storytelling, and call-to-actions with ChatGPT.' }
        ]
      },
      {
        id: 'aiyt-mod-2',
        moduleNumber: 'MODULE 2',
        title: 'AI Audio & Visual Generation',
        topicsCount: '2 topics',
        topics: [
          { title: 'Natural AI Voices & Emotion', description: 'Configuring realistic AI voice inflections.' },
          { title: 'AI B-Roll & Visual Assets', description: 'Generating custom cinematic b-roll using Midjourney and Sora.' }
        ]
      },
      {
        id: 'aiyt-mod-3',
        moduleNumber: 'MODULE 3',
        title: 'Editing & Publishing Faster',
        topicsCount: '2 topics',
        topics: [
          { title: 'AI Video Editors', description: 'Automating silence removal, auto-captions, and zooms.' },
          { title: 'Title & Tag Optimization', description: 'Testing high-CTR packaging for algorithm recommendation.' }
        ]
      }
    ]
  },
  {
    id: 'seo-blogging-course',
    slug: 'seo-blogging-course',
    title: 'SEO & Blogging Course',
    category: 'marketing',
    categoryLabel: 'DIGITAL MARKETING',
    duration: '2 Months',
    level: 'Beginner to Intermediate',
    lectures: 'Professional Lessons',
    certificate: 'Professional Certificate',
    shortDesc: 'Course Overview: Master search engine optimization to drive free organic traffic and build authority blogs that monetize.',
    fullOverview: 'Learn modern keyword research, on-page SEO, technical audits, backlink outreach strategies, and programmatic content publishing to rank #1 on Google.',
    descriptionBulletPoints: [
      'Keyword research using Ahrefs, SEMrush, and Google Search Console.',
      'On-page content optimization, search intent, and internal linking.',
      'Technical SEO: Core Web Vitals, schema markup, and site architecture.',
      'Link building tactics, guest posting, and blog monetization with AdSense & affiliates.'
    ],
    keyHighlights: ['SEO Optimization', 'Keyword Strategy', 'Organic Traffic Scaling'],
    features: ['SEO Optimization', 'Keyword Strategy'],
    image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=800&q=80',
    syllabusModules: [
      {
        id: 'seo-mod-1',
        moduleNumber: 'MODULE 1',
        title: 'Keyword Research & Search Intent',
        topicsCount: '2 topics',
        topics: [
          { title: 'Finding Low-Competition Keywords', description: 'Using Ahrefs/Semrush to uncover high-volume opportunities.' },
          { title: 'Search Intent & Content Outlines', description: 'Matching user intent to create the most comprehensive article.' }
        ]
      },
      {
        id: 'seo-mod-2',
        moduleNumber: 'MODULE 2',
        title: 'On-Page & Technical SEO',
        topicsCount: '2 topics',
        topics: [
          { title: 'On-Page Optimization', description: 'Optimizing titles, meta descriptions, headings, and schema.' },
          { title: 'Technical Audits & Speed', description: 'Fixing crawl errors, robots.txt, sitemaps, and core web vitals.' }
        ]
      },
      {
        id: 'seo-mod-3',
        moduleNumber: 'MODULE 3',
        title: 'Off-Page SEO & Monetization',
        topicsCount: '2 topics',
        topics: [
          { title: 'Backlink Acquisition', description: 'White-hat link building, digital PR, and outreach strategies.' },
          { title: 'Monetizing Blogs', description: 'Display ads, affiliate networks, and sponsored posts.' }
        ]
      }
    ]
  }
];

export const ARTICLES_DATA: Article[] = [
  {
    id: 'art-1',
    title: 'Top Rated AI-Powered Digital Marketing Course in Techrution Institute',
    date: '2/27/2026',
    category: 'Article',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
    slug: 'top-rated-ai-digital-marketing-techrution',
    readTime: '6 min read',
    author: 'Techrution Editorial Board',
    summary: 'Discover how Techrution Institute (TI) is revolutionizing modern marketing education by integrating autonomous AI agents, programmatic ad testing, and predictive customer analytics.',
    paragraphs: [
      'In today’s hyper-competitive digital economy, traditional marketing tactics alone are no longer enough. The landscape has drastically shifted towards algorithmic targeting, real-time programmatic ad bidding, and generative AI content creation. Techrution Institute (TI) has engineered a flagship program that sits at the crossroads of artificial intelligence and high-converting marketing frameworks.',
      'Students in this comprehensive track learn how to deploy AI agents for continuous competitive intelligence, generate multi-platform ad creatives with Leonardo AI and Midjourney, and automate complex omni-channel campaigns using n8n and Make workflows.',
      'Unlike generic online courses that focus solely on surface-level social media posting, TI emphasizes full-funnel monetization, ROAS optimization, AI-driven SEO architecture, and building personalized conversational sales funnels with custom LLMs.',
      'Through guaranteed agency internship projects, students manage real ad budgets, run multivariate A/B testing on live campaigns, and graduate with a battle-tested portfolio ready for international agency placements or freelance consulting.'
    ],
    keyTakeaways: [
      'Automate end-to-end ad copy and creative asset generation with cutting-edge GenAI tools.',
      'Master programmatic SEO and data-backed content clusters for search engines.',
      'Build scalable multi-agent systems to manage customer lead generation 24/7.',
      'Gain real client experience through TI’s 1-month mandatory agency internship.'
    ]
  },
  {
    id: 'art-2',
    title: 'Amazon FBA Wholesale Course at Techrution Institute (TI)',
    date: '2/27/2026',
    category: 'Article',
    image: 'https://images.unsplash.com/photo-1523474253243-78e200894a44?auto=format&fit=crop&w=600&q=80',
    slug: 'amazon-fba-wholesale-course-ti',
    readTime: '8 min read',
    author: 'E-Commerce Faculty, TI',
    summary: 'A step-by-step masterclass on building a resilient Amazon FBA Wholesale enterprise, securing brand authorizations, and scaling high-margin product catalogs.',
    paragraphs: [
      'Amazon FBA Wholesale continues to be one of the most reliable and scalable business models in modern global e-commerce. By partnering directly with established brands and authorized distributors, sellers avoid the heavy risks of private label product launches while tapping into existing customer search demand.',
      'At Techrution Institute (TI), our Amazon FBA Wholesale specialization is designed by active multi-six-figure Amazon sellers. Students are trained in advanced product hunting strategies using industry-standard analytics tools including Keepa, Helium 10, and SmartScout.',
      'The curriculum covers brand outreach and distributor negotiation scripts, opening wholesale accounts in the US and UK markets, inventory velocity calculations, and BuyBox winning algorithms.',
      'Students also master prep center logistics, shipment creation inside Amazon Seller Central, VAT/sales tax compliance, and cash flow management to scale from initial order to high-volume recurring wholesale turnover.'
    ],
    keyTakeaways: [
      'Analyze historical sales rank, price stability, and competition using Keepa & Helium 10.',
      'Craft professional brand approval applications and wholesale distributor proposals.',
      'Navigate USA & UK LLC business setup, resale certificates, and tax filings.',
      'Automate inventory replenishment and BuyBox repricing strategies.'
    ]
  },
  {
    id: 'art-3',
    title: 'AI-Powered Digital Marketing Course',
    date: '2/27/2026',
    category: 'Article',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    slug: 'ai-powered-digital-marketing',
    readTime: '5 min read',
    author: 'AI Innovation Lab, TI',
    summary: 'Unlock the exponential leverage of AI automation in modern marketing: from dynamic prompt engineering to AI-driven CRM workflows and viral video production.',
    paragraphs: [
      'Artificial Intelligence is no longer just a productivity booster—it is the core infrastructure for modern growth marketing. High-performing growth marketers now leverage AI to test hundreds of creative angles in minutes rather than weeks.',
      'This specialized course at Techrution Institute teaches marketers, entrepreneurs, and freelancers how to construct automated content generation engines using ChatGPT-4o, Claude 3.5 Sonnet, and specialized video generation tools like Runway and Sora.',
      'Participants master prompt chaining techniques, custom GPT development for brand-voice alignment, dynamic email nurturing sequences, and automated data extraction for competitor benchmark analysis.',
      'By the end of the program, learners possess the technical and strategic ability to execute full-scale digital marketing operations with the speed and output of an entire 10-person marketing agency.'
    ],
    keyTakeaways: [
      'Develop custom GPT assistants tuned to brand tone, ICP psychology, and sales funnels.',
      'Produce studio-quality short-form video hooks with AI avatar and voice synthesizers.',
      'Implement predictive lead scoring and CRM webhook integrations using n8n.',
      'Scale organic traffic with AI semantic SEO and programmatic publishing pipelines.'
    ]
  },
  {
    id: 'art-4',
    title: 'Etsy Digital Course',
    date: '2/27/2026',
    category: 'Article',
    image: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=600&q=80',
    slug: 'etsy-digital-course',
    readTime: '7 min read',
    author: 'Creative Commerce Team, TI',
    summary: 'Master the high-profit margin world of digital downloads on Etsy. Learn product design, eRank SEO, listing optimization, and automated delivery systems.',
    paragraphs: [
      'Digital products on Etsy represent the ultimate passive income business model: zero manufacturing costs, zero physical inventory handling, and instant automated digital fulfillment to global buyers 24/7.',
      'Techrution Institute’s Etsy Digital Masterclass guides you through creating in-demand digital assets such as Canva social media templates, Notion workspace dashboards, digital planners, wedding stationery, and printable wall art.',
      'Students learn how to utilize specialized keyword research tools like eRank and Marmalead to identify low-competition, high-volume search niches before designing a single asset.',
      'The course covers professional product mockups, copyright protection, customer review automation, Etsy Ads optimization, and scaling from a single store to a multi-niche digital portfolio.'
    ],
    keyTakeaways: [
      'Identify profitable digital product niches with data-backed eRank search analytics.',
      'Design high-value Canva & Adobe templates tailored for American & European buyers.',
      'Optimize Etsy search tags, titles, and thumbnail click-through rates (CTR).',
      'Set up instant digital file delivery and automated 5-star customer review funnels.'
    ]
  }
];

export const FAQS_DATA: FAQ[] = [
  {
    id: 'faq-1',
    question: 'How do I choose the right course for my career goals?',
    answer: 'Our experienced academic counselors offer personalized career guidance sessions every week. We evaluate your current background, interests, and target industry to recommend the most optimal path—whether it is Full Stack Web Development, AI & Automation, Digital Marketing, or E-Commerce.'
  },
  {
    id: 'faq-2',
    question: 'Can I take multiple courses at Techrution Institute (TI)?',
    answer: 'Yes! Many students pair complementary courses (for example, UI/UX Design with Frontend Development, or n8n Automation with AI & Machine Learning). Our flexible batch schedules (morning, evening, and weekend) allow you to learn without time conflicts.'
  },
  {
    id: 'faq-3',
    question: 'What is the class schedule and duration?',
    answer: 'Courses range from 1 to 6 months depending on the depth of the curriculum. Classes run both in morning and evening cohorts with physical campus sessions as well as interactive live online streams for remote learners.'
  },
  {
    id: 'faq-4',
    question: 'Will I receive a certificate after course completion?',
    answer: 'Yes! Upon successful completion of all coursework, hands-on lab assignments, and the capstone project review, you will receive an industry-recognized Professional Certificate from Techrution Institute (TI) with a verifiable digital credential.'
  },
  {
    id: 'faq-5',
    question: 'Do you provide course materials and software?',
    answer: 'Yes, all enrolled students receive lifetime access to our LMS student portal, lecture recordings, code repositories, project templates, premium tool access during the duration of the course, and dedicated mentor lab support.'
  },
  {
    id: 'faq-6',
    question: 'What are the prerequisites for enrolling in IT courses?',
    answer: 'Most beginner tracks (such as Basic Computer, Digital Marketing, UI/UX Design, and AI Foundations) have zero technical prerequisites—only basic computer literacy and enthusiasm to learn! For advanced courses, foundational familiarity is recommended.'
  },
  {
    id: 'faq-7',
    question: 'Can I get a refund if I\'m not satisfied with the course?',
    answer: 'We provide a 100% satisfaction guarantee. If you attend the first week of classes and feel the course does not match your expectations, you can request a full refund or switch to any other track of your choice.'
  },
  {
    id: 'faq-8',
    question: 'How are Techrution Institute (TI) courses updated with industry trends?',
    answer: 'Our curriculum is designed and updated quarterly in direct consultation with top software agency leaders, Silicon Valley founders, and industry employers to ensure all taught frameworks, AI tools, and architectures reflect current global market demands.'
  }
];

export const TICKER_ITEMS = [
  'Transform Your Career with Expert Training',
  'Join 10,000+ Students Nationwide',
  'Your Success is Our Mission',
  'Innovation • Education • Excellence',
  'Empowering Digital Skills for Tomorrow\'s Leaders'
];
