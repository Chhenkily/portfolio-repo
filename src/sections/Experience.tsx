import { useState, useEffect, useRef } from 'react';
import { Briefcase, Calendar, MapPin, Award, ChevronRight, Star } from 'lucide-react';

interface Experience {
  id: number;
  role: string;
  company: string;
  location: string;
  date: string;
  type: string;
  description: string[];
  tech: string[];
}

const experiences: Experience[] = [
  {
    id: 1,
    role: 'Senior Frontend Developer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    date: '2022 - Present',
    type: 'Full-time',
    description: [
      'Led the development of a React-based SaaS platform serving 100K+ users',
      'Architected and implemented a design system used across 12 product teams',
      'Improved application performance by 40% through code splitting and lazy loading',
      'Mentored 5 junior developers and conducted weekly code review sessions',
    ],
    tech: ['React', 'TypeScript', 'Next.js', 'GraphQL'],
  },
  {
    id: 2,
    role: 'Full Stack Developer',
    company: 'Digital Solutions Ltd.',
    location: 'New York, NY',
    date: '2020 - 2022',
    type: 'Full-time',
    description: [
      'Built RESTful APIs and microservices handling 1M+ daily requests',
      'Developed real-time collaboration features using WebSockets',
      'Implemented CI/CD pipelines reducing deployment time by 60%',
      'Collaborated with UX team to redesign the core product interface',
    ],
    tech: ['Node.js', 'Python', 'PostgreSQL', 'Docker'],
  },
  {
    id: 3,
    role: 'UI/UX Designer & Developer',
    company: 'Creative Agency Co.',
    location: 'Los Angeles, CA',
    date: '2019 - 2020',
    type: 'Full-time',
    description: [
      'Designed and developed responsive websites for 20+ clients',
      'Created interactive prototypes and design systems in Figma',
      'Won the agency\'s "Best Design" award for an e-commerce project',
      'Conducted user research and usability testing sessions',
    ],
    tech: ['Figma', 'React', 'Tailwind', 'Adobe XD'],
  },
  {
    id: 4,
    role: 'Junior Web Developer',
    company: 'StartUp Hub',
    location: 'Austin, TX',
    date: '2018 - 2019',
    type: 'Internship',
    description: [
      'Developed and maintained client websites using modern frameworks',
      'Assisted in building the company\'s first mobile application',
      'Learned agile development practices and version control workflows',
      'Contributed to open-source projects during hackathons',
    ],
    tech: ['JavaScript', 'HTML/CSS', 'Vue.js', 'Git'],
  },
];

const certifications = [
  { name: 'AWS Certified Solutions Architect', year: '2023' },
  { name: 'Google UX Design Professional', year: '2022' },
  { name: 'Meta Frontend Developer Certificate', year: '2021' },
];

export default function Experience() {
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

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative w-full section-padding bg-[#140033] overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full bg-[#06B6D4]/5 blur-[150px] pointer-events-none" />

      <div className="container-main relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-sm font-semibold text-[#06B6D4] tracking-wider uppercase">My journey</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 gradient-text">Professional Experience</h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Timeline */}
          <div className="lg:col-span-2">
            <div className="relative">
              {/* Center Line */}
              <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#06B6D4] via-[#6366F1] to-[#06B6D4]/30" />

              {/* Experience Items */}
              <div className="space-y-10">
                {experiences.map((exp, index) => (
                  <div
                    key={exp.id}
                    className={`relative pl-14 md:pl-20 transition-all duration-700 ${
                      isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                    }`}
                    style={{ transitionDelay: `${300 + index * 200}ms` }}
                  >
                    {/* Timeline Node */}
                    <div className="absolute left-2 md:left-6 top-0 w-5 h-5 rounded-full bg-[#140033] border-2 border-[#06B6D4] shadow-[0_0_15px_rgba(6,182,212,0.5)]" />

                    {/* Content Card */}
                    <div className="glass-card p-6 group hover:border-[#6366F1]/30 transition-all duration-300">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-[#6366F1]/20 text-[#6366F1]">
                          {exp.type}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-white/50">
                          <Calendar className="w-3 h-3" />
                          {exp.date}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-white mb-1">{exp.role}</h3>
                      <div className="flex items-center gap-2 text-[#06B6D4] mb-4">
                        <Briefcase className="w-4 h-4" />
                        <span className="text-sm font-semibold">{exp.company}</span>
                        <span className="text-white/30">|</span>
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm text-white/50">{exp.location}</span>
                      </div>

                      <ul className="space-y-2 mb-4">
                        {exp.description.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-white/60">
                            <ChevronRight className="w-4 h-4 text-[#6366F1] mt-0.5 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2">
                        {exp.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 text-xs font-medium rounded-full bg-white/5 text-white/60 border border-white/10"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar - Certifications & Achievements */}
          <div className="space-y-8">
            {/* Certifications */}
            <div
              className={`glass-card p-6 transition-all duration-700 delay-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#6366F1]/20 flex items-center justify-center">
                  <Award className="w-5 h-5 text-[#6366F1]" />
                </div>
                <h3 className="text-lg font-bold text-white">Certifications</h3>
              </div>
              <div className="space-y-4">
                {certifications.map((cert) => (
                  <div
                    key={cert.name}
                    className="flex items-start gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#06B6D4]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Award className="w-4 h-4 text-[#06B6D4]" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{cert.name}</p>
                      <p className="text-xs text-white/50">{cert.year}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div
              className={`glass-card p-6 transition-all duration-700 delay-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#00FF85]/20 flex items-center justify-center">
                  <Star className="w-5 h-5 text-[#00FF85]" />
                </div>
                <h3 className="text-lg font-bold text-white">Key Achievements</h3>
              </div>
              <div className="space-y-3">
                {[
                  'Led a team of 8 developers to launch a product in 3 months',
                  'Reduced application load time by 65% through optimization',
                  'Open source contributor with 2K+ GitHub stars',
                  'Speaker at ReactConf 2023 and JSNation',
                ].map((achievement, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#6366F1]/20 flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold text-[#6366F1]">
                      {i + 1}
                    </span>
                    <p className="text-sm text-white/70">{achievement}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
