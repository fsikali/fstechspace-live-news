export interface NewsStory {
  id: number;
  category:string;
  title: string;
  description:string;
  author:string; 
  readTime: string;
  image: string;
  href: string;
}

export interface BriefingItem {
  id: number; 
  time: string; 
  category: string; 
  title: string; 
  description: string;
}

export interface LeadStoryData {
  category: string; 
  headline: string; 
  summary: string; 
  author: string; 
  readingTime: string;
  image: string;
  imageAlt: string; 
  href: string;
}
