import { Github, Linkedin, Facebook, Send, Heart, ArrowUp, Code2 } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Services', href: '#services' },
];

const socialLinks = [
  { icon: Github, href: 'https://github.com', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
  { icon: Send, href: 'https://telegram.org', label: 'Telegram' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full bg-[#0A001A] pt-16 pb-8 overflow-hidden">
      {/* Top gradient border */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#6366F1]/50 to-transparent" />

      <div className="container-main relative z-10">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <a href="#home" className="text-2xl font-bold gradient-text tracking-tight inline-block mb-4">
              Alex Morgan
            </a>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Innovative Software Developer & UI/UX Designer crafting digital experiences that make a difference.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg glass-card flex items-center justify-center text-white/50 hover:text-[#06B6D4] hover:border-[#6366F1]/30 transition-all duration-300"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Quick Links</h3>
            <nav className="grid grid-cols-2 gap-2">
              {quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                  className="text-sm text-white/50 hover:text-[#06B6D4] transition-colors py-1"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Contact</h3>
            <div className="space-y-3">
              <p className="text-sm text-white/50">alex.morgan@example.com</p>
              <p className="text-sm text-white/50">+1 (555) 123-4567</p>
              <p className="text-sm text-white/50">San Francisco, CA</p>
            </div>
            <button
              onClick={() => scrollToSection('#contact')}
              className="mt-6 px-6 py-2.5 text-sm font-semibold rounded-full glow-btn text-white inline-flex items-center gap-2"
            >
              <Code2 className="w-4 h-4" />
              Hire Me
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/10 mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40 flex items-center gap-1">
            &copy; {new Date().getFullYear()} Alex Morgan. Made with
            <Heart className="w-4 h-4 text-[#6366F1] fill-[#6366F1]" />
            All rights reserved.
          </p>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-sm text-white/50 hover:text-[#06B6D4] transition-colors"
          >
            <span>Back to top</span>
            <div className="w-8 h-8 rounded-full glass-card flex items-center justify-center group-hover:bg-[#6366F1]/20 transition-all">
              <ArrowUp className="w-4 h-4" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
