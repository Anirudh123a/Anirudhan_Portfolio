import { motion } from 'motion/react';
import { ArrowRight, Download, Github, Linkedin, Instagram, Mail } from 'lucide-react';
import HeroBackground from '../components/HeroBackground';
import TypingText from '../components/TypingText';
import { PERSONAL_INFO } from '../data';

interface HeroProps {
  isDark: boolean;
  onOpenResume: () => void;
}

export default function Hero({ isDark, onOpenResume }: HeroProps) {
  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-slate-950 text-white"
    >
      {/* Immersive Mathematical 3D Orbit background */}
      <HeroBackground isDark={isDark} />

      {/* Radial Neon Ambient Blobs */}
      <div className="absolute top-1/4 left-1/4 w-[30rem] h-[30rem] bg-blue-600/10 dark:bg-blue-600/10 rounded-full blur-[120px] pointer-events-none z-0 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[25rem] h-[25rem] bg-indigo-600/10 dark:bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none z-0 animate-pulse [animation-delay:2s]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Hello badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-4 px-4 py-1.5 rounded-full bg-blue-950/40 border border-blue-500/30 text-blue-400 font-mono text-xs sm:text-sm tracking-widest uppercase select-none shadow-[inset_0_0_15px_rgba(59,130,246,0.15)] flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
          <span>Welcome to my Sandbox</span>
        </motion.div>

        {/* Hello description */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-2xl font-medium text-slate-400 tracking-wide mb-2"
        >
          Hello, I'm
        </motion.p>

        {/* Main large display name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
          className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-blue-200 select-none drop-shadow-[0_4px_15px_rgba(0,0,0,0.5)]"
        >
          {PERSONAL_INFO.name}
        </motion.h1>

        {/* Typing Title rotation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-xl sm:text-3xl md:text-4xl font-sans mt-4 h-12 flex items-center justify-center font-medium"
        >
          <span className="text-slate-300 mr-2">I am a</span>
          <TypingText texts={PERSONAL_INFO.titles} />
        </motion.div>

        {/* Brief description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-xl text-sm sm:text-base text-slate-400 font-normal leading-relaxed mt-4 text-center px-4"
        >
          Building high-performance e-commerce engines, reactive UI components, and bulletproof manual SQA verification suites.
        </motion.p>

        {/* Action Button cluster */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-10 flex flex-wrap gap-4 justify-center items-center px-4"
        >
          <button
            onClick={onOpenResume}
            id="hero-download-resume-button"
            className="px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-500 font-semibold text-sm transition-all flex items-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] border border-blue-400/40"
          >
            <Download className="w-4 h-4" />
            <span>Virtual Resume</span>
          </button>

          <button
            onClick={() => handleScrollToSection('projects')}
            id="hero-view-projects-button"
            className="px-6 py-3 rounded-full bg-slate-900/60 hover:bg-slate-900 font-semibold text-sm transition-all flex items-center gap-2 cursor-pointer border border-slate-800 hover:border-blue-500 group shadow-[0_0_15px_rgba(30,41,59,0.3)] text-slate-200"
          >
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => handleScrollToSection('contact')}
            id="hero-contact-me-button"
            className="px-6 py-3 rounded-full bg-transparent hover:bg-slate-900/40 font-semibold text-sm transition-all cursor-pointer border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200"
          >
            Contact Me
          </button>
        </motion.div>

        {/* Social connections */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-12 flex items-center gap-5"
        >
          {[
            { icon: Github, url: PERSONAL_INFO.githubUrl, id: 'social-github' },
            { icon: Linkedin, url: PERSONAL_INFO.linkedinUrl, id: 'social-linkedin' },
            { icon: Instagram, url: PERSONAL_INFO.instagramUrl, id: 'social-instagram' },
            { icon: Mail, url: `mailto:${PERSONAL_INFO.email}`, id: 'social-email' },
          ].map((item, index) => {
            const IconComponent = item.icon;
            return (
              <a
                key={index}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                id={item.id}
                className="p-3 rounded-full border border-slate-900 hover:border-blue-500 bg-slate-950/60 hover:bg-slate-900 text-slate-500 hover:text-blue-400 transition-all shadow-[0_0_10px_rgba(0,0,0,0.3)] hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:scale-110"
              >
                <IconComponent className="w-4.5 h-4.5" />
              </a>
            );
          })}
        </motion.div>

        {/* Floating background tech items */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden hidden lg:block">
          {[
            { text: 'React.js', top: '15%', left: '10%', delay: 0 },
            { text: 'MongoDB', top: '65%', left: '8%', delay: 1.5 },
            { text: 'TypeScript', top: '25%', right: '12%', delay: 3 },
            { text: 'SQA Suite', top: '70%', right: '10%', delay: 4.5 },
          ].map((bubble, i) => (
            <motion.div
              key={i}
              className="absolute px-3 py-1.5 rounded-full bg-slate-900/60 border border-slate-800/80 backdrop-blur-md text-slate-500 text-xs font-mono select-none"
              style={{ top: bubble.top, left: bubble.left, right: bubble.right }}
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: bubble.delay,
                ease: 'easeInOut',
              }}
            >
              {bubble.text}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
