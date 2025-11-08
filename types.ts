import type React from 'react';

export interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  location: string;
  description: string[];
  type: 'work' | 'education' | 'leadership' | 'publication';
}

export interface Project {
  name: string;
  tech: string[];
  description: string[];
  link: string;
}

export interface Skill {
    name: string;
    icon: React.ReactNode;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}