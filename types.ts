export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  role: string[];
  tools: string[];
  image: string;
  details: string;
  liveUrl?: string;
  result?: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: string[];
}
