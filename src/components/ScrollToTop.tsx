import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollPercentage, setScrollPercentage] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Show button if scrolled down past 400px
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }

      // Calculate scroll progress percentage
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const scrolled = (window.scrollY / totalHeight) * 100;
        setScrollPercentage(scrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // Circumference of 44px diameter circle (r = 20) is 2 * PI * r = ~125.6
  const circumference = 2 * Math.PI * 20;
  const strokeDashoffset = circumference - (scrollPercentage / 100) * circumference;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          onClick={scrollToTop}
          id="scroll-to-top-button"
          className="fixed bottom-6 right-6 z-50 p-2.5 rounded-full bg-slate-900/80 hover:bg-blue-600/90 text-white backdrop-blur-md border border-slate-800 hover:border-blue-500 transition-all cursor-pointer group shadow-[0_0_20px_rgba(59,130,246,0.3)] flex items-center justify-center"
          aria-label="Scroll to top"
        >
          {/* Circular progress track */}
          <svg className="absolute w-12 h-12 rotate-[-90deg] pointer-events-none" viewBox="0 0 48 48">
            <circle
              className="text-slate-800/40"
              strokeWidth="2"
              stroke="currentColor"
              fill="transparent"
              r="20"
              cx="24"
              cy="24"
            />
            <circle
              className="text-blue-500 group-hover:text-white transition-colors duration-200"
              strokeWidth="2"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              stroke="currentColor"
              fill="transparent"
              r="20"
              cx="24"
              cy="24"
            />
          </svg>

          {/* Central Arrow */}
          <div className="relative z-10 w-5 h-5 flex items-center justify-center">
            <ArrowUp className="w-5 h-5 transform group-hover:-translate-y-0.5 transition-transform" />
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
