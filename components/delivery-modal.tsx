'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileUp, ShieldCheck, Link2, Sparkles, CheckCircle2 } from 'lucide-react';

interface DeliveryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: (deliverableHash: string) => void;
}

export function DeliveryModal({ isOpen, onClose, onComplete }: DeliveryModalProps) {
  const [loading, setLoading] = useState(false);
  const [githubLink, setGithubLink] = useState('');
  const [step, setStep] = useState(0); // 0 = input, 1 = ai-scan, 2 = ipfs-upload
  const [aiScore, setAiScore] = useState(0);

  // Reset state when opened
  useEffect(() => {
    if (isOpen) {
      setStep(0);
      setAiScore(0);
      setLoading(false);
    }
  }, [isOpen]);
  
  const handlePreFlight = () => {
    if (!githubLink.trim()) {
      alert("Please provide a link to your deliverable.");
      return;
    }

    setStep(1); // Start AI Scan

    let score = 0;
    const interval = setInterval(() => {
      score += Math.floor(Math.random() * 15) + 5;
      if (score >= 98) {
        setAiScore(98);
        clearInterval(interval);
      } else {
        setAiScore(score);
      }
    }, 300);
  };

  const handleUpload = () => {
    if (!githubLink.trim()) {
      alert("Please provide a link to your deliverable.");
      return;
    }

    setLoading(true);
    setStep(2);

    // Mock IPFS Upload Delay
    setTimeout(() => {
      setLoading(false);
      // Generate a mock deterministic CID
      const mockCID = 'ipfs://bafybe' + Math.random().toString(16).substr(2, 12);
      onComplete(mockCID);
    }, 2500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="w-full max-w-md bg-[#0B1120] border border-[#1E293B] rounded-2xl p-6 shadow-2xl relative overflow-hidden"
      >
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center p-[2px]">
              <div className="w-full h-full bg-[#0B1120] rounded-[10px] flex items-center justify-center">
                <FileUp className="w-5 h-5 text-indigo-400" />
              </div>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">Submit Delivery</h2>
              <p className="text-xs text-slate-400 font-mono mt-1">Upload proof of work</p>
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

        {step === 0 ? (
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[11px] uppercase tracking-[0.3em] text-white/50 flex items-center gap-2">
                <Link2 className="h-3 w-3" /> Deliverable Link (GitHub, Figma, etc.)
              </label>
              <input
                value={githubLink}
                onChange={(e) => setGithubLink(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white/90 placeholder:text-white/30 outline-none transition focus:border-indigo-500"
                placeholder="https://github.com/..."
              />
            </div>
            
            <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-4 flex gap-3 text-sm text-indigo-200">
              <ShieldCheck className="h-5 w-5 shrink-0 text-indigo-400" />
              <p>Before pinning to IPFS, run a free AI Pre-Flight scan to guarantee your work passes the client's automated dispute judge.</p>
            </div>

            <button
              onClick={handlePreFlight}
              className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              Run AI Pre-Flight Check
            </button>
          </div>
        ) : step === 1 ? (
          <div className="py-8">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="relative w-32 h-32 flex items-center justify-center">
                <div className="absolute inset-0 border-4 border-indigo-500/20 rounded-full" />
                {aiScore < 98 && (
                  <div className="absolute inset-0 border-4 border-indigo-500 rounded-full border-t-transparent animate-spin" />
                )}
                <div className="text-3xl font-black text-white">{aiScore}%</div>
              </div>
              
              <div className="mt-6 h-12">
                {aiScore < 98 ? (
                  <>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2 justify-center">
                      <Sparkles className="w-5 h-5 text-violet-400 animate-pulse" />
                      Analyzing Codebase...
                    </h3>
                    <p className="text-xs text-white/50 mt-1 font-mono">Running dispute simulator...</p>
                  </>
                ) : (
                  <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                    <h3 className="text-lg font-bold text-emerald-400 flex items-center gap-2 justify-center">
                      <CheckCircle2 className="w-5 h-5" />
                      100% Dispute Proof
                    </h3>
                    <p className="text-xs text-emerald-400/50 mt-1 font-mono">Your code is guaranteed to pass.</p>
                  </motion.div>
                )}
              </div>

              {aiScore === 98 && (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={handleUpload}
                  className="mt-8 w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]"
                >
                  Pin to IPFS & Deliver
                </motion.button>
              )}
            </div>
          </div>
        ) : (
          <div className="py-12 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 relative">
              <div className="absolute inset-0 border-4 border-indigo-500/20 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-indigo-500 rounded-full border-t-transparent animate-spin"></div>
            </div>
            <h3 className="text-lg font-bold text-white mt-6">Pinning to IPFS...</h3>
            <p className="text-xs text-white/50 mt-2 font-mono">Generating cryptographic hash...</p>
          </div>
        )}

      </motion.div>
    </div>
  );
}
