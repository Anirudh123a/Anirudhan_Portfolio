export interface Project {
  id: string;
  title: string;
  category: 'Full Stack' | 'Frontend' | 'QA / Testing' | 'All';
  description: string;
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
  image: string;
}

export interface Skill {
  name: string;
  level: number; // percentage (0-100)
  category: 'technical' | 'soft';
}

export interface Experience {
  company: string;
  role: string;
  location: string;
  duration: string;
  responsibilities: string[];
  isInternship: boolean;
  technologies?: string[];
}

export interface Education {
  school: string;
  degree: string;
  duration: string;
  cgpa: string;
  details?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  description?: string;
}

export interface Language {
  name: string;
  level: number; // 0-100
  fluency: 'Native' | 'Fluent' | 'Professional' | 'Conversational';
}

export interface Hobby {
  name: string;
  iconName: string;
  description: string;
}
