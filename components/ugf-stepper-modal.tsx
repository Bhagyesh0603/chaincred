"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Loader2, Lock, Shield, Sparkles, AlertCircle, ArrowUpRight, Coins } from "lucide-react";
import confetti from "canvas-confetti";
import { audio } from "@/lib/audio";

type UGFStep = {
  id: number;
  label: string;
  sublabel: string;
  status: "idle" | "loading" | "completed";
};

type UGFStepperModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  price: string;
  actionType: "post" | "lock" | "release";
  onComplete: () => void;
};

export function UGFStepperModal({
  isOpen,
  onClose,
  title,
  price,
  actionType,
  onComplete,
}: UGFStepperModalProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [steps, setSteps] = useState<UGFStep[]>([
    {
      id: 1,
      label: "Preparing Payload",
      sublabel: "Formatting smart contract parameters and payload",
      status: "idle",
    },
    {
      id: 2,
      label: "Contacting Paymaster",
      sublabel: "Checking gas quota & gas fee sponsorship limits",
      status: "idle",
    },
    {
      id: 3,
      label: "Gas Sponsorship Approved",
      sublabel: "UGF Paymaster sponsoring gas via TYI_MOCK_USD",
      status: "idle",
    },
    {
      id: 4,
      label: "Relaying to Base Sepolia",
      sublabel: "Submitting sponsored transaction to the blockchain relayer",
      status: "idle",
    },
    {
      id: 5,
      label: "Escrow State Synced",
      sublabel: "Verifying block inclusion and indexing on-chain state",
      status: "idle",
    },
  ]);

  const [txHash, setTxHash] = useState("");

  useEffect(() => {
    if (!isOpen) {
      setCurrentStepIndex(0);
      setTxHash("");
      setSteps((prev) => prev.map((s) => ({ ...s, status: "idle" })));
      return;
    }

    // Play initial micro-interaction click
    audio.playClick();

    // Generate a beautiful mock Tx hash
    const generatedHash = `0x2c7f${Array.from({ length: 60 }, () =>
      Math.floor(Math.random() * 16).toString(16)
    ).join("")}`;
    setTxHash(generatedHash);

    let currentIdx = 0;
    
    // Initial delay for preparing payload
    setSteps((prev) => {
      const copy = [...prev];
      copy[0].status = "loading";
      return copy;
    });

    const interval = setInterval(() => {
      setSteps((prev) => {
        const copy = [...prev];
        // Mark current as completed
        copy[currentIdx].status = "completed";
        
        // Custom sound indicators for key actions
        if (actionType === "lock" && currentIdx === 2) {
          audio.playLock();
        } else {
          audio.playClick();
        }

        // Mark next as loading if exists
        if (currentIdx + 1 < copy.length) {
          copy[currentIdx + 1].status = "loading";
          setCurrentStepIndex(currentIdx + 1);
        } else {
          // Completed all steps!
          clearInterval(interval);
          if (actionType === "release") {
            audio.playRelease();
          } else {
            audio.playSuccess();
          }
          triggerSuccess();
        }
        return copy;
      });
      currentIdx++;
    }, 1200);

    return () => clearInterval(interval);
  }, [isOpen, actionType]);

  const triggerSuccess = () => {
    // School burst confetti
    const duration = 2 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#7c3aed", "#10b981", "#3b82f6", "#ffffff"]
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#7c3aed", "#10b981", "#3b82f6", "#ffffff"]
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      } else {
        // Delay a bit and trigger callback
        setTimeout(() => {
          onComplete();
        }, 1000);
      }
    })();
  };

  const isFinished = steps.every((s) => s.status === "completed");

  const getActionText = () => {
    switch (actionType) {
      case "post":
        return "Gasless Gig Posting";
      case "lock":
        return "Escrow Deposit Lock";
      case "release":
        return "Escrow Payment Release";
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={isFinished ? undefined : onClose}
          className="absolute inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-white/10 bg-zinc-950 p-6 sm:p-8 shadow-[0_0_50px_rgba(124,58,237,0.15)] z-10"
        >
          {/* Neon Top Line */}
          <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-violet-600 via-emerald-500 to-indigo-600" />

          {/* Glowing background blob */}
          <div className="pointer-events-none absolute -top-24 -left-24 h-48 w-48 rounded-full bg-violet-600/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-48 w-48 rounded-full bg-emerald-500/10 blur-3xl" />

          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-violet-300">
                <Sparkles className="h-3 w-3 animate-pulse" />
                UGF Gasless Routing Protocol
              </span>
              <h3 className="font-display text-2xl font-semibold text-white mt-3">
                {getActionText()}
              </h3>
            </div>
            
            <div className="text-right">
              <div className="text-[10px] uppercase tracking-[0.2em] text-white/40">Amount</div>
              <div className="text-xl font-bold text-emerald-400">
                {price} <span className="text-xs text-white/60">USDC</span>
              </div>
            </div>
          </div>

          <div className="mt-2 text-xs text-white/60 font-medium italic border-l-2 border-white/20 pl-3 py-1">
            "{title}"
          </div>

          {/* Stepper Process */}
          <div className="mt-8 space-y-5">
            {steps.map((step, idx) => {
              const isActive = step.status === "loading";
              const isCompleted = step.status === "completed";
              
              return (
                <div
                  key={step.id}
                  className={`flex gap-4 relative transition-all duration-300 ${
                    isActive ? "opacity-100 scale-[1.02]" : isCompleted ? "opacity-80" : "opacity-45"
                  }`}
                >
                  {/* Left Connector Line */}
                  {idx < steps.length - 1 && (
                    <div
                      className={`absolute left-[15px] top-8 bottom-[-20px] w-[2px] transition-all duration-300 ${
                        isCompleted ? "bg-emerald-500" : "bg-white/10"
                      }`}
                    />
                  )}

                  {/* Indicator Icon */}
                  <div className="relative z-10 shrink-0">
                    {isCompleted ? (
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-black shadow-[0_0_15px_rgba(16,185,129,0.4)]">
                        <Check className="h-4. w-4 stroke-[3px]" />
                      </div>
                    ) : isActive ? (
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-600 text-white shadow-[0_0_15px_rgba(124,58,237,0.4)] animate-pulse">
                        <Loader2 className="h-4. w-4 animate-spin" />
                      </div>
                    ) : (
                      <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-zinc-900 text-white/40 text-xs font-semibold">
                        {step.id}
                      </div>
                    )}
                  </div>

                  {/* Step Text Info */}
                  <div className="space-y-1">
                    <h4
                      className={`text-sm font-semibold transition-colors duration-300 ${
                        isActive ? "text-violet-300" : isCompleted ? "text-emerald-400" : "text-white/80"
                      }`}
                    >
                      {step.label}
                    </h4>
                    <p className="text-xs text-white/50">{step.sublabel}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* High-tech info panel */}
          <div className="mt-8 rounded-2xl border border-white/5 bg-white/[0.02] p-4 text-xs space-y-2.5 relative overflow-hidden">
            <div className="flex justify-between items-center text-white/50">
              <span className="flex items-center gap-1.5">
                <Coins className="h-3.5 w-3.5 text-violet-400" />
                Gas Paymaster Account:
              </span>
              <span className="font-mono text-[10px] text-white/80 bg-white/5 px-2 py-0.5 rounded">
                0xugf...paymaster (Base Sepolia)
              </span>
            </div>

            <div className="flex justify-between items-center text-white/50">
              <span className="flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-emerald-400" />
                Sponsorship Token:
              </span>
              <span className="font-mono text-[10px] text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                TYI_MOCK_USD
              </span>
            </div>

            <div className="flex justify-between items-center text-white/50">
              <span className="flex items-center gap-1.5">
                <Shield className="h-3.5 w-3.5 text-blue-400" />
                UGF Gas Savings:
              </span>
              <span className="text-emerald-400 font-semibold flex items-center gap-1">
                <span>0.00048 ETH</span>
                <span className="text-[10px] text-white/40">($1.62 sponsored)</span>
              </span>
            </div>

            {txHash && (
              <div className="flex justify-between items-center text-white/50 pt-2 border-t border-white/5">
                <span className="flex items-center gap-1.5">
                  <ArrowUpRight className="h-3.5 w-3.5 text-indigo-400" />
                  Tx Hash:
                </span>
                <a
                  href={`https://sepolia.basescan.org/tx/${txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[9px] text-indigo-300 hover:underline max-w-[200px] truncate"
                >
                  {txHash.substring(0, 16)}...{txHash.substring(txHash.length - 12)}
                </a>
              </div>
            )}
          </div>

          {/* Status footer message */}
          <div className="mt-6 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.25em] text-white/40 text-center">
            {isFinished ? (
              <span className="text-emerald-400 font-bold animate-pulse">
                Transaction Successful! Relayed.
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Loader2 className="h-3 w-3 animate-spin text-violet-400" />
                DO NOT REFRESH OR CLOSE WALLET
              </span>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
