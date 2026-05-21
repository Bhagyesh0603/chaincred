'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface AIQAModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
  gigTitle: string;
}

export function AIQAModal({ isOpen, onClose, onComplete, gigTitle }: AIQAModalProps) {
  const [logs, setLogs] = useState<string[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setLogs([]);
      setIsScanning(true);
      setScanComplete(false);
      setScore(0);
      runSimulatedScan();
    }
  }, [isOpen]);

  const runSimulatedScan = async () => {
    const fakeLogs = [
      "Initializing AI-Driven Quality Assurance Matrix...",
      "Cloning freelancer deliverable repository...",
      "Running Static Application Security Testing (SAST)...",
      "[✓] Zero-Day vulnerability scan: PASSED",
      "Analyzing code semantics with LLM model [GPT-4-Turbo]...",
      "[✓] Best practices & linting: PASSED",
      "Generating automated unit tests...",
      "Running test suite: 124 tests passed, 0 failed.",
      "Calculating Final Deliverable Quality Score...",
      "Done."
    ];

    let currentLog = 0;
    
    // play a terminal typing sound if we had one, but we'll stick to visuals
    const interval = setInterval(() => {
      if (currentLog < fakeLogs.length) {
        if (fakeLogs[currentLog]) {
          setLogs((prev) => [...prev, fakeLogs[currentLog]]);
        }
        
        if (currentLog === fakeLogs.length - 1) {
          clearInterval(interval);
          setIsScanning(false);
          // Animate score from 0 to 98
          let currentScore = 0;
          const scoreInterval = setInterval(() => {
            currentScore += 2;
            if (currentScore >= 98) {
              setScore(98);
              setScanComplete(true);
              clearInterval(scoreInterval);
            } else {
              setScore(currentScore);
            }
          }, 30);
        }
        currentLog++;
      }
    }, 600); // add a log every 600ms
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="w-full max-w-2xl bg-[#0B1120] border border-[#1E293B] rounded-2xl p-6 shadow-2xl relative overflow-hidden"
      >
        {/* Holographic Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center p-[2px]">
              <div className="w-full h-full bg-[#0B1120] rounded-[10px] flex items-center justify-center">
                <svg className="w-5 h-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">AI Deliverable QA</h2>
              <p className="text-xs text-slate-400 font-mono mt-1">Target: {gigTitle}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-500 hover:text-white transition"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Terminal Window */}
        <div className="bg-[#020617] border border-[#1E293B] rounded-xl p-4 font-mono text-sm h-64 overflow-y-auto mb-6 shadow-inner relative">
          <div className="flex items-center gap-2 mb-4 text-slate-500 border-b border-[#1E293B] pb-2">
            <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
            <span className="ml-2 text-xs">AI-Core Terminal v2.1.0</span>
          </div>
          
          <div className="space-y-2">
            <AnimatePresence>
              {logs.map((log, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex items-start gap-2 ${(log || '').includes('PASSED') ? 'text-emerald-400' : 'text-slate-300'}`}
                >
                  <span className="text-blue-500 select-none">{'>'}</span>
                  <span>{log}</span>
                </motion.div>
              ))}
              {isScanning && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  className="w-2 h-4 bg-blue-500 inline-block ml-4"
                />
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Results Area */}
        {scanComplete && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/30 rounded-xl p-4 flex items-center justify-between"
          >
            <div>
              <h3 className="text-emerald-400 font-bold mb-1 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Deliverable Approved
              </h3>
              <p className="text-slate-300 text-sm">The code meets all quality standards.</p>
            </div>
            
            <div className="text-right flex items-center gap-4">
              <div className="text-center">
                <div className="text-3xl font-black text-white">{score}</div>
                <div className="text-[10px] text-emerald-400 font-mono uppercase tracking-widest">Quality Score</div>
              </div>
              <button 
                onClick={onComplete}
                className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-6 py-3 rounded-lg font-bold shadow-[0_0_20px_rgba(16,185,129,0.3)] transition"
              >
                Proceed to Release
              </button>
            </div>
          </motion.div>
        )}
        
        {/* Background Decorative glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none -z-10" />
      </motion.div>
    </div>
  );
}
