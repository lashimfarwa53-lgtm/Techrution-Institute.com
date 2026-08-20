export interface SyllabusTopic {
  title: string;
  description: string;
}

export interface SyllabusModule {
  id: string;
  moduleNumber: string;
  title: string;
  topicsCount: string;
  topics: SyllabusTopic[];
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  category: 'all' | 'ai' | 'web-dev' | 'ecommerce' | 'marketing' | 'design' | 'automation';
  categoryLabel: string;
  badge?: string;
  duration: string;
  level: string;
  lectures: string;
  certificate: string;
  shortDesc: string;
  fullOverview: string;
  detailedDescription?: string;
  descriptionBulletPoints: string[];
  keyHighlights: string[];
  features?: string[];
  syllabusModules: SyllabusModule[];
  image: string;
  hasBannerFeatured?: boolean;
}

export interface Article {
  id: string;
  title: string;
  date: string;
  category: string;
  image: string;
  slug: string;
  readTime?: string;
  author?: string;
  summary?: string;
  paragraphs?: string[];
  keyTakeaways?: string[];
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface EnrollmentFormData {
  name: string;
  phone: string;
  email: string;
  courseId: string;
  mode: 'campus' | 'online';
  city?: string;
  notes?: string;
}
