import React from 'react';
import type { ExperienceItem, Project, SkillCategory } from './types';

const iconProps = {
    className: "w-8 h-8 text-amber-400 group-hover:text-green-400 transition-colors",
    strokeWidth: 1.5,
};

const CodeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...iconProps}><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>;
const CpuIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...iconProps}><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>;
const ShieldIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...iconProps}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>;
const DatabaseIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...iconProps}><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>;
const WrenchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...iconProps}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>;
const TerminalIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...iconProps}><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg>;
const GitBranchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...iconProps}><line x1="6" y1="3" x2="6" y2="15"></line><circle cx="18" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle><path d="M18 9a9 9 0 0 1-9 9"></path></svg>;

export const PROFILE_DATA = {
    name: "Nilanjan Paul",
    tagline: "Hardware Tinkerer • Cybersecurity Researcher • Flight Enthusiast",
    email: "nilanjan1001paul@gmail.com",
    linkedin: "https://www.linkedin.com/in/nilanjan-paul21",
    github: "https://github.com/Omega-Centauri-21",
    about: "A passionate and driven student of Artificial Intelligence and Data Science at D.Y. Patil College of Engineering, with a deep fascination for generative AI. With hands-on experience in data analytics, quality assurance, and LLM-based application development, I have a strong foundation in both software and hardware. My work, including a published paper on data quality metrics and a patent for an active decision-making device, showcases my commitment to innovation. As a cybersecurity enthusiast, I actively participate in CTF competitions, achieving high ranks on platforms like Hack The Box and TryHackMe. I thrive on solving complex challenges, whether it's optimizing models, spearheading large-scale events, or tinkering with embedded systems.",
};

export const EXPERIENCE_DATA: ExperienceItem[] = [
    {
        role: 'Bachelor of Artificial Intelligence and Data Science',
        company: 'D.Y. Patil College of Engineering',
        duration: 'Dec 2021 - Present',
        location: 'Pune, Maharashtra',
        description: ['Current CGPA: 8.0/10.0', 'Focused on core concepts of AI, machine learning, data structures, and algorithms.'],
        type: 'education',
    },
    {
        role: 'Data and Analytics & Quality Assurance (DA&QA) Intern',
        company: 'Roche Informatics Solution, India',
        duration: 'Oct 2023 - Apr 2024',
        location: 'Pune, Maharashtra',
        description: [
            'Authored a 2,500-word white paper on AI ethics in generative AI for the education sector, presenting key insights at the GPAI 2023 international conference.',
            'Developed programs to summarize data quality metrics and create comprehensive quality test reports, saving developers up to 70% of their time.',
            'Designed a Proof of Concept (PoC) for integrating SonarQube, enhancing code quality and security by 30%.',
        ],
        type: 'work',
    },
    {
        role: 'Technical Co-Secretary',
        company: 'D.Y. Patil College of Engineering, Akurdi',
        duration: 'Oct 2023 - Present',
        location: 'Pune, Maharashtra',
        description: [
            'Spearheaded a team of 20+ members for an event with over 3000+ participants.',
            'Managed an event budget of Rs. 4,50,000 and negotiated vendor contracts to optimize resources.',
            'Executed a marketing strategy that increased event attendance and engagement by 26%.'
        ],
        type: 'leadership',
    },
    {
        role: 'Impact of Different Quality Metrics on the Model',
        company: 'Paper Published',
        duration: 'Jan 2024 - Present',
        location: 'Research',
        description: [
            'Conducted a detailed study on the correlation between data quality and model efficiency using 47,000+ data points.',
            'Insights led to the optimization of data preprocessing techniques, significantly increasing overall model robustness.',
        ],
        type: 'publication',
    },
];

export const PROJECTS_DATA: Project[] = [
    {
        name: 'Project Bhrigu',
        tech: ['Python', 'LangChain', 'Transformers', 'Llama2', 'React'],
        description: [
            'Developed an LLM-based SaaS Application for generating natal chart interpretations for a Startup.',
            'Engineered an API and full-stack architecture, serving 20+ customers daily.',
            'Optimized and fine-tuned the LLM to perform operations in 44% less memory and GPU power.',
            'Overcame challenges in hosting the model, ensuring high performance and reliability.'
        ],
        link: 'https://github.com/Omega-Centauri-21',
    },
    {
        name: 'Patent on HeadON-Inator',
        tech: ['Embedded Systems', 'Decision Making', 'Hardware'],
        description: [
            'Ref. No. 202221066071.',
            'An active device which reads the surroundings and aids you to make real-time decisions with an onboard decision-making system.',
        ],
        link: '#',
    },
    {
        name: 'Capture The Flag (CTF)',
        tech: ['Hack The Box', 'TryHackMe', 'Cybersecurity'],
        description: [
            'Username: 8hrimp',
            'Achieved [586] rank globally on Hack The Box.',
            'Achieved [Top 1%] rank on TryHackMe.',
        ],
        link: '#',
    }
];

export const SKILLS_DATA: SkillCategory[] = [
    {
        category: "Languages",
        skills: [{ name: "Python", icon: <CodeIcon/> }, { name: "C/C++", icon: <CodeIcon/> }, { name: "SQL", icon: <CodeIcon/> }, { name: "Bash", icon: <CodeIcon/> }],
    },
    {
        category: "Cybersecurity",
        skills: [{ name: "Nmap", icon: <ShieldIcon/> }, { name: "Metasploit", icon: <ShieldIcon/> }, { name: "Burp Suit", icon: <ShieldIcon/> }],
    },
    {
        category: "Frameworks & Libraries",
        skills: [{ name: "LangChain", icon: <CpuIcon/> }, { name: "React", icon: <CpuIcon/> }, { name: "Node.js", icon: <CpuIcon/> }, { name: "Torch", icon: <CpuIcon/> }, { name: "Transformers", icon: <CpuIcon/> }, { name: "Pandas", icon: <DatabaseIcon/> }, { name: "NumPy", icon: <DatabaseIcon/> }],
    },
    {
        category: "Developer Tools",
        skills: [{ name: "Git", icon: <GitBranchIcon/> }, { name: "Kubernetes", icon: <WrenchIcon/> }, { name: "GCP", icon: <WrenchIcon/> }, { name: "VS Code", icon: <TerminalIcon/> }],
    },
];