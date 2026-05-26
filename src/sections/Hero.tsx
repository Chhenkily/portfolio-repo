import { useState, useEffect } from 'react';
import { Github, Linkedin, Facebook, Send, ArrowDown, Eye, Mail } from 'lucide-react';
import ParticleBackground from '@/components/ParticleBackground';

const typingTexts = [
  'Software Developer',
  'UI/UX Designer',
  'Full Stack Engineer',
  'Mobile App Developer',
];

const socialLinks = [
  { icon: Github, href: 'https://github.com', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
  { icon: Send, href: 'https://telegram.org', label: 'Telegram' },
];

export default function Hero() {
  const [displayText, setDisplayText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Typing animation
  useEffect(() => {
    const currentText = typingTexts[textIndex];
    const typeSpeed = isDeleting ? 50 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentText.substring(0, displayText.length + 1));
        if (displayText.length + 1 === currentText.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(currentText.substring(0, displayText.length - 1));
        if (displayText.length - 1 === 0) {
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % typingTexts.length);
        }
      }
    }, typeSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, textIndex]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
      {/* Particle Background */}
      <ParticleBackground />

      {/* Radial gradient overlay for text readability */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background: 'radial-gradient(circle at center, rgba(20,0,51,0.4) 0%, rgba(20,0,51,0.8) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 container-main text-center">
        {/* Greeting badge */}
        <div
          className={`inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full glass-card text-sm text-[#06B6D4] transition-all duration-1000 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-[#00FF85] animate-pulse" />
          Available for new projects
        </div>

        {/* Main heading */}
        <h1
          className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight tracking-tight mb-4 transition-all duration-1000 delay-200 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-white">Innovative </span>
          <br className="sm:hidden" />
          <span className="gradient-text">Software Developer</span>
          <br />
          <span className="text-white">& UI/UX Designer</span>
        </h1>

        {/* Typing animation subtitle */}
        <div
          className={`h-8 mb-6 transition-all duration-1000 delay-400 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-xl md:text-2xl font-semibold text-[#06B6D4]">
            {displayText}
            <span className="inline-block w-[3px] h-6 bg-[#06B6D4] ml-1 animate-pulse" />
          </span>
        </div>

        {/* Description */}
        <p
          className={`max-w-2xl mx-auto text-base md:text-lg text-white/70 mb-10 leading-relaxed transition-all duration-1000 delay-500 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          Crafting immersive digital experiences through code and design. Passionate about building scalable web & mobile applications and intuitive user interfaces that make a difference.
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 transition-all duration-1000 delay-600 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <button
            onClick={() => scrollToSection('projects')}
            className="flex items-center gap-2 px-8 py-4 text-base font-semibold rounded-full glow-btn text-white"
          >
            <Eye className="w-5 h-5" />
            View Projects
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="flex items-center gap-2 px-8 py-4 text-base font-semibold rounded-full glass-card-hover text-white/90 hover:text-white"
          >
            <Mail className="w-5 h-5" />
            Contact Me
          </button>
        </div>

        {/* Social Links */}
        <div
          className={`flex items-center justify-center gap-4 transition-all duration-1000 delay-700 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="w-12 h-12 flex items-center justify-center rounded-xl glass-card-hover text-white/70 hover:text-[#06B6D4] transition-all duration-300"
            >
              <social.icon className="w-5 h-5" />
            </a>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/40">
        <span className="text-xs font-medium tracking-wider uppercase">Scroll</span>
        <ArrowDown className="w-5 h-5 animate-bounce" />
      </div>
    </section>
  );
}
