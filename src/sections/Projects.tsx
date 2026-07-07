import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github, BookOpen, Layers, Terminal, CheckCircle2, Play, ShoppingCart, Bug, RefreshCw, AlertTriangle } from 'lucide-react';
import { PROJECTS } from '../data';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

function ProjectWireframe({ project }: ProjectCardProps) {
  // 1. MERN Bookstore Interactive Mockup State
  const [cartCount, setCartCount] = useState(0);
  const [books, setBooks] = useState([
    { id: 1, title: 'The React Bible', price: '$29.99', stock: 41 },
    { id: 2, title: 'Node.js Mastery', price: '$34.50', stock: 18 },
    { id: 3, title: 'MongoDB Scales', price: '$19.00', stock: 9 },
    { id: 4, title: 'Express Patterns', price: '$22.00', stock: 12 },
  ]);
  const [checkoutMessage, setCheckoutMessage] = useState(false);

  const buyBook = (id: number) => {
    setBooks(prevBooks =>
      prevBooks.map(book => {
        if (book.id === id && book.stock > 0) {
          setCartCount(prev => prev + 1);
          return { ...book, stock: book.stock - 1 };
        }
        return book;
      })
    );
  };

  const handleCheckout = () => {
    if (cartCount === 0) return;
    setCheckoutMessage(true);
  };

  const resetBookstore = () => {
    setCartCount(0);
    setBooks([
      { id: 1, title: 'The React Bible', price: '$29.99', stock: 41 },
      { id: 2, title: 'Node.js Mastery', price: '$34.50', stock: 18 },
      { id: 3, title: 'MongoDB Scales', price: '$19.00', stock: 9 },
      { id: 4, title: 'Express Patterns', price: '$22.00', stock: 12 },
    ]);
    setCheckoutMessage(false);
  };

  // 2. Interactive Portfolio Mouse Coordinates & Star Physics
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleContainerMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(Math.max(Math.round(((e.clientX - rect.left) / rect.width) * 100), 0), 100);
    const y = Math.min(Math.max(Math.round(((e.clientY - rect.top) / rect.height) * 100), 0), 100);
    setMousePos({ x, y });
  };

  // 3. QA Automated / Manual Sanity Testing Suite Interactive State
  const [bugEnabled, setBugEnabled] = useState(false);
  const [testResult, setTestResult] = useState<'idle' | 'running' | 'success' | 'failed'>('idle');
  const [testLogs, setTestLogs] = useState<string[]>([]);
  const logIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const sanitySuiteLogs = [
    'Initializing qa-sanity-suite...',
    'Loading Chrome Headless driver on linux-x64...',
    'Verifying environment health status...',
    '✓ Environment status: OK // PORT: 3000',
    'Executing sanity suite suite [14 tests total]',
    '→ Running: src/__tests__/auth_jwt.spec.ts',
    '✓ JWT Session verification passed (1.89s)',
    '→ Running: src/__tests__/cart_logic.spec.ts',
    '✓ Cart calculation state correct (0.95s)',
    '→ Running: src/__tests__/checkout_flow.sanity.spec.ts',
    '✓ Stripe API checkout verification passed (2.34s)',
    '→ Running: src/__tests__/security_rules.spec.ts',
  ];

  const triggerSanitySuite = () => {
    if (logIntervalRef.current) {
      clearInterval(logIntervalRef.current);
    }
    setTestResult('running');
    setTestLogs([]);

    let currentIdx = 0;
    logIntervalRef.current = setInterval(() => {
      if (currentIdx < sanitySuiteLogs.length) {
        setTestLogs(prev => [...prev, sanitySuiteLogs[currentIdx]]);
        currentIdx++;
      } else {
        clearInterval(logIntervalRef.current!);
        if (bugEnabled) {
          setTestLogs(prev => [
            ...prev,
            '✗ Automated checkout integrity validation FAILED',
            'ERROR: Expected checkout sum 100.00, got NaN',
            'Jira Ticket #BUG-404 automatically raised.',
          ]);
          setTestResult('failed');
        } else {
          setTestLogs(prev => [
            ...prev,
            '✓ Automated checkout integrity validation SUCCESS',
            'All tests passed successfully in 11.52s!',
          ]);
          setTestResult('success');
        }
      }
    }, 400);
  };

  useEffect(() => {
    return () => {
      if (logIntervalRef.current) clearInterval(logIntervalRef.current);
    };
  }, []);

  // Renders a beautiful miniature visual mock based on the project type instead of a missing static image file
  if (project.id === 'bookstore') {
    return (
      <div 
        className="absolute inset-0 bg-slate-950 flex flex-col justify-between p-4 overflow-hidden font-mono text-[9px] text-slate-400 border-b border-slate-900 group-hover:border-blue-500/30 transition-colors"
        id="bookstore-mini-playground"
      >
        {/* Mock Browser Header */}
        <div className="flex items-center justify-between pb-2 border-b border-slate-900 select-none">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            <span className="ml-1 text-slate-500 text-[8px]">mern-bookstore.com/admin</span>
          </div>
          
          <div className="flex items-center gap-1.5">
            <button 
              onClick={handleCheckout}
              id="bookstore-checkout-trigger"
              className={`px-1.5 py-0.5 rounded flex items-center gap-1 font-bold text-[8px] transition-all cursor-pointer ${
                cartCount > 0 
                  ? 'bg-blue-600 hover:bg-blue-500 text-white animate-pulse' 
                  : 'bg-slate-900 text-slate-600'
              }`}
            >
              <ShoppingCart className="w-2.5 h-2.5" />
              <span>Cart: {cartCount}</span>
            </button>
            {cartCount > 0 && (
              <button
                onClick={resetBookstore}
                id="bookstore-reset-trigger"
                className="p-0.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-400 cursor-pointer"
                title="Reset simulation"
              >
                <RefreshCw className="w-2.5 h-2.5" />
              </button>
            )}
          </div>
        </div>

        {/* Mock Dashboard content */}
        <div className="flex-1 flex gap-2 py-2 relative">
          {/* Mock Sidebar */}
          <div className="w-1/4 border-r border-slate-900 pr-1 flex flex-col gap-1 text-[7px] text-slate-600 select-none">
            <div className="bg-slate-900 px-1 py-0.5 rounded text-blue-400 font-bold flex items-center gap-0.5"><Layers className="w-2 h-2" /> Books</div>
            <div>Inventory</div>
            <div>Orders</div>
            <div>Users</div>
          </div>

          {/* Catalog grid */}
          <div className="flex-1 flex flex-col gap-1.5 overflow-hidden">
            <div className="flex justify-between items-center text-slate-300 font-bold bg-slate-900/40 p-1 rounded select-none">
              <span>Book Storefront</span>
              <span className="text-emerald-400 text-[7px]">Active DB // MongoDB</span>
            </div>
            
            <div className="grid grid-cols-2 gap-1 flex-1 overflow-y-auto">
              {books.map((book) => (
                <div key={book.id} className="bg-slate-900/20 border border-slate-900/60 p-1 rounded flex flex-col justify-between">
                  <span className="text-[7px] truncate text-slate-300 font-bold leading-none">{book.title}</span>
                  <div className="flex justify-between items-center text-[6.5px] mt-1">
                    <span className="text-slate-500 font-semibold">{book.price}</span>
                    {book.stock > 0 ? (
                      <button
                        onClick={() => buyBook(book.id)}
                        id={`buy-book-btn-${book.id}`}
                        className="px-1 py-0.5 rounded bg-blue-950/80 hover:bg-blue-600 hover:text-white text-blue-400 border border-blue-900/40 font-extrabold text-[5.5px] cursor-pointer transition-colors"
                      >
                        Buy (Stk:{book.stock})
                      </button>
                    ) : (
                      <span className="text-red-500 font-bold text-[5.5px]">Out of stock</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Checkout success modal inside the browser mockup */}
          <AnimatePresence>
            {checkoutMessage && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="absolute inset-0 bg-slate-950/95 flex flex-col justify-center items-center text-center p-3 z-10"
                id="bookstore-payment-success-card"
              >
                <CheckCircle2 className="w-6 h-6 text-emerald-400 mb-1" />
                <h4 className="text-slate-100 font-bold text-[10px] leading-tight">Payment Complete!</h4>
                <p className="text-slate-400 text-[7px] mt-1 leading-relaxed">
                  JWT verification: Success<br />
                  Stripe token response: 200 OK<br />
                  100% Recruiter Discount Applied!
                </p>
                <button
                  onClick={resetBookstore}
                  id="bookstore-success-close-btn"
                  className="mt-2 px-2 py-0.5 rounded bg-blue-600 hover:bg-blue-500 text-white font-bold text-[7px] tracking-wide cursor-pointer"
                >
                  Shop Again
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Status bar */}
        <div className="flex justify-between text-[7px] text-slate-600 border-t border-slate-900 pt-1 select-none">
          <span>PORT: 3000 // MONGO_CONNECTED</span>
          <span>TOTAL: {books.reduce((acc, b) => acc + b.stock, 0)} IN STOCK</span>
        </div>
      </div>
    );
  }

  if (project.id === 'interactive-portfolio') {
    return (
      <div 
        className="absolute inset-0 bg-slate-950 flex flex-col justify-between p-4 overflow-hidden font-mono text-[9px] text-slate-400 border-b border-slate-900 group-hover:border-blue-500/30 transition-colors"
        onMouseMove={handleContainerMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        id="constellation-mini-playground"
      >
        {/* Mock browser header */}
        <div className="flex items-center justify-between pb-2 border-b border-slate-900 select-none">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            <span className="ml-1 text-slate-500 text-[8px]">localhost:3000/portfolio</span>
          </div>
          <span className="text-slate-600 font-mono text-[7px]">{isHovered ? 'REALTIME TRACK' : 'HOVER TO PLAY'}</span>
        </div>

        {/* Interactive canvas mock background */}
        <div className="flex-1 relative flex items-center justify-center">
          {/* Constellation web drawing overlay */}
          <svg className="absolute inset-0 w-full h-full opacity-40 pointer-events-none" viewBox="0 0 100 100">
            {/* Background connection paths */}
            <line x1="20" y1="35" x2="80" y2="25" stroke="#1e293b" strokeWidth="0.5" />
            <line x1="15" y1="75" x2="85" y2="70" stroke="#1e293b" strokeWidth="0.5" />
            
            {/* Dynamic Interactive mouse lines */}
            {isHovered && (
              <>
                <line x1={mousePos.x} y1={mousePos.y} x2="20" y2="35" stroke="#3b82f6" strokeWidth="0.5" strokeDasharray="1 1" />
                <line x1={mousePos.x} y1={mousePos.y} x2="80" y2="25" stroke="#3b82f6" strokeWidth="0.5" strokeDasharray="1 1" />
                <line x1={mousePos.x} y1={mousePos.y} x2="15" y2="75" stroke="#3b82f6" strokeWidth="0.5" strokeDasharray="1 1" />
                <line x1={mousePos.x} y1={mousePos.y} x2="85" y2="70" stroke="#3b82f6" strokeWidth="0.5" strokeDasharray="1 1" />
                
                {/* Pointer element */}
                <circle cx={mousePos.x} cy={mousePos.y} r="2.5" fill="#60a5fa" className="shadow-[0_0_8px_#3b82f6]" />
              </>
            )}

            {/* Static nodes */}
            <circle cx="20" cy="35" r="1.5" fill="#3b82f6" />
            <circle cx="80" cy="25" r="1.5" fill="#3b82f6" />
            <circle cx="15" cy="75" r="1.5" fill="#3b82f6" />
            <circle cx="85" cy="70" r="1.5" fill="#3b82f6" />
          </svg>

          {/* Central neon text */}
          <div className="relative text-center select-none z-10 pointer-events-none">
            <span className="text-[10px] font-black text-white tracking-widest block drop-shadow-[0_0_10px_#3b82f6]">ANIRUDHAN</span>
            <span className="text-[6px] text-blue-400 block uppercase tracking-widest font-mono mt-0.5">AWWWARDS STYLE V4.0</span>
          </div>

          {/* Miniature mouse tracer cursor */}
          {!isHovered && (
            <div className="absolute top-1/2 left-2/3 w-2 h-2 rounded-full border border-blue-400/80 animate-bounce" />
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-between text-[7px] text-slate-600 border-t border-slate-900 pt-1 select-none">
          <span>COORDS: X:{mousePos.x}% Y:{mousePos.y}%</span>
          <span>FPS: 60.00</span>
        </div>
      </div>
    );
  }

  // QA testing suite wireframe
  return (
    <div 
      className="absolute inset-0 bg-slate-950 flex flex-col justify-between p-4 overflow-hidden font-mono text-[9px] text-slate-400 border-b border-slate-900 group-hover:border-blue-500/30 transition-colors"
      id="qa-suite-mini-playground"
    >
      {/* Mock browser header */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-900 select-none">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
          <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
          <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
          <span className="ml-1 text-slate-500 text-[8px]">jenkins.cresccoworks.net/job/qa-sanity</span>
        </div>

        <div className="flex items-center gap-1.5">
          {/* Toggle bug state */}
          <button
            onClick={() => setBugEnabled(!bugEnabled)}
            id="qa-bug-toggle-button"
            className={`px-1 py-0.5 rounded text-[7px] flex items-center gap-0.5 font-bold cursor-pointer transition-all ${
              bugEnabled 
                ? 'bg-red-950 text-red-400 border border-red-900/60' 
                : 'bg-slate-900 text-slate-500 border border-slate-800'
            }`}
            title="Inject simulated bug to watch tests catch it"
          >
            <Bug className="w-2.5 h-2.5" />
            <span>Bug: {bugEnabled ? 'INJECTED' : 'CLEAN'}</span>
          </button>

          {/* Trigger test */}
          <button
            onClick={triggerSanitySuite}
            disabled={testResult === 'running'}
            id="qa-run-tests-button"
            className={`px-1.5 py-0.5 rounded text-[7px] flex items-center gap-0.5 font-bold cursor-pointer transition-all ${
              testResult === 'running'
                ? 'bg-slate-900 text-slate-600 border border-slate-800 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-500'
            }`}
          >
            <Play className="w-2 h-2" />
            <span>Run Suite</span>
          </button>
        </div>
      </div>

      {/* Terminal execution console block */}
      <div className="flex-1 bg-slate-950/80 rounded border border-slate-900 p-2 text-[7px] leading-relaxed overflow-y-auto text-emerald-500/80">
        <div className="text-slate-600 flex justify-between items-center select-none border-b border-slate-900 pb-0.5 mb-1 text-[6px]">
          <span>qa-sanity-suite --watchAll=false</span>
          <span>JULY 2026</span>
        </div>

        {testResult === 'idle' && (
          <div className="text-slate-500 flex flex-col justify-center items-center h-full gap-1 py-4 text-center select-none">
            <Terminal className="w-4 h-4 text-slate-600 animate-pulse" />
            <span>Console output is idle.</span>
            <span className="text-[6px]">Click "Run Suite" above to launch automated tests!</span>
          </div>
        )}

        {testResult !== 'idle' && (
          <div className="space-y-0.5">
            {testLogs.map((log, index) => {
              const isError = log.startsWith('✗') || log.startsWith('ERROR');
              const isSuccess = log.startsWith('✓');
              return (
                <div 
                  key={index} 
                  className={
                    isError 
                      ? 'text-red-500 font-bold' 
                      : isSuccess 
                        ? 'text-emerald-400 font-bold' 
                        : 'text-slate-400'
                  }
                >
                  {log}
                </div>
              );
            })}
            {testResult === 'running' && (
              <div className="flex items-center gap-1 text-blue-400 font-semibold animate-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping" />
                <span>Executing test assertions...</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Status metrics bar */}
      <div className="flex justify-between text-[7px] text-slate-600 border-t border-slate-900 pt-1 select-none">
        <span>Sanity Coverage: 100%</span>
        <span className="flex items-center gap-0.5">
          {testResult === 'success' && <span className="text-emerald-400 font-bold">● BUILD SUCCESS</span>}
          {testResult === 'failed' && <span className="text-red-500 font-bold">● BUILD FAILED</span>}
          {testResult === 'running' && <span className="text-blue-400 font-bold">● TESTING...</span>}
          {testResult === 'idle' && <span>BUILD: IDLE</span>}
        </span>
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Full Stack' | 'Frontend' | 'QA / Testing'>('All');

  const filteredProjects = PROJECTS.filter(
    (proj) => activeCategory === 'All' || proj.category === activeCategory
  );

  return (
    <section
      id="projects"
      className="py-24 sm:py-32 relative bg-slate-950 text-white overflow-hidden animate-view"
    >
      {/* Background neon elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[50rem] h-[50rem] bg-indigo-600/5 rounded-full blur-[130px] pointer-events-none" />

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
                04 // Craftsmanship
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-5xl font-extrabold tracking-tight"
            >
              Projects
            </motion.h2>
          </div>

          {/* Categories Tab selector */}
          <div className="flex bg-slate-900/60 border border-slate-800 p-1.5 rounded-xl backdrop-blur-md self-start sm:self-auto shadow-inner">
            {[
              { id: 'All', label: 'All Projects' },
              { id: 'Full Stack', label: 'Full Stack' },
              { id: 'Frontend', label: 'Frontend' },
              { id: 'QA / Testing', label: 'QA / SQA' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id as any)}
                id={`project-tab-${tab.id.replace(/\s+/g, '-').toLowerCase()}`}
                className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                  activeCategory === tab.id
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid Layout */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="interactive-card group relative rounded-2xl bg-slate-900/20 border border-slate-900 overflow-hidden shadow-xl flex flex-col justify-between hover:border-slate-800 hover:shadow-[0_20px_50px_rgba(59,130,246,0.06)] hover:scale-[1.01] transition-all"
              >
                {/* Visual Canvas Block Container */}
                <div className="w-full aspect-[16/10] relative bg-slate-950 border-b border-slate-900/80 overflow-hidden">
                  <ProjectWireframe project={project} />
                  {/* Hover visual block reveal overlay */}
                  <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    {project.githubUrl && project.githubUrl !== '#' && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        id={`project-github-${project.id}`}
                        className="p-3 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-blue-400 hover:border-blue-500 hover:scale-110 transition-all shadow-md flex items-center justify-center cursor-pointer"
                        title="View GitHub repository"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                    )}
                    {project.demoUrl && project.demoUrl !== '#' && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        id={`project-demo-${project.id}`}
                        className="p-3 rounded-full bg-blue-600 border border-blue-500 text-white hover:bg-blue-500 hover:scale-110 transition-all shadow-md shadow-blue-500/20 flex items-center justify-center cursor-pointer"
                        title="Live Demo"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Content description container */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Meta category badge */}
                    <span className="font-mono text-[9px] uppercase tracking-widest text-blue-500 font-extrabold block mb-2">
                      {project.category}
                    </span>

                    <h3 className="text-lg font-bold text-slate-100 group-hover:text-white transition-colors mb-3">
                      {project.title}
                    </h3>

                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                      {project.description}
                    </p>
                  </div>

                  {/* Technology Tags footer list */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-900 select-none">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-950 text-slate-500 border border-slate-900/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
