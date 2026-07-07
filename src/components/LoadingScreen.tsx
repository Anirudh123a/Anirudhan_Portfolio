import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LOG_MESSAGES = [
  'Initializing portfolio kernel v3.2.1...',
  'Connecting secure sandbox socket on port 3000...',
  'Parsing professional background of ANIRUDHAN ANANDHAN...',
  'Fetching verified SQA matrices and manual test logs...',
  'Compiling React v19 core elements and Tailwind styles...',
  'Rendering WebGL orbiting constellations...',
  'Unlocking dark glassmorphism layout modules...',
  'Portfolio ready. Booting immersive dashboard experience.'
];

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [currentLog, setCurrentLog] = useState('');
  const [logIndex, setLogIndex] = useState(0);

  useEffect(() => {
    // Increment progress counter
    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressTimer);
          return 100;
        }
        // Increment faster or slower
        const next = prev + Math.floor(Math.random() * 8) + 3;
        return Math.min(100, next);
      });
    }, 100);

    return () => clearInterval(progressTimer);
  }, []);

  useEffect(() => {
    // Swap log message indices
    if (progress < 100) {
      const step = Math.floor(progress / (100 / LOG_MESSAGES.length));
      setLogIndex(Math.min(LOG_MESSAGES.length - 1, step));
    } else {
      setLogIndex(LOG_MESSAGES.length - 1);
    }
  }, [progress]);

  useEffect(() => {
    // Simulate typeout effect of logs
    let isCancelled = false;
    const targetText = LOG_MESSAGES[logIndex];
    let currentChar = 0;
    setCurrentLog('');

    const interval = setInterval(() => {
      if (isCancelled) return;
      if (currentChar < targetText.length) {
        setCurrentLog((prev) => prev + targetText.charAt(currentChar));
        currentChar++;
      } else {
        clearInterval(interval);
      }
    }, 15);

    return () => {
      isCancelled = true;
      clearInterval(interval);
    };
  }, [logIndex]);

  useEffect(() => {
    if (progress === 100) {
      const finishTimeout = setTimeout(() => {
        onComplete();
      }, 900);
      return () => clearTimeout(finishTimeout);
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        className="fixed inset-0 bg-slate-950 z-[99999] flex flex-col justify-between p-6 sm:p-12 font-mono text-slate-300"
      >
        {/* Upper metadata details */}
        <div className="flex justify-between items-center text-xs text-slate-500 border-b border-slate-900 pb-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
            <span className="ml-2 font-semibold text-slate-400">ANIRUDH_SHELL.sh</span>
          </div>
          <div>JULY 2026 // UTC-7</div>
        </div>

        {/* Center content */}
        <div className="flex-1 flex flex-col justify-center max-w-2xl mx-auto w-full">
          {/* Neon Logo Glow */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-2xl sm:text-4xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-300">
              ANIRUDHAN
            </h1>
            <p className="text-xs text-blue-500 uppercase tracking-widest mt-1">
              SYSTEM PORTFOLIO LOAD INITIALIZATION
            </p>
          </motion.div>

          {/* Console logs container */}
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-lg p-5 mb-8 h-44 flex flex-col justify-end text-xs sm:text-sm text-blue-400 shadow-[0_0_30px_rgba(30,41,59,0.5)]">
            <div className="text-slate-500 mb-1">&gt; tsc --noEmit</div>
            <div className="text-slate-500 mb-1">&gt; vite build && node server.js</div>
            <div className="text-emerald-500/80 mb-2 font-semibold">✓ Compiling project source nodes completed...</div>
            <div className="flex items-start gap-2 text-slate-300">
              <span className="text-blue-500 font-bold">&gt;</span>
              <span className="flex-1">{currentLog}</span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full">
            <div className="flex justify-between items-end mb-2 text-xs text-slate-400 font-bold">
              <span>INITIALIZING SYSTEM DRIVERS</span>
              <span className="text-blue-400">{progress}%</span>
            </div>
            <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden border border-slate-800 p-0.5">
              <motion.div
                className="bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400 h-full rounded-full shadow-[0_0_10px_rgba(59,130,246,0.6)]"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut' }}
              />
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="text-center text-[10px] text-slate-600 border-t border-slate-900 pt-4 flex justify-between">
          <span>PORT: 3000 // SYSTEM READY</span>
          <span>© 2026 ANIRUDHAN ANANDHAN</span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
