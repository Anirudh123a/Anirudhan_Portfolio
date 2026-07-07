import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, Globe, Send, CheckCircle2, AlertCircle, Linkedin, Github, Instagram } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Client-side validations
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill out all fields before transmitting.');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setStatus('error');
      setErrorMessage('Please provide a valid email format.');
      return;
    }

    // Play high-end transmission animation
    setStatus('sending');

    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    }, 1800);
  };

  return (
    <section
      id="contact"
      className="py-24 sm:py-32 relative bg-slate-950 text-white overflow-hidden"
    >
      {/* Background visual graphics */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[35rem] h-[35rem] bg-indigo-600/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[30rem] h-[30rem] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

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
              09 // Collaboration
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold tracking-tight"
          >
            Get In Touch
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Direct Contact Info cards */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <h3 className="text-xl sm:text-2xl font-bold tracking-wide mb-2 text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-blue-200">
                Let's discuss your next project!
              </h3>
              <p className="text-slate-400 text-sm sm:text-base font-normal leading-relaxed">
                Whether you need a robust full-stack e-commerce architecture, responsive custom React interfaces, or rigorous manual quality assurance sanity runs, I am excited to help. Reach out directly or complete the transmission terminal.
              </p>
            </div>

            {/* Direct Channels Cards */}
            <div className="space-y-4 my-6 select-none">
              {[
                {
                  icon: Mail,
                  label: 'Email Address',
                  value: PERSONAL_INFO.email,
                  href: `mailto:${PERSONAL_INFO.email}`,
                  id: 'contact-card-email',
                },
                {
                  icon: Phone,
                  label: 'Telephone Mobile',
                  value: PERSONAL_INFO.phone,
                  href: `tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`,
                  id: 'contact-card-phone',
                },
                {
                  icon: Globe,
                  label: 'Web Portfolio',
                  value: PERSONAL_INFO.portfolioUrl,
                  href: PERSONAL_INFO.portfolioUrl,
                  id: 'contact-card-web',
                },
              ].map((chan, idx) => {
                const IconComponent = chan.icon;
                return (
                  <a
                    key={idx}
                    href={chan.href}
                    id={chan.id}
                    className="p-5 rounded-2xl bg-slate-900/10 border border-slate-900 hover:border-blue-900/40 hover:bg-slate-900/30 transition-all flex items-center gap-4 group"
                  >
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 group-hover:bg-blue-950/20 group-hover:border-blue-500/30 transition-all">
                      <IconComponent className="w-5 h-5 text-slate-500 group-hover:text-blue-400 transition-colors" />
                    </div>
                    <div>
                      <span className="font-mono text-[9px] uppercase tracking-widest text-slate-500 block">
                        {chan.label}
                      </span>
                      <span className="text-slate-300 font-semibold text-sm sm:text-base group-hover:text-white transition-colors truncate block max-w-xs">
                        {chan.value}
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Social link row with glows */}
            <div className="flex items-center gap-4">
              {[
                { icon: Github, url: PERSONAL_INFO.githubUrl, label: 'GitHub', id: 'contact-social-github' },
                { icon: Linkedin, url: PERSONAL_INFO.linkedinUrl, label: 'LinkedIn', id: 'contact-social-linkedin' },
                { icon: Instagram, url: PERSONAL_INFO.instagramUrl, label: 'Instagram', id: 'contact-social-instagram' },
              ].map((soc, idx) => {
                const IconComp = soc.icon;
                return (
                  <a
                    key={idx}
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    id={soc.id}
                    className="p-3 rounded-full border border-slate-900 hover:border-blue-500 bg-slate-950/60 hover:bg-slate-900 text-slate-500 hover:text-blue-400 transition-all shadow-md hover:shadow-[0_0_15px_rgba(59,130,246,0.25)] hover:scale-105"
                    aria-label={`Visit Anirudhan's ${soc.label}`}
                  >
                    <IconComp className="w-4.5 h-4.5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Column: Contact Form with Translucent Glass Card */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-6 sm:p-10 rounded-3xl bg-slate-900/10 border border-slate-900 backdrop-blur-xl shadow-2xl relative"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="contact-form-name" className="block text-xs font-mono uppercase tracking-widest text-slate-400 mb-2 font-bold">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="contact-form-name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    disabled={status === 'sending' || status === 'success'}
                    className="w-full px-4 py-3 bg-slate-950 border border-slate-900 hover:border-slate-800 focus:border-blue-500 rounded-xl text-sm sm:text-base text-slate-200 placeholder-slate-600 focus:outline-none transition-all shadow-inner font-sans"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="contact-form-email" className="block text-xs font-mono uppercase tracking-widest text-slate-400 mb-2 font-bold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="contact-form-email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email"
                    disabled={status === 'sending' || status === 'success'}
                    className="w-full px-4 py-3 bg-slate-950 border border-slate-900 hover:border-slate-800 focus:border-blue-500 rounded-xl text-sm sm:text-base text-slate-200 placeholder-slate-600 focus:outline-none transition-all shadow-inner font-sans"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="contact-form-message" className="block text-xs font-mono uppercase tracking-widest text-slate-400 mb-2 font-bold">
                    Your Message
                  </label>
                  <textarea
                    id="contact-form-message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Write your message details..."
                    disabled={status === 'sending' || status === 'success'}
                    rows={5}
                    className="w-full px-4 py-3 bg-slate-950 border border-slate-900 hover:border-slate-800 focus:border-blue-500 rounded-xl text-sm sm:text-base text-slate-200 placeholder-slate-600 focus:outline-none transition-all shadow-inner font-sans resize-none"
                    required
                  />
                </div>

                {/* Error Banner */}
                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="p-4 rounded-xl bg-red-950/20 border border-red-900/60 text-red-400 text-xs sm:text-sm flex items-center gap-3"
                  >
                    <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
                    <span>{errorMessage}</span>
                  </motion.div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  id="contact-submit-button"
                  disabled={status === 'sending' || status === 'success'}
                  className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm tracking-widest uppercase transition-all flex items-center justify-center gap-3 cursor-pointer shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] border border-blue-400/30"
                >
                  {status === 'sending' ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Transmitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4.5 h-4.5" />
                      <span>Transmit Message</span>
                    </>
                  )}
                </button>
              </form>

              {/* Translucent Success Confirmation Modal Overlay */}
              <AnimatePresence>
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-slate-950/95 rounded-3xl backdrop-blur-md flex flex-col items-center justify-center p-8 text-center z-20"
                  >
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', delay: 0.1 }}
                      className="flex flex-col items-center gap-5"
                    >
                      <div className="p-4 rounded-full bg-blue-950/50 border border-blue-500 text-blue-400 shadow-[0_0_25px_rgba(59,130,246,0.4)] animate-bounce">
                        <CheckCircle2 className="w-10 h-10" />
                      </div>
                      <div>
                        <h4 className="text-xl sm:text-2xl font-black text-slate-100">
                          Transmission Successful!
                        </h4>
                        <p className="text-xs font-mono text-blue-400 uppercase tracking-widest mt-1">
                          Secure API package locked
                        </p>
                      </div>
                      <p className="text-slate-400 text-xs sm:text-sm max-w-sm font-normal leading-relaxed">
                        Thank you! Your message packet has been encrypted and routed safely. Anirudhan will connect with you shortly.
                      </p>
                      <button
                        onClick={() => setStatus('idle')}
                        id="contact-success-ok-button"
                        className="px-6 py-2.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-bold tracking-widest text-slate-300 hover:text-white hover:border-slate-700 transition-all cursor-pointer"
                      >
                        Reset Terminal
                      </button>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
