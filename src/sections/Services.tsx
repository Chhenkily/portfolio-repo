import { useState, useEffect, useRef } from 'react';
import { Globe, Smartphone, Palette, Server, Database, MessageSquare, ArrowRight } from 'lucide-react';

interface Service {
  icon: React.ElementType;
  title: string;
  description: string;
  features: string[];
}

const services: Service[] = [
  {
    icon: Globe,
    title: 'Web Development',
    description: 'Building fast, responsive, and scalable web applications using modern frameworks and best practices.',
    features: ['React & Next.js', 'TypeScript', 'REST & GraphQL APIs', 'Performance Optimization'],
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'Creating native and cross-platform mobile applications that deliver exceptional user experiences.',
    features: ['React Native', 'Flutter', 'iOS & Android', 'App Store Deployment'],
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Designing intuitive interfaces and delightful user experiences that drive engagement and conversion.',
    features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
  },
  {
    icon: Server,
    title: 'API Development',
    description: 'Architecting robust APIs and backend systems that power scalable applications.',
    features: ['RESTful APIs', 'GraphQL', 'Microservices', 'API Documentation'],
  },
  {
    icon: Database,
    title: 'Database Design',
    description: 'Designing efficient database schemas and optimizing data storage for performance.',
    features: ['Schema Design', 'Query Optimization', 'Data Migration', 'NoSQL & SQL'],
  },
  {
    icon: MessageSquare,
    title: 'Tech Consulting',
    description: 'Providing expert guidance on technology choices, architecture decisions, and team processes.',
    features: ['Architecture Review', 'Tech Stack Selection', 'Code Audits', 'Team Training'],
  },
];

export default function Services() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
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
    if (!isVisible || !sectionRef.current) return;

    const gsapModule = import('gsap');
    const scrollTriggerModule = import('gsap/ScrollTrigger');

    Promise.all([gsapModule, scrollTriggerModule]).then(([gsap, { ScrollTrigger }]) => {
      gsap.gsap.registerPlugin(ScrollTrigger);
      gsap.gsap.fromTo(
        '.hue-grid',
        { filter: 'hue-rotate(0deg)' },
        {
          filter: 'hue-rotate(100deg)',
          scrollTrigger: {
            trigger: '.services-section',
            scrub: true,
          },
        }
      );
    });
  }, [isVisible]);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="services-section relative w-full section-padding overflow-hidden"
    >
      {/* Animated Hue Grid Background */}
      <div className="hue-grid" />

      <div className="container-main relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-sm font-semibold text-[#06B6D4] tracking-wider uppercase">What I do</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 gradient-text">My Services</h2>
          <p className="mt-4 text-white/60 max-w-xl mx-auto">
            Comprehensive development and design services tailored to bring your vision to life.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`group glass-card p-6 cursor-pointer transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              } ${hoveredIndex === index ? 'border-[#6366F1]/40 bg-white/[0.08] scale-[1.02]' : ''}`}
              style={{
                transitionDelay: `${300 + index * 100}ms`,
                boxShadow: hoveredIndex === index ? '0px 10px 40px rgba(104, 37, 245, 0.3)' : 'none',
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300 ${
                hoveredIndex === index
                  ? 'bg-gradient-to-br from-[#6366F1] to-[#06B6D4] shadow-lg shadow-[#6366F1]/30'
                  : 'bg-[#6366F1]/20'
              }`}>
                <service.icon className={`w-7 h-7 transition-colors duration-300 ${
                  hoveredIndex === index ? 'text-white' : 'text-[#6366F1]'
                }`} />
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#06B6D4] transition-colors">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-white/60 text-sm leading-relaxed mb-4">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-5">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-xs text-white/50">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6366F1]" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="flex items-center gap-2 text-sm font-semibold text-[#6366F1] group-hover:text-[#06B6D4] transition-colors">
                <span>Learn More</span>
                <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${
                  hoveredIndex === index ? 'translate-x-1' : ''
                }`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
