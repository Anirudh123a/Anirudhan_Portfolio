import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Code2, Compass, Cpu, Database, Eye, GitBranch, Github, Layers, ShieldCheck, Terminal, Users } from 'lucide-react';
import { TECHNICAL_SKILLS, SOFT_SKILLS } from '../data';

// Helper to associate skills with decorative icons
const getSkillIcon = (name: string) => {
  switch (name.toLowerCase()) {
    case 'html5':
      return Terminal;
    case 'css3 / tailwind':
      return Layers;
    case 'javascript (es6+)':
      return Code2;
    case 'react.js':
      return Cpu;
    case 'node.js / express':
      return Database;
    case 'mongodb':
      return Database;
    case 'git':
      return GitBranch;
    case 'github':
      return Github;
    case 'time management':
      return Compass;
    case 'teamwork':
      return Users;
    case 'critical thinking':
      return Eye;
    default:
      return ShieldCheck;
  }
};

export default function Skills() {
  const [filter, setFilter] = useState<'all' | 'technical' | 'soft'>('all');

  const visibleSkills = [
    ...TECHNICAL_SKILLS.map((s) => ({ ...s, id: `tech-${s.name}` })),
    ...SOFT_SKILLS.map((s) => ({ ...s, id: `soft-${s.name}` })),
  ].filter((skill) => filter === 'all' || skill.category === filter);

  return (
    <section
      id="skills"
      className="py-24 sm:py-32 relative bg-slate-950 text-white overflow-hidden"
    >
      {/* Background glow blobs */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-10 w-96 h-96 bg-cyan-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Block */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-8">
          <div className="flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 mb-2"
            >
              <span className="w-6 h-[2px] bg-blue-500" />
              <span className="font-mono text-xs sm:text-sm text-blue-400 tracking-widest uppercase">
                02 // Abilities
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-5xl font-extrabold tracking-tight"
            >
              Skill Matrix
            </motion.h2>
          </div>

          {/* Filtering buttons */}
          <div className="flex bg-slate-900/60 border border-slate-800 p-1.5 rounded-xl backdrop-blur-md self-start sm:self-auto shadow-inner">
            {[
              { id: 'all', label: 'All Stack' },
              { id: 'technical', label: 'Technical' },
              { id: 'soft', label: 'Soft Skills' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as any)}
                id={`skill-tab-${tab.id}`}
                className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                  filter === tab.id
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill, index) => {
              const IconComponent = getSkillIcon(skill.name);
              return (
                <motion.div
                  key={skill.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="interactive-card group relative p-6 rounded-2xl bg-slate-900/30 border border-slate-900 hover:border-slate-800 transition-all overflow-hidden flex flex-col justify-between h-44 hover:shadow-[0_0_25px_rgba(59,130,246,0.1)] hover:scale-[1.01]"
                >
                  {/* Glowing hover card corner ornament */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  <div className="flex items-center justify-between mb-4">
                    {/* Floating circular icon banner */}
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 group-hover:bg-blue-950/20 group-hover:border-blue-500/30 transition-all duration-300">
                      <IconComponent className="w-5 h-5 text-slate-400 group-hover:text-blue-400 group-hover:scale-110 transition-all duration-300" />
                    </div>

                    {/* Skill Category Badge */}
                    <span className="font-mono text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-slate-950 text-slate-500 border border-slate-900">
                      {skill.category === 'technical' ? 'Core Tech' : 'Human Skill'}
                    </span>
                  </div>

                  <div>
                    <div className="flex justify-between items-baseline mb-2">
                      <h3 className="font-bold text-slate-100 group-hover:text-white text-sm sm:text-base">
                        {skill.name}
                      </h3>
                      <span className="font-mono text-xs text-blue-400 font-bold">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progressive Bar Tracker */}
                    <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-900 p-[1px]">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut', delay: index * 0.05 }}
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 group-hover:from-blue-400 group-hover:to-cyan-400 transition-all duration-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]"
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
