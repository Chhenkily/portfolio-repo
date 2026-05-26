import { useEffect, useRef, useState } from 'react';
import { GraduationCap, Lightbulb, BookOpen, Calendar, MapPin, Mail, Briefcase } from 'lucide-react';

const personalInfo = [
  { icon: Calendar, label: 'Age', value: '28 Years' },
  { icon: MapPin, label: 'Location', value: 'San Francisco, CA' },
  { icon: Mail, label: 'Email', value: 'alex@example.com' },
  { icon: Briefcase, label: 'Experience', value: '5+ Years' },
];

const aboutCards = [
  {
    icon: GraduationCap,
    title: 'Education',
    description: 'B.S. in Computer Science from Stanford University with a minor in Design. Graduated with honors and continued learning through advanced certifications.',
  },
  {
    icon: Lightbulb,
    title: 'Problem Solver',
    description: 'Thrive on turning complex challenges into elegant solutions. Analytical thinker with a creative approach to software architecture and user experience design.',
  },
  {
    icon: BookOpen,
    title: 'Continuous Learner',
    description: 'Dedicated to staying at the forefront of technology. Regularly explore emerging frameworks, design patterns, and best practices to deliver cutting-edge solutions.',
  },
];

export default function About() {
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
      { threshold: 0.15 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full section-padding bg-[#140033] overflow-hidden"
    >
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#6366F1]/5 blur-[150px] pointer-events-none" />

      <div className="container-main relative z-10">
        {/* Section Title */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-sm font-semibold text-[#06B6D4] tracking-wider uppercase">Get to know me</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 gradient-text">About Me</h2>
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left Column - Text */}
          <div
            className={`lg:col-span-3 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
              I'm a passionate developer who loves creating{' '}
              <span className="gradient-text">digital experiences</span> that matter.
            </h3>
            <p className="text-white/70 text-base md:text-lg leading-relaxed mb-6">
              With over 5 years of professional experience, I've honed my skills across the full development stack. My journey began with a curiosity for how things work on the web, which evolved into a deep passion for crafting software that is both technically robust and beautifully designed.
            </p>
            <p className="text-white/70 text-base md:text-lg leading-relaxed mb-8">
              I specialize in building modern web applications using React, TypeScript, and Node.js, while also bringing a strong design sensibility to every project. I believe that great software is the intersection of clean code and thoughtful user experience. When I'm not coding, you'll find me exploring new design trends, contributing to open-source projects, or mentoring aspiring developers.
            </p>

            {/* Personal Info Grid */}
            <div className="grid grid-cols-2 gap-4">
              {personalInfo.map((item) => (
                <div
                  key={item.label}
                  className="glass-card p-4 flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#6366F1]/20 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-[#6366F1]" />
                  </div>
                  <div>
                    <p className="text-xs text-white/50">{item.label}</p>
                    <p className="text-sm font-semibold text-white">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Cards */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {aboutCards.map((card, index) => (
              <div
                key={card.title}
                className={`glass-card-hover p-6 transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${400 + index * 150}ms` }}
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6366F1]/20 to-[#06B6D4]/20 flex items-center justify-center mb-4">
                  <card.icon className="w-7 h-7 text-[#6366F1]" />
                </div>
                <h4 className="text-xl font-bold text-white mb-2">{card.title}</h4>
                <p className="text-white/60 text-sm leading-relaxed">{card.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Bar */}
        <div
          className={`mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 transition-all duration-700 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {[
            { number: '50+', label: 'Projects Completed' },
            { number: '30+', label: 'Happy Clients' },
            { number: '5+', label: 'Years Experience' },
            { number: '15+', label: 'Awards Won' },
          ].map((stat) => (
            <div key={stat.label} className="glass-card p-6 text-center">
              <p className="text-3xl md:text-4xl font-black gradient-text mb-1">{stat.number}</p>
              <p className="text-sm text-white/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
