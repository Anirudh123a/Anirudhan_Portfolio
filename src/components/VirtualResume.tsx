import { motion } from 'motion/react';
import { X, Printer, Phone, Mail, MapPin, Globe, Download, Award, Briefcase, GraduationCap } from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCES, EDUCATION_LIST, TECHNICAL_SKILLS, SOFT_SKILLS, CERTIFICATIONS, LANGUAGES } from '../data';

interface VirtualResumeProps {
  onClose: () => void;
}

export default function VirtualResume({ onClose }: VirtualResumeProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      {/* Printable Sheet Wrapper */}
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-slate-900 border border-slate-800 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto flex flex-col shadow-2xl relative"
        id="resume-modal-container"
      >
        {/* Sticky Controller Header */}
        <div className="sticky top-0 bg-slate-900/90 backdrop-blur-md px-6 py-4 border-b border-slate-800 flex items-center justify-between z-10 print:hidden select-none">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
            <span className="font-mono text-xs text-blue-400 font-bold uppercase tracking-wider">
              Anirudhan_Anandhan_CV.pdf
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              id="resume-print-button"
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer shadow-md shadow-blue-500/10"
              title="Print Resume or Save as PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={onClose}
              id="resume-close-button"
              className="p-2 rounded-xl border border-slate-800 bg-slate-950 text-slate-400 hover:text-white hover:border-slate-700 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* CV Paper Content */}
        <div
          className="p-6 sm:p-10 text-slate-300 print:text-black bg-slate-900 print:bg-white flex flex-col gap-8 print:p-0"
          id="cv-printable-area"
        >
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800 print:border-black/20 pb-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white print:text-black">
                {PERSONAL_INFO.name}
              </h1>
              <p className="text-sm font-mono text-blue-400 print:text-blue-600 uppercase tracking-widest mt-1">
                Frontend Developer // React Architect
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-slate-400 print:text-black/70 font-mono">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-blue-500 print:text-blue-600 shrink-0" />
                <span>{PERSONAL_INFO.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-blue-500 print:text-blue-600 shrink-0" />
                <span>{PERSONAL_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-blue-500 print:text-blue-600 shrink-0" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-blue-500 print:text-blue-600 shrink-0" />
                <span className="truncate">{PERSONAL_INFO.portfolioUrl}</span>
              </div>
            </div>
          </div>

          {/* Profile Overview segment */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-slate-400 print:text-black font-extrabold mb-2 border-b border-slate-800 print:border-black/10 pb-1 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-blue-500 print:bg-blue-600 rounded-full" />
              <span>Professional Summary</span>
            </h2>
            <p className="text-slate-400 print:text-black/80 text-sm leading-relaxed">
              {PERSONAL_INFO.bio}
            </p>
          </div>

          {/* Dual Columns Segment */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Left Column: Work History & Education */}
            <div className="md:col-span-8 space-y-8">
              {/* Experiences */}
              <div>
                <h2 className="text-xs font-mono uppercase tracking-widest text-slate-400 print:text-black font-extrabold mb-4 border-b border-slate-800 print:border-black/10 pb-1 flex items-center gap-2">
                  <Briefcase className="w-3.5 h-3.5 text-blue-500 print:text-blue-600" />
                  <span>Work Experience</span>
                </h2>

                <div className="space-y-6">
                  {EXPERIENCES.map((exp, idx) => (
                    <div key={idx} className="relative">
                      <div className="flex justify-between items-start flex-wrap gap-2 mb-2">
                        <div>
                          <h3 className="font-bold text-white print:text-black text-base">
                            {exp.role}
                          </h3>
                          <span className="text-xs text-blue-400 print:text-blue-600 font-semibold font-mono block">
                            {exp.company}
                          </span>
                        </div>
                        <span className="text-xs text-slate-500 print:text-black/60 font-mono">
                          {exp.duration}
                        </span>
                      </div>

                      <ul className="list-disc list-inside space-y-1.5 text-xs text-slate-400 print:text-black/80">
                        {exp.responsibilities.map((resp, rIdx) => (
                          <li key={rIdx} className="leading-normal">
                            {resp}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div>
                <h2 className="text-xs font-mono uppercase tracking-widest text-slate-400 print:text-black font-extrabold mb-4 border-b border-slate-800 print:border-black/10 pb-1 flex items-center gap-2">
                  <GraduationCap className="w-3.5 h-3.5 text-blue-500 print:text-blue-600" />
                  <span>Education</span>
                </h2>

                <div className="space-y-4">
                  {EDUCATION_LIST.map((edu, idx) => (
                    <div key={idx} className="flex justify-between items-start flex-wrap gap-4">
                      <div>
                        <h3 className="font-bold text-white print:text-black text-sm">
                          {edu.degree}
                        </h3>
                        <span className="text-xs text-slate-400 print:text-black/70">
                          {edu.school}
                        </span>
                      </div>
                      <div className="text-right font-mono text-xs text-slate-500 print:text-black/60">
                        <div>{edu.duration}</div>
                        <div className="text-blue-400 print:text-blue-600 font-bold">CGPA: {edu.cgpa}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Skills & Badges */}
            <div className="md:col-span-4 space-y-8">
              {/* Technical skills list */}
              <div>
                <h2 className="text-xs font-mono uppercase tracking-widest text-slate-400 print:text-black font-extrabold mb-3 border-b border-slate-800 print:border-black/10 pb-1 flex items-center gap-2">
                  <Award className="w-3.5 h-3.5 text-blue-500 print:text-blue-600" />
                  <span>Technical Stack</span>
                </h2>

                <div className="flex flex-wrap gap-1.5">
                  {TECHNICAL_SKILLS.map((s, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded text-[10px] font-mono font-bold bg-slate-950 print:bg-slate-100 text-slate-400 print:text-black border border-slate-800 print:border-black/10"
                    >
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Soft skills list */}
              <div>
                <h2 className="text-xs font-mono uppercase tracking-widest text-slate-400 print:text-black font-extrabold mb-3 border-b border-slate-800 print:border-black/10 pb-1">
                  Soft Skills
                </h2>

                <div className="flex flex-wrap gap-1.5">
                  {SOFT_SKILLS.map((s, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded text-[10px] font-mono bg-slate-950 print:bg-slate-100 text-slate-400 print:text-black border border-slate-800 print:border-black/10"
                    >
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Certifications list */}
              <div>
                <h2 className="text-xs font-mono uppercase tracking-widest text-slate-400 print:text-black font-extrabold mb-3 border-b border-slate-800 print:border-black/10 pb-1">
                  Certifications
                </h2>

                <div className="space-y-2 text-xs text-slate-400 print:text-black/80">
                  {CERTIFICATIONS.map((c, idx) => (
                    <div key={idx} className="border-b border-slate-950 print:border-black/5 pb-1">
                      <div className="font-bold text-slate-300 print:text-black">{c.name}</div>
                      <div className="text-[10px] text-slate-500 print:text-black/60 font-mono">
                        {c.issuer} // {c.year}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Languages */}
              <div>
                <h2 className="text-xs font-mono uppercase tracking-widest text-slate-400 print:text-black font-extrabold mb-3 border-b border-slate-800 print:border-black/10 pb-1">
                  Languages
                </h2>

                <div className="flex flex-wrap gap-1.5">
                  {LANGUAGES.map((l, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded text-[10px] font-mono bg-slate-950 print:bg-slate-100 text-slate-400 print:text-black border border-slate-800 print:border-black/10"
                    >
                      {l.name} ({l.fluency})
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
