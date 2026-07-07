import { motion } from 'motion/react';
import { Compass, Cpu, Globe, Languages as LangIcon, Sparkles } from 'lucide-react';
import { LANGUAGES, HOBBIES } from '../data';

const getHobbyIcon = (name: string) => {
  switch (name.toLowerCase()) {
    case 'travel':
      return Compass;
    case 'exploring new cultures':
      return Globe;
    default:
      return Cpu;
  }
};

export default function Interests() {
  return (
    <section
      id="interests"
      className="py-24 sm:py-32 relative bg-slate-950 text-white overflow-hidden"
    >
      {/* Background neon ambient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] bg-cyan-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Column: Languages (3 columns in lg) */}
          <div className="lg:col-span-5 flex flex-col">
            {/* Title Block */}
            <div className="flex flex-col items-start mb-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex items-center gap-2 mb-2"
              >
                <span className="w-6 h-[2px] bg-blue-500" />
                <span className="font-mono text-xs sm:text-sm text-blue-400 tracking-widest uppercase">
                  07 // Communication
                </span>
              </motion.div>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                Languages
              </h2>
            </div>

            {/* Languages List */}
            <div className="space-y-6 select-none">
              {LANGUAGES.map((lang, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-5 rounded-2xl bg-slate-900/10 border border-slate-900 flex flex-col gap-3 hover:border-slate-800 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 rounded-lg bg-blue-950/40 border border-blue-900/20 text-blue-400">
                        <LangIcon className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-bold text-slate-200">{lang.name}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase bg-blue-950/50 text-blue-400 border border-blue-900/30">
                      {lang.fluency}
                    </span>
                  </div>

                  {/* Level percentage line */}
                  <div className="w-full">
                    <div className="flex justify-between text-[10px] font-mono text-slate-500 mb-1">
                      <span>Proficiency</span>
                      <span>{lang.level}%</span>
                    </div>
                    <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-900 p-[1px]">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${lang.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: 'easeOut', delay: idx * 0.1 }}
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 shadow-[0_0_8px_rgba(59,130,246,0.4)]"
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Hobbies */}
          <div className="lg:col-span-7 flex flex-col">
            {/* Title Block */}
            <div className="flex flex-col items-start mb-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex items-center gap-2 mb-2"
              >
                <span className="w-6 h-[2px] bg-blue-500" />
                <span className="font-mono text-xs sm:text-sm text-blue-400 tracking-widest uppercase">
                  08 // Creative Outlet
                </span>
              </motion.div>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                Hobbies
              </h2>
            </div>

            {/* Hobbies list items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 select-none">
              {HOBBIES.map((hobby, idx) => {
                const IconComponent = getHobbyIcon(hobby.name);
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                    className="interactive-card group relative p-6 rounded-2xl bg-slate-900/10 border border-slate-900 hover:border-slate-800 transition-all flex flex-col justify-between h-44 hover:shadow-[0_10px_35px_rgba(59,130,246,0.03)] hover:scale-[1.01]"
                  >
                    {/* Upper decorative icon row */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 group-hover:bg-blue-950/20 group-hover:border-blue-500/30 transition-all duration-300">
                        <IconComponent className="w-5 h-5 text-slate-500 group-hover:text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                      </div>
                      <Sparkles className="w-4 h-4 text-slate-800 group-hover:text-blue-500/30 transition-colors" />
                    </div>

                    {/* Bottom descriptive row */}
                    <div>
                      <h3 className="text-base font-bold text-slate-100 group-hover:text-white mb-1.5">
                        {hobby.name}
                      </h3>
                      <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-normal">
                        {hobby.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
