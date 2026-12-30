import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Desktop nav link style (kept as the original design).
const navLinkClass =
  'text-foreground/70 hover:text-primary font-bold text-xs uppercase tracking-widest transition-all duration-300 px-3 xl:px-4 py-1 rounded-lg hover:bg-primary/5';

// Mock Tests is the one filled button in the menu.
const navButtonClass =
  'inline-flex items-center shrink-0 bg-[#043e3a] text-white font-bold uppercase tracking-widest whitespace-nowrap text-xs px-4 lg:px-3 xl:px-4 py-2 rounded-lg transition-all duration-300 hover:bg-[#0a5f59] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    if (window.location.pathname !== '/') {
      navigate(`/#${sectionId}`);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setMobileMenuOpen(false);
  };

  const navItems = [
    { label: 'Study Material', path: '/login' },
    { label: 'Courses', action: () => scrollToSection('courses') },
    { label: 'Testimonials', action: () => scrollToSection('success-stories') },
    { label: 'Team', action: () => scrollToSection('team') },
    { label: 'Contact Us', path: '/contact' },
    { label: 'Book a Free Demo', path: '/demo' },
    { label: 'Mock Tests', href: '/mock-tests.html' },
  ];

  return (
    <header className={`dynamic-island ${scrolled ? 'w-[95%] md:w-[85%] scale-[0.98]' : 'w-[90%] md:w-[80%]'} border border-border/50 bg-card/60 backdrop-blur-2xl transition-all duration-700`}>
      <div className="container mx-auto flex items-center justify-between h-11 md:h-12 px-4">
        <Link to="/" className="flex items-center gap-2.5 group">
          <img
            src="/images/logo-badge.webp"
            alt="Let's Study MS - School of Mathematics Logo"
            width="34"
            height="34"
            className="h-8 w-8 md:h-[34px] md:w-[34px] rounded-full ring-2 ring-gold/40 group-hover:ring-gold shadow-sm transition-all duration-500 group-hover:rotate-[8deg]"
          />
          <span className="hidden sm:flex flex-col leading-none">
            <span className="font-display font-bold text-sm md:text-[15px] text-primary tracking-wide">LET'S STUDY</span>
            <span className="font-accent italic text-[10px] md:text-[11px] text-gold mt-0.5">School of Mathematics</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center">
          {navItems.map((item, index) => (
            <React.Fragment key={index}>
              {item.href ? (
                <a href={item.href} className={`${navButtonClass} ml-1 xl:ml-2`}>
                  {item.label}
                </a>
              ) : item.path ? (
                <Link
                  to={item.path}
                  className={navLinkClass}
                >
                  {item.label}
                </Link>
              ) : (
                <button
                  onClick={item.action}
                  className={navLinkClass}
                >
                  {item.label}
                </button>
              )}
            </React.Fragment>
          ))}
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <a href="/mock-tests.html" className={navButtonClass}>
            Mock Tests
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2.5 hover:bg-primary/10 rounded-full transition-all active:scale-90 focus:outline-none"
          >
            {mobileMenuOpen ? <X size={20} className="text-primary" /> : <Menu size={20} className="text-foreground" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            className="lg:hidden p-4 space-y-1 bg-transparent border-t border-border/20"
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {/* Links with an href (Mock Tests) already show as a button beside the menu icon. */}
            {navItems.filter((item) => !item.href).map((item, index) => (
              <div 
                key={index} 
                className="relative"
                onMouseEnter={() => setHoveredIndex(index)}
              >
                {hoveredIndex === index && (
                  <motion.div
                    layoutId="mobile-hover"
                    className="absolute inset-0 bg-primary/10 rounded-xl"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                
                {item.path ? (
                  <Link
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`relative z-10 block py-3 px-5 transition-colors duration-300 font-black uppercase text-xs tracking-[0.2em] text-center ${hoveredIndex === index ? 'text-primary' : 'text-foreground/80'}`}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <button
                    onClick={item.action}
                    className={`relative z-10 block w-full text-center py-3 px-5 transition-colors duration-300 font-black uppercase text-xs tracking-[0.2em] ${hoveredIndex === index ? 'text-primary' : 'text-foreground/80'}`}
                  >
                    {item.label}
                  </button>
                )}
              </div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>

  );
};

export default Header;
