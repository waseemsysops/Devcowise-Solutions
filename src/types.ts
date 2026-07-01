/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ServiceOffering {
  id: string;
  title: string;
  description: string;
  subServices: string[];
  icon: string;
  features: string[];
  metrics: { label: string; value: string }[];
}

export interface TechStackItem {
  name: string;
  description: string;
}

export interface IndustrySector {
  id: string;
  name: string;
  icon: string;
  tagline: string;
  overview: string;
  challenges: string[];
  solutions: string[];
  outcomes: string[];
  techStack: string[];
  techStackDetails?: TechStackItem[];
  metrics: { label: string; value: string }[];
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  industry: string;
  service: string;
  heroImage: string;
  tagline: string;
  problem: string;
  solution: string;
  architecture: {
    title: string;
    steps: { title: string; description: string }[];
  };
  technologies: string[];
  impact: string[];
  metrics: { label: string; value: string; suffix?: string }[];
  testimonial: {
    quote: string;
    author: string;
    role: string;
    company: string;
  };
}

export interface InsightArticle {
  id: string;
  title: string;
  category: 'Blog' | 'News' | 'Press Release' | 'Whitepaper' | 'Research';
  tags: string[];
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  date: string;
  readTime: string;
  summary: string;
  content: string[];
}

export interface PartnerBrand {
  name: string;
  tier: 'Strategic' | 'Alliance' | 'Technology';
  logoType: string;
  description: string;
  certifications: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  socials: { linkedin?: string; twitter?: string };
}

export interface CareerOpening {
  id: string;
  title: string;
  department: 'Engineering' | 'Consulting' | 'AI & Data' | 'Cybersecurity' | 'Operations';
  location: string;
  type: 'Full-time' | 'Hybrid' | 'Remote';
  experience: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
  suggestions?: string[];
  report?: {
    recommendation: string;
    focusAreas: string[];
    estSavings: string;
    timeline: string;
  };
}
