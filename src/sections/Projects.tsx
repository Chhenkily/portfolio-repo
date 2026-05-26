import { useState, useEffect, useRef } from 'react';
import { Github, ExternalLink, ChevronRight } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tech: string[];
  github: string;
  live: string;
  category: string;
  featured: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A full-featured online shopping platform with real-time inventory, secure payments, and an intuitive admin dashboard for managing products and orders.',
    image: '/images/project-1.jpg',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    github: 'https://github.com',
    live: 'https://example.com',
    category: 'Web App',
    featured: true,
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'A collaborative project management tool with Kanban boards, real-time updates, team chat, and advanced analytics for tracking productivity.',
    image: '/images/project-2.jpg',
    tech: ['Next.js', 'TypeScript', 'MongoDB', 'Socket.io'],
    github: 'https://github.com',
    live: 'https://example.com',
    category: 'Web App',
    featured: true,
  },
  {
    id: 3,
    title: 'Portfolio Generator',
    description: 'An AI-powered tool that helps developers create stunning portfolios in minutes with customizable templates and automatic content generation.',
    image: '/images/project-3.jpg',
    tech: ['React', 'OpenAI', 'Tailwind', 'Vercel'],
    github: 'https://github.com',
    live: 'https://example.com',
    category: 'Tool',
    featured: true,
  },
  {
    id: 4,
    title: 'Social Media Dashboard',
    description: 'A comprehensive analytics dashboard for tracking social media performance across multiple platforms with AI-powered insights and recommendations.',
    image: '/images/project-4.jpg',
    tech: ['Vue.js', 'Python', 'Redis', 'D3.js'],
    github: 'https://github.com',
    live: 'https://example.com',
    category: 'Dashboard',
    featured: true,
  },
];

const categories = ['All', 'Web App', 'Mobile', 'Dashboard', 'Tool'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative w-full section-padding overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #140033 0%, #290D7A 100%)',
      }}
    >
      <div className="container-main relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-sm font-semibold text-[#06B6D4] tracking-wider uppercase">My work</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 gradient-text">Featured Projects</h2>
          <p className="mt-4 text-white/60 max-w-xl mx-auto">
            A selection of projects that showcase my expertise in building modern, scalable applications.
          </p>
        </div>

        {/* Filter Tabs */}
        <div
          className={`flex flex-wrap justify-center gap-2 mb-12 transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2.5 text-sm font-semibold rounded-full transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-[#6366F1] text-white shadow-lg shadow-[#6366F1]/30'
                  : 'glass-card-hover text-white/70 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className={`group glass-card overflow-hidden transition-all duration-700 hover:border-[#6366F1]/30 hover:shadow-xl hover:shadow-[#6366F1]/10 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${300 + index * 150}ms` }}
            >
              {/* Project Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#140033] via-[#140033]/50 to-transparent" />
                <div className="absolute top-4 right-4 flex gap-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg glass-card flex items-center justify-center text-white/80 hover:text-white hover:bg-[#6366F1]/30 transition-all"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg glass-card flex items-center justify-center text-white/80 hover:text-white hover:bg-[#6366F1]/30 transition-all"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#06B6D4] transition-colors">
                  {project.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 text-xs font-semibold rounded-full bg-[#6366F1]/20 text-[#6366F1] border border-[#6366F1]/20"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div
          className={`text-center mt-12 transition-all duration-700 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <button className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold rounded-full glass-card-hover text-white/90 hover:text-white group">
            View All Projects
            <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
}
