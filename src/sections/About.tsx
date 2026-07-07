import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Mail, Phone, MapPin, User, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO, COUNTERS } from '../data';

interface CounterProps {
  value: number;
  suffix: string;
  duration?: number;
}

function RollingNumber({ value, suffix, duration = 1200 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const end = value;
    if (start === end) return;

    const totalMiliseconds = duration;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 20);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / (totalMiliseconds / incrementTime));
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [inView, value, duration]);

  return (
    <span ref={ref} className="font-mono text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-300 drop-shadow-[0_0_15px_rgba(59,130,246,0.2)]">
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const [isBugActive, setIsBugActive] = useState(false);

  useEffect(() => {
    const handleBugStatus = (e: any) => {
      setIsBugActive(e.detail.bugModeActive && !e.detail.bug2Squashed);
    };
    window.addEventListener('sqa-bug-status', handleBugStatus);
    return () => window.removeEventListener('sqa-bug-status', handleBugStatus);
  }, []);

  const handleSquashBug2 = () => {
    if (isBugActive) {
      window.dispatchEvent(new CustomEvent('sqa-squash-bug', { detail: { bugId: 2 } }));
    }
  };

  return (
    <section
      id="about"
      className="py-24 sm:py-32 relative bg-slate-950 text-white overflow-hidden"
    >
      {/* Background grids and shapes */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Block */}
        <div className="flex flex-col items-start mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-2"
          >
            <span className="w-6 h-[2px] bg-blue-500" />
            <span className="font-mono text-xs sm:text-sm text-blue-400 tracking-widest uppercase">
              01 // Background
            </span>
          </motion.div>
          <motion.h2
            onClick={handleSquashBug2}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`text-3xl sm:text-5xl font-extrabold tracking-tight transition-all duration-500 ${
              isBugActive 
                ? 'rotate-180 text-red-500 select-none cursor-pointer hover:text-red-400 relative py-4' 
                : ''
            }`}
          >
            {isBugActive ? 'About Me (🐞 Layout bug!)' : 'About Me'}
            {isBugActive && (
              <span className="absolute -top-6 left-1/2 -translate-x-1/2 bg-red-600 text-white font-mono text-[9px] font-bold px-1.5 py-0.5 rounded shadow-md animate-bounce uppercase whitespace-nowrap">
                Click to repair!
              </span>
            )}
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Professional Photo Placeholder / Stylized Visual Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group max-w-sm w-full aspect-square rounded-2xl p-1 bg-gradient-to-tr from-blue-600 via-indigo-900 to-cyan-500 overflow-hidden shadow-[0_0_30px_rgba(59,130,246,0.25)] hover:shadow-[0_0_45px_rgba(59,130,246,0.45)] transition-all duration-500 hover:scale-[1.02]">
              {/* Inner glass box */}
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex flex-col items-center justify-center p-6 relative overflow-hidden">
                {/* Visual circuit grid behind */}
                <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

                {/* Cyberpunk code block container */}
                <div className="absolute top-4 left-4 font-mono text-[9px] text-slate-600 select-none hidden sm:block">
                  {`const dev = {
  name: "Anirudhan",
  focus: "React.js",
  skills: ["MERN", "SQA"]
};`}
                </div>

                {/* Stylized vector icon avatar */}
                <div className="relative w-36 h-36 rounded-full bg-gradient-to-b from-blue-900/40 to-indigo-950/60 flex items-center justify-center border border-blue-500/30 shadow-inner group-hover:scale-105 transition-transform duration-500">
                  <User className="w-16 h-16 text-blue-400 group-hover:text-cyan-300 transition-colors" />
                  {/* Rotating orbital border */}
                  <div className="absolute inset-[-6px] rounded-full border-2 border-dashed border-blue-500/20 animate-[spin_40s_linear_infinite]" />
                </div>

                <div className="mt-6 text-center z-10">
                  <h3 className="text-xl font-bold text-slate-100">{PERSONAL_INFO.name}</h3>
                  <p className="text-xs font-mono text-blue-400 uppercase mt-1 tracking-widest">
                    Frontend Architect // SQA Tester
                  </p>
                </div>

                {/* Minimal info pills */}
                <div className="mt-6 flex flex-col gap-2 w-full text-xs text-slate-400 font-mono">
                  <div className="flex items-center gap-3 py-1.5 px-3 rounded-lg bg-slate-900/40 border border-slate-900">
                    <MapPin className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                    <span>{PERSONAL_INFO.location}</span>
                  </div>
                  <div className="flex items-center gap-3 py-1.5 px-3 rounded-lg bg-slate-900/40 border border-slate-900">
                    <Mail className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                    <span className="truncate">{PERSONAL_INFO.email}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Biography and Counters */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-xl sm:text-2xl font-bold mb-4 tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-blue-200">
                Pioneering Next-Generation Client Systems
              </h3>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed font-normal mb-8 border-l-2 border-blue-500/40 pl-4 py-1">
                {PERSONAL_INFO.bio}
              </p>
            </motion.div>

            {/* Counters Grid */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6 mt-4">
              {COUNTERS.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-5 sm:p-6 rounded-xl bg-slate-900/30 border border-slate-900 hover:border-slate-800 transition-all shadow-[inset_0_0_15px_rgba(30,41,59,0.1)] flex flex-col gap-1 hover:shadow-[0_4px_20px_rgba(59,130,246,0.05)] hover:scale-[1.01]"
                >
                  <RollingNumber value={item.value} suffix={item.suffix} />
                  <span className="text-xs sm:text-sm text-slate-500 font-mono tracking-wide mt-1 uppercase">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Micro details or tech focus message */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-8 p-4 rounded-xl border border-blue-900/30 bg-blue-950/10 flex items-center justify-between group"
            >
              <div className="flex flex-col gap-0.5">
                <span className="text-xs font-mono text-blue-400 uppercase tracking-widest font-semibold">Active Objective</span>
                <span className="text-xs text-slate-400">Expanding cloud infrastructure capabilities and high-load backend architecture.</span>
              </div>
              <ArrowUpRight className="w-5 h-5 text-blue-500 group-hover:text-blue-400 shrink-0 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
