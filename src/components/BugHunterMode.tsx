import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bug, Play, ShieldAlert, Sparkles, Check, RefreshCw, X, ShieldCheck, Cpu } from 'lucide-react';

export default function BugHunterMode() {
  const [isOpen, setIsOpen] = useState(false);
  const [bugModeActive, setBugModeActive] = useState(false);
  
  // Bug tracking state
  const [bug1Squashed, setBug1Squashed] = useState(false); // Bug 1: crawling caterpillar (rendered below)
  const [bug2Squashed, setBug2Squashed] = useState(false); // Bug 2: upside-down about title
  const [bug3Squashed, setBug3Squashed] = useState(false); // Bug 3: corrupted footer token

  // Test suite simulator state
  const [testState, setTestState] = useState<'idle' | 'running' | 'success' | 'failed'>('idle');
  const [testStep, setTestStep] = useState(0);
  const [testLogs, setTestLogs] = useState<string[]>([]);

  // Bug crawling position state
  const [bug1Position, setBug1Position] = useState({ x: 10, y: 80 });
  const [bug1Direction, setBug1Direction] = useState(1); // 1 = right, -1 = left

  // Dispatch live status events to other components (About, Footer, etc.)
  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent('sqa-bug-status', {
        detail: {
          bugModeActive,
          bug1Squashed,
          bug2Squashed,
          bug3Squashed,
        },
      })
    );
  }, [bugModeActive, bug1Squashed, bug2Squashed, bug3Squashed]);

  // Listen to squashes dispatched from other files (About clicking, Footer clicking)
  useEffect(() => {
    const handleSquash = (e: any) => {
      const { bugId } = e.detail;
      if (bugId === 2) {
        setBug2Squashed(true);
      } else if (bugId === 3) {
        setBug3Squashed(true);
      }
    };
    window.addEventListener('sqa-squash-bug', handleSquash);
    return () => window.removeEventListener('sqa-squash-bug', handleSquash);
  }, []);

  // Crawling Bug 1 tick loop
  useEffect(() => {
    if (!bugModeActive || bug1Squashed) return;

    const interval = setInterval(() => {
      setBug1Position((prev) => {
        let nextX = prev.x + bug1Direction * 0.4;
        let nextDir = bug1Direction;

        // Bounce on boundary limits
        if (nextX > 85) {
          nextX = 85;
          nextDir = -1;
        } else if (nextX < 5) {
          nextX = 5;
          nextDir = 1;
        }

        // Add minor vertical wiggle
        const nextY = 75 + Math.sin(nextX * 0.5) * 5;

        setBug1Direction(nextDir);
        return { x: nextX, y: nextY };
      });
    }, 50);

    return () => clearInterval(interval);
  }, [bugModeActive, bug1Squashed, bug1Direction]);

  // SQA Simulated Assertion Engine
  const runLocalHealthChecks = () => {
    setTestState('running');
    setTestStep(0);
    setTestLogs([]);

    const steps = [
      '⚡ BOOT: Starting local browser environment check...',
      '🔍 ANALYZING DOM: Searching for page viewport layout validity...',
      '✓ VIEWPORT: Responsive grid scale factors configured perfectly.',
      '🔍 SECURITY: Checking JWT local access profiles...',
      '✓ JWT CREDENTIALS: Encryption parameters secure.',
      '🔍 PERFORMANCE: Tracking interaction response delay times...',
      '✓ FPS COUNTER: 60.00 frames/sec benchmark passed.',
      '🔍 SQA ASSERT: Verifying layout alignment & content consistency...',
    ];

    let currentStepIdx = 0;
    const interval = setInterval(() => {
      if (currentStepIdx < steps.length) {
        setTestLogs((prev) => [...prev, steps[currentStepIdx]]);
        currentStepIdx++;
        setTestStep(currentStepIdx);
      } else {
        clearInterval(interval);
        
        // Final assertion evaluation
        if (bugModeActive && (!bug1Squashed || !bug2Squashed || !bug3Squashed)) {
          const activeBugsCount = [bug1Squashed, bug2Squashed, bug3Squashed].filter(s => !s).length;
          setTestLogs((prev) => [
            ...prev,
            `✗ SQA ASSERTION FAILED: ${activeBugsCount} deliberate markup issue(s) detected!`,
            `🐞 Bug #1 (Walking Beetle): ${bug1Squashed ? 'Cleaned' : 'CRITICAL BUG ACTIVE'}`,
            `🐞 Bug #2 (Upside Down Title): ${bug2Squashed ? 'Cleaned' : 'WARNING BUG ACTIVE'}`,
            `🐞 Bug #3 (Footer Compilation Token): ${bug3Squashed ? 'Cleaned' : 'INFO BUG ACTIVE'}`,
          ]);
          setTestState('failed');
        } else {
          setTestLogs((prev) => [
            ...prev,
            '✓ SQA ASSERTION SUCCESS: 0 layout defects detected.',
            '🏆 BUILD DEPLOYMENT VERIFICATION SECURED: Ready for prod!',
          ]);
          setTestState('success');
        }
      }
    }, 450);
  };

  const handleBug1Click = () => {
    setBug1Squashed(true);
  };

  const handleToggleBugMode = () => {
    if (bugModeActive) {
      // Disable and reset everything
      setBugModeActive(false);
      setBug1Squashed(false);
      setBug2Squashed(false);
      setBug3Squashed(false);
      setTestState('idle');
      setTestLogs([]);
    } else {
      setBugModeActive(true);
      setBug1Squashed(false);
      setBug2Squashed(false);
      setBug3Squashed(false);
      setTestState('idle');
      setTestLogs([]);
    }
  };

  const allBugsSquashed = bugModeActive && bug1Squashed && bug2Squashed && bug3Squashed;

  return (
    <>
      {/* Floating crawling caterpillar (Bug 1) when active */}
      {bugModeActive && !bug1Squashed && (
        <motion.div
          style={{ left: `${bug1Position.x}%`, top: `${bug1Position.y}%` }}
          className="fixed z-[100] cursor-pointer flex flex-col items-center select-none group"
          onClick={handleBug1Click}
          whileHover={{ scale: 1.2 }}
          title="Click to squash this bug!"
        >
          {/* Walking insect body */}
          <div className="relative bg-red-600/20 px-2 py-1.5 rounded-full border border-red-500/40 backdrop-blur-md flex items-center gap-1 shadow-lg shadow-red-500/20">
            <span className="text-sm">🐞</span>
            <span className="font-mono text-[7px] font-bold text-red-400 group-hover:inline hidden">Bug_1.exe</span>
          </div>
          {/* Animated legs */}
          <div className="flex gap-1.5 -mt-0.5 opacity-60">
            <span className="w-1.5 h-1 bg-red-500 rounded-full animate-bounce" />
            <span className="w-1.5 h-1 bg-red-500 rounded-full animate-bounce delay-100" />
            <span className="w-1.5 h-1 bg-red-500 rounded-full animate-bounce delay-200" />
          </div>
        </motion.div>
      )}

      {/* Launcher Widget */}
      <div className="fixed bottom-24 left-6 z-50 print:hidden">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          id="sqa-widget-launcher"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`relative p-3.5 rounded-full shadow-2xl flex items-center justify-center border transition-all cursor-pointer ${
            bugModeActive 
              ? 'bg-red-950/90 border-red-800 text-red-400 animate-pulse' 
              : 'bg-slate-900/90 border-slate-800 hover:border-slate-700 text-blue-400 hover:text-blue-300'
          } backdrop-blur-md`}
        >
          {/* Little notifications bubble */}
          {bugModeActive && !allBugsSquashed && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white font-mono text-[8px] font-bold flex items-center justify-center animate-bounce">
              {[bug1Squashed, bug2Squashed, bug3Squashed].filter(s => !s).length}
            </span>
          )}
          {allBugsSquashed && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 text-white font-mono text-[8px] font-bold flex items-center justify-center animate-bounce">
              ✓
            </span>
          )}
          <Bug className="w-5 h-5" />
        </motion.button>
      </div>

      {/* Control panel HUD Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: -50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -50, scale: 0.95 }}
            className="fixed bottom-36 left-6 z-50 max-w-sm w-full bg-slate-900/95 border border-slate-800 rounded-2xl shadow-2xl backdrop-blur-xl flex flex-col overflow-hidden font-sans print:hidden text-slate-300"
            id="sqa-widget-hud-panel"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-blue-400" />
                <span className="font-mono text-[11px] font-bold tracking-widest uppercase text-blue-400">
                  SQA Sandbox Simulation v1.2
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                id="sqa-hud-close-button"
                className="p-1 rounded bg-slate-900 hover:bg-slate-800 text-slate-500 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Panel Body scroll area */}
            <div className="p-5 flex-1 flex flex-col gap-5 max-h-[350px] overflow-y-auto">
              {/* Introduction */}
              <div>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Toggle manual bugs around the portfolio to test the interactive diagnostic suite and find hidden visual defects!
                </p>
              </div>

              {/* Bug injector button */}
              <div className="flex flex-col gap-2.5">
                <button
                  onClick={handleToggleBugMode}
                  id="sqa-hud-toggle-bug-mode"
                  className={`w-full py-2.5 rounded-xl font-mono text-xs font-bold tracking-wider uppercase border transition-all cursor-pointer flex items-center justify-center gap-2 ${
                    bugModeActive
                      ? 'bg-red-950/40 border-red-800 hover:bg-red-900/40 text-red-400'
                      : 'bg-blue-600 hover:bg-blue-500 text-white border-blue-500 shadow-md shadow-blue-500/10'
                  }`}
                >
                  <Bug className="w-4 h-4 animate-spin-slow" />
                  <span>{bugModeActive ? 'Disable Bug Simulator' : 'Inject Simulated Bugs 🐞'}</span>
                </button>

                {bugModeActive && (
                  <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex flex-col gap-2">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-slate-500">Defect Checklist:</span>
                    
                    {/* Bug 1 Checklist item */}
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-400">1. Beetle crawling at screen edge</span>
                      {bug1Squashed ? (
                        <span className="text-emerald-400 font-bold flex items-center gap-0.5"><Check className="w-3.5 h-3.5" /> Squashed</span>
                      ) : (
                        <span className="text-red-400 font-bold animate-pulse">CRAWLING</span>
                      )}
                    </div>

                    {/* Bug 2 Checklist item */}
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-400">2. Upside-down About Me heading</span>
                      {bug2Squashed ? (
                        <span className="text-emerald-400 font-bold flex items-center gap-0.5"><Check className="w-3.5 h-3.5" /> Repaired</span>
                      ) : (
                        <span className="text-red-400 font-bold animate-pulse">DEFECTIVE</span>
                      )}
                    </div>

                    {/* Bug 3 Checklist item */}
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-400">3. Corrupted compilation footer token</span>
                      {bug3Squashed ? (
                        <span className="text-emerald-400 font-bold flex items-center gap-0.5"><Check className="w-3.5 h-3.5" /> Recompiled</span>
                      ) : (
                        <span className="text-red-400 font-bold animate-pulse">CORRUPTED</span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Diagnosis Console simulation area */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-slate-500 uppercase">Interactive Diagnostics:</span>
                  <button
                    onClick={runLocalHealthChecks}
                    disabled={testState === 'running'}
                    id="sqa-hud-run-checks"
                    className="px-2 py-1 rounded bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white transition-all font-mono text-[9px] font-bold flex items-center gap-1 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <Play className="w-2.5 h-2.5" />
                    <span>Run Verification</span>
                  </button>
                </div>

                {testState === 'idle' ? (
                  <div className="h-28 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-center p-4">
                    <span className="font-mono text-[9px] text-slate-600">Run verification to execute automated testing assertions on page.</span>
                  </div>
                ) : (
                  <div className="h-28 rounded-xl bg-slate-950 border border-slate-800 p-3 overflow-y-auto font-mono text-[9px] leading-relaxed text-slate-400 flex flex-col gap-1">
                    {testLogs.map((log, index) => {
                      const isError = log.startsWith('✗');
                      const isSuccess = log.startsWith('✓') || log.includes('SUCCESS') || log.includes('Ready');
                      const isBoot = log.startsWith('⚡');
                      return (
                        <div
                          key={index}
                          className={
                            isError
                              ? 'text-red-500 font-bold'
                              : isSuccess
                                ? 'text-emerald-400 font-bold'
                                : isBoot
                                  ? 'text-blue-400 font-bold'
                                  : 'text-slate-400'
                          }
                        >
                          {log}
                        </div>
                      );
                    })}
                    {testState === 'running' && (
                      <div className="text-blue-400 animate-pulse font-bold flex items-center gap-1">
                        <RefreshCw className="w-2.5 h-2.5 animate-spin" />
                        <span>Analysing DOM selectors...</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Success celebration certification overlay */}
              <AnimatePresence>
                {allBugsSquashed && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-800/40 text-center flex flex-col items-center justify-center gap-1.5"
                    id="sqa-widget-success-card"
                  >
                    <Sparkles className="w-7 h-7 text-emerald-400 animate-bounce" />
                    <h4 className="text-slate-100 font-bold text-xs">All Defects Squashed!</h4>
                    <p className="text-[10px] text-slate-400 leading-normal">
                      Excellent manual testing efficiency! You have secured the **Senior Bug Hunter** badge.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
