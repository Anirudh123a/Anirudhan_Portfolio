import { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import ScrollToTop from './components/ScrollToTop';
import ParticlesBackground from './components/ParticlesBackground';
import VirtualResume from './components/VirtualResume';
import BugHunterMode from './components/BugHunterMode';

// Sections
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Interests from './sections/Interests';
import Contact from './sections/Contact';
import Footer from './components/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isDark, setIsDark] = useState(true);
  const [showResume, setShowResume] = useState(false);

  // Sync Tailwind HTML root class with the isDark state
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <>
      {/* 1. Custom Retro hacker console terminal Loading screen */}
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <div className={`min-h-screen font-sans transition-colors duration-500 overflow-x-hidden relative ${
          isDark 
            ? 'bg-slate-950 text-slate-100 select-text selection:bg-blue-600/30 selection:text-blue-300' 
            : 'bg-slate-50 text-slate-900 select-text selection:bg-blue-500/20 selection:text-blue-800'
        }`}>
          {/* Custom print CSS helper overrides inside index.css will hide these on printing */}
          <div className="print:hidden">
            {/* 2. Custom Neon Cursor Follower with Magnetic Rings */}
            <CustomCursor />

            {/* 3. Sticky Translucent Navbar with Scroll Progress indicator */}
            <Navbar isDark={isDark} onToggleTheme={() => setIsDark(!isDark)} />

            {/* 4. Global Interactive Floating Particles canvas */}
            <ParticlesBackground isDark={isDark} />
          </div>

          {/* 5. Content Layout Sections */}
          <main className="relative z-10 print:p-0">
            {/* Hero Section */}
            <Hero isDark={isDark} onOpenResume={() => setShowResume(true)} />

            {/* Section Dividers / Ambient Grid Layouts */}
            <div className={`relative ${isDark ? 'bg-slate-950' : 'bg-slate-50'} transition-colors duration-500`}>
              
              {/* About Section */}
              <About />

              {/* Skills Section */}
              <Skills />

              {/* Experience Timeline Section */}
              <Experience />

              {/* Projects Filtration grid Section */}
              <Projects />

              {/* Education and Certifications Segment Section */}
              <Education />

              {/* Languages and Hobbies Dual segment Section */}
              <Interests />

              {/* Contact Form & Channel details Section */}
              <Contact />
            </div>
          </main>

          {/* 6. Copyright Signature Footer */}
          <div className="print:hidden">
            <Footer />
          </div>

          {/* 7. Scroll-linked Back To Top Button with Circular SVG dial */}
          <div className="print:hidden">
            <ScrollToTop />
          </div>

          {/* SQA Interactive Diagnostics & Bug Hunter Lab */}
          <div className="print:hidden">
            <BugHunterMode />
          </div>

          {/* 8. Virtual PDF Resume print overlay */}
          <AnimatePresence>
            {showResume && (
              <VirtualResume onClose={() => setShowResume(false)} />
            )}
          </AnimatePresence>
        </div>
      )}
    </>
  );
}
