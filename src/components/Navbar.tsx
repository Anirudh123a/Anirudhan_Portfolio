import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sun, Moon, Award, Code, Briefcase, User, GraduationCap, Home, MessageSquare } from 'lucide-react';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_ITEMS = [
  { id: 'hero', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'skills', label: 'Skills', icon: Code },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: Award },
  { id: 'education', label: 'Credentials', icon: GraduationCap },
  { id: 'contact', label: 'Contact', icon: MessageSquare },
];

export default function Navbar({ isDark, onToggleTheme }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Background shading on scroll
      setScrolled(window.scrollY > 20);

      // Horizontal progress bar calculator
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }

      // Active Section highlighter
      const scrollPosition = window.scrollY + 120; // Offset for navbar height
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const offset = 80; // height of sticky header
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-950/70 dark:bg-slate-950/70 light:bg-white/75 backdrop-blur-md border-b border-slate-900/60 dark:border-slate-950/40 shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Name Logo */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, 'hero')}
          className="flex flex-col select-none group"
        >
          <span className="font-sans font-bold text-lg tracking-wider text-slate-100 dark:text-slate-100 dark:group-hover:text-blue-400 transition-colors">
            ANIRUDHAN.A
          </span>
          <span className="font-mono text-[9px] text-blue-500 tracking-widest uppercase">
            Frontend Architect
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          <ul className="flex items-center gap-1 bg-slate-900/40 dark:bg-slate-900/40 border border-slate-800/80 rounded-full px-3 py-1 backdrop-blur-sm">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`relative block px-3 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all ${
                      isActive
                        ? 'text-white font-semibold'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavBackground"
                        className="absolute inset-0 bg-blue-600/80 rounded-full z-[-1] shadow-[0_0_12px_rgba(59,130,246,0.5)]"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Theme Switcher Button */}
          <button
            onClick={onToggleTheme}
            id="theme-toggler-desktop"
            className="p-2 rounded-full border border-slate-800/80 hover:border-blue-500 bg-slate-900/50 hover:bg-slate-900 text-slate-300 hover:text-blue-400 transition-all cursor-pointer shadow-[0_0_10px_rgba(30,41,59,0.3)]"
            aria-label="Toggle theme mode"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </nav>

        {/* Mobile controls (Burger + Theme Switch) */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={onToggleTheme}
            id="theme-toggler-mobile"
            className="p-2 rounded-full border border-slate-800/80 bg-slate-900/50 text-slate-300 transition-all cursor-pointer"
            aria-label="Toggle theme mode"
          >
            {isDark ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            id="mobile-drawer-toggle"
            className="p-2 rounded-full border border-slate-800 bg-slate-900/40 text-slate-100 hover:text-blue-400 transition-all"
            aria-label="Open navigation drawer"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Horizontal Scroll Progress Indicator */}
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-slate-900/20">
        <div
          className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400 transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Mobile Drawer Slideout Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden border-b border-slate-900 bg-slate-950/95 backdrop-blur-xl"
          >
            <nav className="px-4 py-6 max-w-lg mx-auto">
              <ul className="flex flex-col gap-2">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  const IconComponent = item.icon;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => handleNavClick(e, item.id)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                          isActive
                            ? 'bg-blue-600/25 border-l-4 border-blue-500 text-white shadow-[inset_0_0_15px_rgba(59,130,246,0.1)]'
                            : 'text-slate-400 hover:bg-slate-900/50 hover:text-slate-200'
                        }`}
                      >
                        <IconComponent className={`w-4 h-4 ${isActive ? 'text-blue-400' : 'text-slate-500'}`} />
                        <span>{item.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
