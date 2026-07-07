import React, { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Footer() {
  const [isBugActive, setIsBugActive] = useState(false);

  useEffect(() => {
    const handleBugStatus = (e: any) => {
      setIsBugActive(e.detail.bugModeActive && !e.detail.bug3Squashed);
    };
    window.addEventListener('sqa-bug-status', handleBugStatus);
    return () => window.removeEventListener('sqa-bug-status', handleBugStatus);
  }, []);

  const handleSquashBug3 = () => {
    if (isBugActive) {
      window.dispatchEvent(new CustomEvent('sqa-squash-bug', { detail: { bugId: 3 } }));
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-950 text-slate-500 py-12 relative overflow-hidden select-none">
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] bg-[size:24px_24px] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        {/* Left side info */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1">
          <span className="font-sans font-bold text-slate-300 text-sm tracking-widest uppercase">
            {PERSONAL_INFO.name}
          </span>
          <span className="font-mono text-[9px] text-slate-600 uppercase tracking-widest">
            Awwwards Inspired Sandbox // Compiled 2026
          </span>
        </div>

        {/* Center link info */}
        <p 
          onClick={handleSquashBug3}
          className={`text-xs font-normal order-last md:order-none transition-all ${
            isBugActive 
              ? 'text-red-500 font-mono animate-pulse cursor-pointer border border-dashed border-red-900/40 p-2 rounded bg-red-950/25 hover:bg-red-900/20' 
              : 'text-slate-600'
          }`}
        >
          {isBugActive ? (
            <span className="flex items-center gap-1.5 justify-center">
              <span>🐞 Corrupted footer build token (Click to recompile)</span>
            </span>
          ) : (
            <>
              Designed &amp; Developed with passion by{' '}
              <span className="text-slate-400 font-semibold">{PERSONAL_INFO.name}</span>
              <br className="sm:hidden" />
              <span className="hidden sm:inline"> • </span>© 2026 All Rights Reserved
            </>
          )}
        </p>

        {/* Right side controls: Return to top anchor */}
        <button
          onClick={handleBackToTop}
          id="footer-back-to-top-text-button"
          className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-900 bg-slate-950 hover:border-slate-800 text-xs font-mono text-slate-500 hover:text-slate-300 transition-all cursor-pointer group"
          aria-label="Back to top of page"
        >
          <span>Back To Top</span>
          <ChevronUp className="w-4 h-4 transform group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </footer>
  );
}
