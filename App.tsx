import React, { useState, useEffect, useRef } from 'react';
import { PROFILE_DATA, EXPERIENCE_DATA, PROJECTS_DATA, SKILLS_DATA } from './constants';
import BackgroundParticles from './components/BackgroundParticles';

// Helper Hook for fade-in on scroll
const useOnScreen = <T extends Element,>(options: IntersectionObserverInit) => {
    const ref = useRef<T>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                observer.unobserve(entry.target);
            }
        }, options);

        const currentRef = ref.current;
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, [ref, options]);

    return [ref, isVisible] as const;
};

// --- Child Components ---
// These are defined outside the App component to prevent re-creation on every render.

const Header: React.FC = () => {
    const navItems = ['About', 'Skills', 'Experience', 'Projects', 'Contact'];
    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-sm border-b border-slate-800">
            <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <a href="#" className="text-xl font-bold text-amber-400 hover:text-green-400 transition-colors font-mono">NILANJAN_PAUL.EXE</a>
                    <div className="hidden md:flex space-x-4">
                        {navItems.map(item => (
                            <a key={item} href={`#${item.toLowerCase()}`} className="px-3 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-green-400 rounded-md transition-all font-mono">
                                {`> ${item}`}
                            </a>
                        ))}
                    </div>
                </div>
            </nav>
        </header>
    );
};

const Section: React.FC<{ id: string; title: string; children: React.ReactNode }> = ({ id, title, children }) => {
    const [ref, isVisible] = useOnScreen<HTMLDivElement>({ threshold: 0.1 });
    return (
        <section ref={ref} id={id} className={`container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 transition-opacity duration-1000 scroll-mt-16 ${isVisible ? 'opacity-100' : 'opacity-0 transform-none' } ${!isVisible ? 'opacity-0 translate-y-5' : ''}`}>
            <h2 className="text-3xl md:text-4xl font-bold text-green-400 mb-2 relative inline-block">
                {title}
                <span className="absolute -bottom-1 left-0 w-full h-1 bg-green-400/50"></span>
            </h2>
             <p className="text-amber-400 mb-12 font-mono text-sm">{`// ${title.replace(/\s/g, '_').toUpperCase()}_SECTION`}</p>
            {children}
        </section>
    );
};

const Hero: React.FC = () => {
    const [typedTagline, setTypedTagline] = useState('');
    const { name, tagline } = PROFILE_DATA;

    useEffect(() => {
        setTypedTagline('');
        let i = 0;
        const typingInterval = setInterval(() => {
            if (i < tagline.length) {
                setTypedTagline(prev => prev + tagline.charAt(i));
                i++;
            } else {
                clearInterval(typingInterval);
            }
        }, 50);
        return () => clearInterval(typingInterval);
    }, [tagline]);

    return (
        <div className="min-h-screen flex items-center justify-center text-center relative px-4 overflow-hidden">
             <div className="absolute inset-0 flex items-center justify-center opacity-10">
                <div className="w-64 h-64 md:w-96 md:h-96 rounded-full border-2 border-green-500 animate-ping"></div>
                <div className="absolute w-80 h-80 md:w-[28rem] md:h-[28rem] rounded-full border border-amber-500 animate-ping" style={{animationDelay: '0.5s'}}></div>
            </div>
            <div className="z-10">
                <h1 className="text-5xl md:text-7xl font-bold text-slate-100 tracking-wider mb-4 text-glow">{name}</h1>
                <p className="text-lg md:text-xl font-mono text-green-400 h-7">
                    {typedTagline}
                    <span className="cursor-blink">_</span>
                </p>
            </div>
        </div>
    );
};

const About: React.FC = () => (
    <Section id="about" title="About Me">
        <p className="max-w-3xl mx-auto text-lg text-slate-300 leading-relaxed text-center">
            {PROFILE_DATA.about}
        </p>
    </Section>
);

const Skills: React.FC = () => (
    <Section id="skills" title="Toolbox & Skills">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SKILLS_DATA.map((category) => (
                <div key={category.category} className="bg-slate-900/50 border border-slate-800 p-6 rounded-lg backdrop-blur-sm">
                    <h3 className="text-xl font-bold text-amber-400 mb-4">{category.category}</h3>
                    <ul className="space-y-3">
                        {category.skills.map(skill => (
                            <li key={skill.name} className="flex items-center group">
                                <div className="relative overflow-hidden mr-3">
                                  {skill.icon}
                                  <div className="scanline-effect"></div>
                                </div>
                                <span className="text-slate-300 font-mono group-hover:text-green-400 transition-colors">{skill.name}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    </Section>
);

const Experience: React.FC = () => (
    <Section id="experience" title="Experience & Education">
        <div className="relative border-l-2 border-slate-700 ml-4 md:ml-0">
            {EXPERIENCE_DATA.map((item, index) => (
                <div key={index} className="mb-10 ml-8">
                    <span className="absolute flex items-center justify-center w-6 h-6 bg-green-900 rounded-full -left-3.5 ring-8 ring-slate-950">
                         <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                    </span>
                    <h3 className="flex items-center mb-1 text-xl font-semibold text-slate-100">{item.role}</h3>
                    <p className="text-amber-400 font-medium">{item.company}</p>
                    <time className="block mb-2 text-sm font-normal leading-none text-slate-500">{item.duration} &bull; {item.location}</time>
                    <ul className="list-disc list-inside mt-2 space-y-1 text-slate-400">
                      {item.description.map((point, i) => <li key={i}>{point}</li>)}
                    </ul>
                </div>
            ))}
        </div>
    </Section>
);

const Projects: React.FC = () => (
    <Section id="projects" title="Projects & Achievements">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS_DATA.map((project) => (
                <div key={project.name} className="group bg-slate-900 border-2 border-slate-800 rounded-lg overflow-hidden transition-all hover:border-green-400 hover:shadow-2xl hover:shadow-green-500/10 hover:-translate-y-2">
                    <div className="p-6">
                        <h3 className="text-2xl font-bold text-amber-400 mb-2">{project.name}</h3>
                        <div className="flex flex-wrap gap-2 mb-4">
                            {project.tech.map(t => <span key={t} className="text-xs font-mono bg-slate-800 text-green-400 px-2 py-1 rounded">{t}</span>)}
                        </div>
                        <ul className="list-disc list-inside text-slate-400 space-y-2 mb-4">
                          {project.description.map((desc, i) => <li key={i}>{desc}</li>)}
                        </ul>
                         {project.link !== '#' && (
                            <a href={project.link} target="_blank" rel="noopener noreferrer" 
                               className="inline-block font-mono text-green-400 border border-green-400 px-4 py-2 rounded transition-all group-hover:bg-green-400 group-hover:text-slate-950">
                                View Source &gt;
                            </a>
                        )}
                    </div>
                </div>
            ))}
        </div>
    </Section>
);

const Contact: React.FC = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate a network request
        setTimeout(() => {
            console.log('Form Submitted:', formData);
            setIsSubmitting(false);
            setIsSubmitted(true);
            setFormData({ name: '', email: '', message: '' });
        }, 1500);
    };

    if (isSubmitted) {
        return (
             <Section id="contact" title="Connect">
                <div className="text-center max-w-2xl mx-auto font-mono bg-slate-900 border-2 border-green-400 p-8 rounded-lg">
                    <p className="text-green-400 text-lg">
                        &gt; Message received. Thank you!
                    </p>
                    <p className="text-slate-300 mt-2">
                        &gt; I will get back to you shortly.
                    </p>
                    <button onClick={() => setIsSubmitted(false)} className="mt-6 font-mono text-amber-400 border border-amber-400 px-4 py-2 rounded transition-all hover:bg-amber-400 hover:text-slate-950">
                        Send Another Message
                    </button>
                </div>
            </Section>
        )
    }

    return (
        <Section id="contact" title="Connect">
            <div className="max-w-3xl mx-auto">
                <p className="text-lg text-slate-300 mb-8 text-center">
                    I'm always open to discussing new projects, creative ideas, or opportunities to collaborate. Feel free to reach out.
                </p>
                <form onSubmit={handleSubmit} className="font-mono bg-slate-900 border-2 border-slate-800 p-6 rounded-lg text-left w-full space-y-4">
                    <div className="flex flex-wrap items-center terminal-line">
                        <label htmlFor="name" className="text-green-400 mr-2 shrink-0">&gt; Name:</label>
                        <div className="relative flex-grow">
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="bg-transparent border-none focus:outline-none w-full text-slate-300"
                                required
                                autoComplete="off"
                            />
                            <span className="fake-cursor absolute -right-1 top-0 h-full text-slate-300">_</span>
                        </div>
                    </div>
                    <div className="flex flex-wrap items-center terminal-line">
                        <label htmlFor="email" className="text-green-400 mr-2 shrink-0">&gt; Email:</label>
                        <div className="relative flex-grow">
                             <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="bg-transparent border-none focus:outline-none w-full text-slate-300"
                                required
                                autoComplete="off"
                            />
                            <span className="fake-cursor absolute -right-1 top-0 h-full text-slate-300">_</span>
                        </div>
                    </div>
                     <div className="flex flex-wrap items-start terminal-line">
                        <label htmlFor="message" className="text-green-400 mr-2 shrink-0 mt-1">&gt; Message:</label>
                        <div className="relative flex-grow">
                             <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                className="bg-transparent border-none focus:outline-none w-full h-24 resize-none text-slate-300"
                                required
                            />
                            <span className="fake-cursor absolute -right-1 top-1 h-5 text-slate-300">_</span>
                        </div>
                    </div>
                     <div className="flex items-center space-x-6">
                         <button type="submit" disabled={isSubmitting} className="font-mono text-green-400 border border-green-400 px-4 py-2 rounded transition-all hover:bg-green-400 hover:text-slate-950 disabled:opacity-50 disabled:cursor-wait">
                            {isSubmitting ? 'Sending...' : 'Execute >'}
                        </button>
                        <div className="flex justify-center space-x-4">
                            <a href={PROFILE_DATA.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-amber-400 transition-colors" aria-label="LinkedIn">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                            </a>
                            <a href={PROFILE_DATA.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-amber-400 transition-colors" aria-label="GitHub">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                            </a>
                        </div>
                    </div>
                </form>
            </div>
        </Section>
    );
};


function App() {
  return (
    <div className="bg-slate-950 font-sans text-slate-400">
      <BackgroundParticles />
      <Header />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
       <footer className="text-center py-8 border-t border-slate-800">
            <p className="text-sm text-slate-500 font-mono">&copy; 2024 Nilanjan Paul. All rights reserved.</p>
        </footer>
    </div>
  );
}

export default App;