import { motion } from 'motion/react';
import { Award, Calendar, CheckSquare, GraduationCap, Award as CertificateIcon, BookOpen } from 'lucide-react';
import { EDUCATION_LIST, CERTIFICATIONS } from '../data';

export default function Education() {
  return (
    <section
      id="education"
      className="py-24 sm:py-32 relative bg-slate-950 text-white overflow-hidden"
    >
      {/* Background visual graphics */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Column: Education Timeline */}
          <div className="lg:col-span-6 flex flex-col">
            {/* Column Header */}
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
                  05 // Foundations
                </span>
              </motion.div>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                Education
              </h2>
            </div>

            {/* Vertical Education timeline */}
            <div className="relative border-l border-slate-900 pl-8 space-y-12 ml-2 sm:ml-4 select-none">
              {EDUCATION_LIST.map((edu, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="relative group"
                >
                  {/* Glowing Node Point */}
                  <span className="absolute left-[-42px] top-1.5 flex items-center justify-center w-6 h-6 rounded-full bg-slate-950 border-2 border-slate-900 group-hover:border-blue-500 transition-colors z-10">
                    <GraduationCap className="w-3.5 h-3.5 text-slate-500 group-hover:text-blue-400 transition-colors" />
                  </span>

                  {/* Card Container */}
                  <div className="p-6 rounded-2xl bg-slate-900/10 border border-slate-900 group-hover:border-slate-800 transition-colors shadow-inner flex flex-col justify-between h-56 hover:shadow-[0_4px_25px_rgba(59,130,246,0.02)]">
                    <div>
                      {/* School & Duration metadata row */}
                      <div className="flex justify-between items-start gap-4 mb-3">
                        <span className="px-2.5 py-1 rounded text-[10px] font-mono font-bold uppercase bg-slate-950 text-slate-500 border border-slate-900">
                          {edu.duration}
                        </span>
                        <div className="flex items-center gap-1.5 font-mono text-xs text-blue-400 font-extrabold bg-blue-950/20 px-2 py-0.5 rounded border border-blue-900/30">
                          <span>CGPA: {edu.cgpa}</span>
                        </div>
                      </div>

                      <h3 className="text-lg font-bold text-slate-100 group-hover:text-white transition-colors mb-1.5">
                        {edu.degree}
                      </h3>
                      <p className="text-slate-400 font-medium text-sm mb-4">
                        {edu.school}
                      </p>
                    </div>

                    {edu.details && (
                      <p className="text-slate-500 text-xs leading-relaxed font-normal border-t border-slate-900/80 pt-3">
                        {edu.details}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Certifications Grid */}
          <div className="lg:col-span-6 flex flex-col">
            {/* Column Header */}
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
                  06 // Validations
                </span>
              </motion.div>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                Certifications
              </h2>
            </div>

            {/* Certifications cards stacked with scroll reveal */}
            <div className="space-y-6 select-none">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="interactive-card group relative p-6 rounded-2xl bg-slate-900/10 border border-slate-900 hover:border-slate-800 transition-all flex items-start gap-4 hover:shadow-[0_10px_30px_rgba(59,130,246,0.03)] hover:scale-[1.005]"
                >
                  {/* Miniature decorative icon badge */}
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 group-hover:bg-blue-950/20 group-hover:border-blue-500/30 transition-all shrink-0">
                    <CertificateIcon className="w-5 h-5 text-slate-500 group-hover:text-blue-400 group-hover:scale-105 transition-colors" />
                  </div>

                  <div className="flex-1 flex flex-col justify-between h-full">
                    <div>
                      {/* Header line metadata */}
                      <div className="flex items-center justify-between gap-4 mb-2">
                        <span className="text-xs text-blue-400 font-mono font-extrabold uppercase tracking-wide">
                          {cert.issuer}
                        </span>
                        <span className="text-xs text-slate-500 font-mono">
                          {cert.year}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-slate-100 group-hover:text-white mb-2">
                        {cert.name}
                      </h3>
                    </div>

                    {cert.description && (
                      <p className="text-slate-400 text-xs leading-relaxed font-normal mt-1 border-t border-slate-900/40 pt-2.5">
                        {cert.description}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
