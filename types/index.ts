/**
 * types/index.ts
 * Purpose: Global TypeScript interfaces for the portfolio, ensuring strict types match prospective Supabase database rows.
 */

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  imageUrl: string;
  liveUrl: string;
  githubUrl: string;
  category: 'frontend' | 'backend' | 'fullstack';
  featured: boolean;
  createdAt?: string;
}

export interface Skill {
  id: string;
  name: string;
  category: 'frontend' | 'backend' | 'tools-devops';
  level: number; // 0 to 100
  iconUrl?: string; // Optional icon mapping, fallback inline SVGs used
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string;
  order: number;
}

export interface MessageInput {
  name: string;
  email: string;
  message: string;
}
