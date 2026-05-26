import { useState, useEffect, useRef } from 'react';

interface Skill {
  name: string;
  level: number;
  icon: string;
}

interface SkillCategory {
  name: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    name: 'Frontend',
    skills: [
      { name: 'React', level: 95, icon: '⚛' },
      { name: 'TypeScript', level: 90, icon: '𝕋' },
      { name: 'Next.js', level: 88, icon: '▲' },
      { name: 'Tailwind CSS', level: 92, icon: '🌊' },
      { name: 'Vue.js', level: 80, icon: '𝕍' },
      { name: 'HTML5/CSS3', level: 98, icon: '🎨' },
    ],
  },
  {
    name: 'Backend',
    skills: [
      { name: 'Node.js', level: 90, icon: '⬢' },
      { name: 'Express.js', level: 88, icon: '𝕖' },
      { name: 'Python', level: 82, icon: '🐍' },
      { name: 'GraphQL', level: 78, icon: '◈' },
      { name: 'REST APIs', level: 95, icon: '🔗' },
      { name: 'Microservices', level: 75, icon: '🔧' },
    ],
  },
  {
    name: 'Mobile',
    skills: [
      { name: 'React Native', level: 88, icon: '📱' },
      { name: 'Flutter', level: 75, icon: '🦋' },
      { name: 'Swift', level: 70, icon: '🍎' },
      { name: 'Kotlin', level: 72, icon: '🤖' },
      { name: 'iOS', level: 70, icon: '📲' },
      { name: 'Android', level: 73, icon: '📟' },
    ],
  },
  {
    name: 'Database',
    skills: [
      { name: 'PostgreSQL', level: 88, icon: '🐘' },
      { name: 'MongoDB', level: 85, icon: '🍃' },
      { name: 'Redis', level: 80, icon: '🔴' },
      { name: 'MySQL', level: 85, icon: '🗄' },
      { name: 'Firebase', level: 82, icon: '🔥' },
      { name: 'Prisma', level: 78, icon: '◆' },
    ],
  },
  {
    name: 'UI/UX',
    skills: [
      { name: 'Figma', level: 95, icon: '🎭' },
      { name: 'Adobe XD', level: 85, icon: '✕' },
      { name: 'Sketch', level: 80, icon: '✎' },
      { name: 'Prototyping', level: 90, icon: '🔄' },
      { name: 'Wireframing', level: 92, icon: '📐' },
      { name: 'User Research', level: 78, icon: '🔍' },
    ],
  },
  {
    name: 'Tools',
    skills: [
      { name: 'Git/GitHub', level: 95, icon: '🔀' },
      { name: 'Docker', level: 82, icon: '🐳' },
      { name: 'AWS', level: 78, icon: '☁' },
      { name: 'Vercel', level: 90, icon: '▲' },
      { name: 'Jest', level: 85, icon: '🃏' },
      { name: 'CI/CD', level: 80, icon: '🔄' },
    ],
  },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [animatedSkills, setAnimatedSkills] = useState<Set<string>>(new Set());
  const [isTransitioning, setIsTransitioning] = useState(false);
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

  useEffect(() => {
    if (isVisible) {
      const currentSkills = skillCategories[activeCategory].skills;
      currentSkills.forEach((skill, i) => {
        setTimeout(() => {
          setAnimatedSkills(prev => new Set(prev).add(`${activeCategory}-${skill.name}`));
        }, i * 100);
      });
    }
  }, [activeCategory, isVisible]);

  const handleCategoryChange = (index: number) => {
    if (index === activeCategory) return;
    setIsTransitioning(true);
    setAnimatedSkills(new Set());
    setTimeout(() => {
      setActiveCategory(index);
      setIsTransitioning(false);
    }, 300);
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative w-full section-padding overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #140033 0%, #290D7A 30%, #290D7A 70%, #140033 100%)',
      }}
    >
      <div className="container-main relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-sm font-semibold text-[#06B6D4] tracking-wider uppercase">My expertise</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 gradient-text">Technical Skills</h2>
          <p className="mt-4 text-white/60 max-w-xl mx-auto">
            A comprehensive toolkit built through years of hands-on development experience across multiple domains.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          className={`flex flex-wrap justify-center gap-2 mb-12 transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {skillCategories.map((cat, index) => (
            <button
              key={cat.name}
              onClick={() => handleCategoryChange(index)}
              className={`px-5 py-2.5 text-sm font-semibold rounded-full transition-all duration-300 ${
                activeCategory === index
                  ? 'bg-[#6366F1] text-white shadow-lg shadow-[#6366F1]/30'
                  : 'glass-card-hover text-white/70 hover:text-white'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 transition-all duration-300 ${
            isTransitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
          }`}
        >
          {skillCategories[activeCategory].skills.map((skill) => (
            <div
              key={skill.name}
              className="glass-card p-5 group hover:border-[#6366F1]/30 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#6366F1]/20 flex items-center justify-center text-lg">
                    {skill.icon}
                  </div>
                  <h4 className="text-base font-semibold text-white">{skill.name}</h4>
                </div>
                <span className="text-sm font-bold text-[#06B6D4]">{skill.level}%</span>
              </div>
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#6366F1] to-[#06B6D4] progress-fill"
                  style={{
                    width: animatedSkills.has(`${activeCategory}-${skill.name}`) ? `${skill.level}%` : '0%',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
