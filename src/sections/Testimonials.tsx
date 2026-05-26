import { useState, useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  text: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'CEO',
    company: 'TechStart Inc.',
    avatar: '/images/avatar-1.jpg',
    rating: 5,
    text: 'Alex is an exceptional developer who transformed our vision into reality. The attention to detail and commitment to quality exceeded our expectations. Our platform performance improved by 200% after the redesign.',
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Product Manager',
    company: 'Digital Ventures',
    avatar: '/images/avatar-2.jpg',
    rating: 5,
    text: 'Working with Alex was a game-changer for our startup. The UI/UX design skills combined with technical expertise delivered a product that our users love. Highly recommend for any complex project.',
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Design Director',
    company: 'Creative Studio',
    avatar: '/images/avatar-3.jpg',
    rating: 5,
    text: 'Alex brings a unique blend of design sensibility and technical prowess. The mobile app developed for our client won multiple awards and significantly boosted their user engagement metrics.',
  },
];

export default function Testimonials() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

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

  const goToPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  // Drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX - (carouselRef.current?.offsetLeft || 0));
    setScrollLeft(carouselRef.current?.scrollLeft || 0);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - (carouselRef.current?.offsetLeft || 0);
    const walk = (x - startX) * 0.5;
    if (carouselRef.current) {
      carouselRef.current.scrollLeft = scrollLeft - walk;
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative w-full section-padding overflow-hidden"
      style={{ background: '#290D7A' }}
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-[#6366F1]/10 blur-[150px] pointer-events-none" />

      <div className="container-main relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-sm font-semibold text-[#06B6D4] tracking-wider uppercase">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 gradient-text">Client Feedback</h2>
          <p className="mt-4 text-white/60 max-w-xl mx-auto">
            What clients and colleagues say about working with me.
          </p>
        </div>

        {/* Carousel */}
        <div
          className={`relative transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mb-8">
            <button
              onClick={goToPrev}
              className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-white/70 hover:text-white hover:bg-[#6366F1]/20 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={goToNext}
              className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-white/70 hover:text-white hover:bg-[#6366F1]/20 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Cards Container */}
          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto pb-4 cursor-grab active:cursor-grabbing scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`flex-shrink-0 w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] glass-card p-8 transition-all duration-500 select-none ${
                  index === activeIndex ? 'scale-100 opacity-100' : 'scale-95 opacity-70'
                }`}
                style={{
                  boxShadow: '0px 20px 50px rgba(0, 0, 0, 0.3)',
                }}
              >
                {/* Quote Icon */}
                <div className="w-12 h-12 rounded-xl bg-[#6366F1]/20 flex items-center justify-center mb-6">
                  <Quote className="w-6 h-6 text-[#6366F1]" />
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < testimonial.rating
                          ? 'text-yellow-400 fill-yellow-400'
                          : 'text-white/20'
                      }`}
                    />
                  ))}
                </div>

                {/* Text */}
                <p className="text-white/80 text-base leading-relaxed mb-6 italic">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-[#6366F1]/30"
                  />
                  <div>
                    <h4 className="text-base font-bold text-white">{testimonial.name}</h4>
                    <p className="text-sm text-white/50">
                      {testimonial.role} at {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? 'w-8 bg-[#6366F1]'
                    : 'bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
