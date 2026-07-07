import { motion } from 'motion/react';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data';

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-24 sm:py-32 relative bg-slate-950 text-white overflow-hidden"
    >
      {/* Background shapes */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-indigo-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Block */}
        <div className="flex flex-col items-start mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-2"
          >
            <span className="w-6 h-[2px] bg-blue-500" />
            <span className="font-mono text-xs sm:text-sm text-blue-400 tracking-widest uppercase">
              03 // Journey
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold tracking-tight"
          >
            Work History
          </motion.h2>
        </div>

        {/* Timeline Core Layout */}
        <div className="relative border-l border-slate-900 ml-4 sm:ml-6 pl-8 sm:pl-10 space-y-16">
          {EXPERIENCES.map((exp, index) => {
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                className="relative group"
              >
                {/* Timeline node circle anchor */}
                <span className="absolute left-[-42px] sm:left-[-50px] top-1.5 flex items-center justify-center w-8 h-8 rounded-full bg-slate-950 border-2 border-slate-900 group-hover:border-blue-500 transition-colors z-10 shadow-lg">
                  <Briefcase className="w-3.5 h-3.5 text-slate-500 group-hover:text-blue-400 transition-colors" />
                </span>

                <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/20 border border-slate-900/80 hover:border-slate-800 backdrop-blur-md transition-all shadow-[inset_0_0_20px_rgba(30,41,59,0.1)] hover:shadow-[0_10px_30px_rgba(59,130,246,0.03)] hover:scale-[1.005]">
                  {/* Metadata Row */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-xl sm:text-2xl font-bold text-slate-100 group-hover:text-white">
                          {exp.role}
                        </h3>
                        {exp.isInternship && (
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase bg-blue-950/40 text-blue-400 border border-blue-900/50">
                            Internship
                          </span>
                        )}
                      </div>
                      <p className="text-blue-400 dark:text-blue-400 font-medium text-sm sm:text-base mt-1">
                        {exp.company}
                      </p>
                    </div>

                    <div className="flex flex-col sm:items-end text-xs text-slate-500 font-mono gap-1.5">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-slate-600" />
                        <span>{exp.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-slate-600" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Bullet Responsibilities */}
                  <ul className="space-y-3 mb-6">
                    {exp.responsibilities.map((resp, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-3 text-slate-400 text-sm sm:text-base leading-relaxed font-normal">
                        <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0 mt-1" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Skills/Technologies tags used inside */}
                  {exp.technologies && (
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-900">
                      {exp.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-md text-[10px] sm:text-xs font-mono font-semibold bg-slate-950 text-slate-500 border border-slate-900/60"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
