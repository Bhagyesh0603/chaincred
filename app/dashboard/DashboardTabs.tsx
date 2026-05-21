"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { 
  Activity, 
  Terminal, 
  TrendingDown, 
  ShieldCheck, 
  Zap, 
  Coins, 
  FileCode, 
  CheckCircle2, 
  Flame,
  LineChart,
  BrainCircuit,
  TrendingUp,
  Target
} from "lucide-react";
import GigActionButtons from "./GigActionButtons";
import { audio } from "@/lib/audio";

type GigItem = {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  active: boolean;
  imageUrl?: string;
  freelancer: string;
  orders: any[];
};

type DashboardTabsProps = {
  gigs: GigItem[];
};

export default function DashboardTabs({ gigs }: DashboardTabsProps) {
  const [activeTab, setActiveTab] = useState<"gigs" | "ugf" | "analytics">("gigs");
  const [logs, setLogs] = useState<string[]>([
    "[16:04:11] [UGF-Relayer] Gas Sponsorship daemon initialized on Base Sepolia (ChainId: 84532)",
    "[16:04:15] [UGF-Paymaster] Connecting to TYI_MOCK_USD Contract (0x27DC1C167AeF232bb1e21073304B526726a8727e)",
    "[16:04:18] [UGF-Paymaster] Paymaster pool status: ACTIVE (Balance: 24,500 USDC)",
    "[16:04:22] [UGF-Relayer] Ready to sponsor transactions..."
  ]);
  const logTerminalRef = useRef<HTMLDivElement>(null);

  // Live log simulation
  useEffect(() => {
    if (activeTab !== "ugf") return;

    const phrases = [
      () => `[${new Date().toLocaleTimeString()}] [UGF-Relayer] Received gasless request from user 0xe71DAeDB3395c74764682F13E7c5B47D111BeADE`,
      () => `[${new Date().toLocaleTimeString()}] [UGF-Paymaster] Gas Fee sponsored: 0.00045 ETH ($1.52) -> converted to 1.52 USDC`,
      () => `[${new Date().toLocaleTimeString()}] [UGF-Paymaster] Paid sponsorship from paymaster using TYI_MOCK_USD`,
      () => `[${new Date().toLocaleTimeString()}] [UGF-Relayer] Tx successfully submitted. Hash: 0x${Math.random().toString(16).substr(2, 8)}...`,
      () => `[${new Date().toLocaleTimeString()}] [Base-Sepolia] Block confirmed. Transaction indexed successfully.`,
      () => `[${new Date().toLocaleTimeString()}] [UGF-Paymaster] Current sponsorship efficiency: 100% saved (0 ETH paid by client)`
    ];

    const interval = setInterval(() => {
      const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)]();
      setLogs((prev) => [...prev.slice(-15), randomPhrase]); // Keep last 15 logs
      if (typeof window !== "undefined") {
        audio.playScanner();
      }
    }, 4500);

    return () => clearInterval(interval);
  }, [activeTab]);

  // Scroll to bottom of terminal
  useEffect(() => {
    if (logTerminalRef.current) {
      logTerminalRef.current.scrollTop = logTerminalRef.current.scrollHeight;
    }
  }, [logs]);

  const handleTabChange = (tab: "gigs" | "ugf" | "analytics") => {
    setActiveTab(tab);
    audio.playClick();
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Interactive Cyber Tab Switcher */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleTabChange("gigs")}
            className={`relative px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.25em] transition ${
              activeTab === "gigs" ? "text-white" : "text-white/40 hover:text-white/70"
            }`}
          >
            My Workspace
            {activeTab === "gigs" && (
              <motion.div
                layoutId="activeTabUnderline"
                className="absolute inset-x-0 bottom-[-17px] h-[2px] bg-gradient-to-r from-violet-600 to-indigo-500"
              />
            )}
          </button>
          
          <button
            onClick={() => handleTabChange("ugf")}
            className={`relative px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.25em] transition flex items-center gap-2 ${
              activeTab === "ugf" ? "text-violet-300" : "text-white/40 hover:text-white/70"
            }`}
          >
            <Activity className="h-3.5 w-3.5 animate-pulse text-violet-400" />
            UGF Paymaster Telemetry
            {activeTab === "ugf" && (
              <motion.div
                layoutId="activeTabUnderline"
                className="absolute inset-x-0 bottom-[-17px] h-[2px] bg-gradient-to-r from-violet-600 to-indigo-500"
              />
            )}
          </button>

          <button
            onClick={() => handleTabChange("analytics")}
            className={`relative px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.25em] transition flex items-center gap-2 ${
              activeTab === "analytics" ? "text-emerald-300" : "text-white/40 hover:text-white/70"
            }`}
          >
            <LineChart className="h-3.5 w-3.5 text-emerald-400" />
            Freelancer Analytics
            {activeTab === "analytics" && (
              <motion.div
                layoutId="activeTabUnderline"
                className="absolute inset-x-0 bottom-[-17px] h-[2px] bg-gradient-to-r from-emerald-500 to-teal-400"
              />
            )}
          </button>
        </div>
        
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-white/50">
          <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          Base Sepolia Network
        </div>
      </div>

      {/* Workspace Gigs Tab */}
      {activeTab === "gigs" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
          {gigs.length === 0 ? (
            <div className="col-span-full text-center py-16 text-white/50 glass-panel rounded-2xl border border-dashed border-white/10">
              <h3 className="text-base uppercase tracking-[0.2em] font-semibold mb-2">No Gigs Posted Yet</h3>
              <p className="text-xs text-white/40 max-w-sm mx-auto leading-relaxed">
                You haven't posted any gigs. Get started by clicking the "Post a Gig" button above!
              </p>
            </div>
          ) : (
            gigs.map((gig) => (
              <div 
                key={gig.id} 
                className="glass-panel rounded-2xl flex flex-col justify-between relative overflow-hidden transition hover:border-white/20"
              >
                {gig.imageUrl && (
                  <div className="w-full h-32 bg-cover bg-center border-b border-white/10" style={{ backgroundImage: `url(${gig.imageUrl})` }}>
                    <div className="w-full h-full bg-gradient-to-t from-[#0B1120] via-[#0B1120]/50 to-transparent" />
                  </div>
                )}
                <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/15 to-transparent z-10" />
                
                <div className="p-6 pb-2">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-violet-300 bg-violet-500/10 border border-violet-500/20 px-2 py-0.5 rounded">
                      {gig.category || "Development"}
                    </span>
                    <span className="font-semibold text-lg text-white">
                      {gig.price} <span className="text-[11px] uppercase tracking-[0.2em] text-white/40">USDC</span>
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-display text-white mb-2 leading-snug">{gig.title}</h3>
                  <p className="text-xs text-white/60 line-clamp-2 leading-relaxed mb-4">
                    {gig.description}
                  </p>
                </div>

                <div className="p-6 pt-0 mt-auto">
                  <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-3">
                    <div className="flex justify-between items-center text-xs">
                      <div className="flex items-center gap-2">
                        <a 
                          href={`/freelancer/${gig.freelancer}`} 
                          className="text-[10px] uppercase tracking-[0.25em] text-indigo-300 hover:text-indigo-200 font-mono"
                          title={gig.freelancer}
                        >
                          {gig.freelancer.substring(0, 6)}...{gig.freelancer.slice(-4)}
                        </a>
                        <div className="group relative flex items-center justify-center cursor-help">
                          <div className="h-4 w-4 rounded-full bg-indigo-500/20 border border-indigo-400/50 flex items-center justify-center">
                            <ShieldCheck className="h-2.5 w-2.5 text-indigo-400" />
                          </div>
                          <div className="absolute bottom-full mb-2 hidden group-hover:block w-max bg-black/90 border border-indigo-500/30 text-[9px] uppercase tracking-widest text-indigo-300 px-2 py-1 rounded shadow-xl">
                            ZK Proof of Skill: Verified
                          </div>
                        </div>
                      </div>
                      
                      <span className={`inline-flex items-center gap-1.5 text-[9px] uppercase tracking-[0.25em] font-bold ${
                        gig.active ? "text-emerald-400" : "text-amber-400"
                      }`}>
                        <div className={`h-1.5 w-1.5 rounded-full ${gig.active ? "bg-emerald-400 animate-pulse" : "bg-amber-400"}`} />
                        {gig.active ? "Escrow Open" : "Completed"}
                      </span>
                    </div>
                    
                    {/* Fake AI Trust Score */}
                    <div className="flex items-center justify-between bg-black/20 rounded-lg px-3 py-2 border border-white/5">
                      <div className="flex items-center gap-2">
                        <Flame className="h-3 w-3 text-rose-500" />
                        <span className="text-[9px] uppercase tracking-[0.2em] text-white/60">AI Talent Match</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-rose-500 to-amber-500 w-[96%]" />
                        </div>
                        <span className="text-[9px] font-bold text-amber-500">96%</span>
                      </div>
                    </div>
                  </div>
                  
                  <GigActionButtons gig={gig} />
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Advanced UGF Telemetry Dashboard Tab */}
      {activeTab === "ugf" && (
        <div className="space-y-6 pt-2">
          {/* Telemetry Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="glass-panel rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between min-h-[120px]">
              <div className="text-[10px] uppercase tracking-[0.25em] text-white/40 flex items-center justify-between">
                Sponsorship Pool Status
                <Zap className="h-4 w-4 text-violet-400" />
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-emerald-400">ACTIVE</span>
              </div>
              <div className="text-[10px] text-white/60 tracking-wider">
                UGF Paymaster Base-Sepolia
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between min-h-[120px]">
              <div className="text-[10px] uppercase tracking-[0.25em] text-white/40 flex items-center justify-between">
                Total Gas Sponsored
                <Coins className="h-4 w-4 text-emerald-400" />
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-white">$142.80</span>
                <span className="text-[10px] text-emerald-400 font-semibold">USDC</span>
              </div>
              <div className="text-[10px] text-white/60 tracking-wider">
                Sponsorship savings of 100%
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between min-h-[120px]">
              <div className="text-[10px] uppercase tracking-[0.25em] text-white/40 flex items-center justify-between">
                Base Sepolia Savings
                <Flame className="h-4 w-4 text-amber-500 animate-bounce" />
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-white">0.0435</span>
                <span className="text-[10px] text-amber-400 font-semibold">ETH</span>
              </div>
              <div className="text-[10px] text-white/60 tracking-wider">
                No native ETH required
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between min-h-[120px]">
              <div className="text-[10px] uppercase tracking-[0.25em] text-white/40 flex items-center justify-between">
                Sponsorship Efficiency
                <ShieldCheck className="h-4 w-4 text-indigo-400" />
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-white">99.8%</span>
              </div>
              <div className="text-[10px] text-white/60 tracking-wider">
                Stable gas limits sponsored
              </div>
            </div>
          </div>

          {/* High-Tech Comparison Graph Card */}
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] gap-6">
            <div className="glass-panel rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between">
              <div>
                <h3 className="font-display text-lg text-white flex items-center gap-2">
                  <TrendingDown className="h-4 w-4 text-emerald-400" />
                  Gas Sponsorship Comparison
                </h3>
                <p className="text-xs text-white/50 mt-1">
                  Comparing standard network gas fees (paid in ETH) vs UGF sponsored transaction costs (paid in USD) over time.
                </p>
              </div>

              {/* Holographic CSS Chart */}
              <div className="h-48 mt-6 relative flex items-end justify-between px-4 pb-6 border-b border-l border-white/10">
                {/* Standard Gas Graph line (ETH peaks) */}
                <div className="absolute inset-0 flex items-end">
                  <svg className="w-full h-full opacity-35" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path
                      d="M0,90 Q15,40 30,70 T60,20 T90,65 T100,10 L100,100 L0,100 Z"
                      fill="url(#grad-red)"
                    />
                    <path
                      d="M0,90 Q15,40 30,70 T60,20 T90,65 T100,10"
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="2"
                    />
                    <defs>
                      <linearGradient id="grad-red" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                {/* UGF sponsored cost (Perfect flat line / Sponsored zero) */}
                <div className="absolute inset-x-0 bottom-[24px] h-[3px] bg-gradient-to-r from-emerald-500 via-teal-400 to-indigo-500 shadow-[0_0_15px_rgba(16,185,129,0.5)] z-10">
                  <div className="absolute top-[-25px] right-4 bg-emerald-500/10 border border-emerald-500/30 text-[9px] uppercase tracking-[0.2em] font-bold text-emerald-400 px-2 py-0.5 rounded">
                    UGF Sponsored (0 ETH Fees)
                  </div>
                </div>

                {/* Grid markings */}
                <div className="absolute left-[-45px] top-6 text-[8px] tracking-widest text-white/30 uppercase font-mono">HIGH GAS</div>
                <div className="absolute left-[-45px] bottom-6 text-[8px] tracking-widest text-white/30 uppercase font-mono">LOW GAS</div>

                <div className="text-[9px] text-white/40 tracking-wider">Milestone 1</div>
                <div className="text-[9px] text-white/40 tracking-wider">Milestone 2</div>
                <div className="text-[9px] text-white/40 tracking-wider">Milestone 3</div>
                <div className="text-[9px] text-white/40 tracking-wider">Escrow Lock</div>
                <div className="text-[9px] text-white/40 tracking-wider">Release</div>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-white/50">
                <span className="flex items-center gap-1">
                  <div className="h-2 w-2 rounded bg-amber-500" />
                  Standard Gas cost curve (Fluctuates)
                </span>
                <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                  <div className="h-2 w-2 rounded bg-emerald-500" />
                  UGF Sponsorship Cost Savings (100% Free)
                </span>
              </div>
            </div>

            {/* Live UGF Relayer Daemon Terminal Box */}
            <div className="glass-panel rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between">
              <div>
                <h3 className="font-display text-lg text-white flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-violet-400" />
                  UGF Relayer Daemon
                </h3>
                <p className="text-xs text-white/50 mt-1">
                  Real-time blockchain sponsorship events indexed by paymaster.
                </p>
              </div>

              {/* Logs Stream Container */}
              <div 
                ref={logTerminalRef}
                className="h-48 mt-5 overflow-y-auto bg-black/75 rounded-2xl p-4 font-mono text-[9px] text-emerald-300 border border-white/5 space-y-2 scrollbar-thin scrollbar-thumb-white/10"
              >
                {logs.map((log, idx) => (
                  <div key={idx} className="leading-relaxed border-l-2 border-emerald-500/20 pl-2 animate-reveal-fade">
                    {log}
                  </div>
                ))}
              </div>

              <div className="mt-4 flex justify-between items-center text-[10px] text-white/40 uppercase tracking-[0.25em]">
                <span>Status: RUNNING</span>
                <span className="flex items-center gap-1.5 animate-pulse text-emerald-400">
                  <div className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Telemetry Active
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Freelancer Analytics Tab */}
      {activeTab === "analytics" && (
        <div className="space-y-6 pt-2">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* AI Skill Insights */}
            <div className="md:col-span-2 glass-panel rounded-3xl p-6 relative overflow-hidden flex flex-col">
              <div className="absolute right-0 top-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="flex items-center gap-2 mb-6">
                <BrainCircuit className="h-5 w-5 text-emerald-400" />
                <h3 className="font-display text-lg text-white">Gemini Market Insights</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-2xl p-5 flex flex-col gap-3 justify-between">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-emerald-400 font-bold mb-2 flex items-center gap-2">
                      <TrendingUp className="h-3 w-3" /> Skill Trend Alert
                    </div>
                    <p className="text-sm text-white/80 leading-relaxed">
                      Demand for <strong className="text-white">Smart Contract Auditing</strong> is up <span className="text-emerald-400 font-bold">24%</span> this week.
                    </p>
                  </div>
                  <button className="text-[10px] uppercase tracking-widest text-emerald-300 hover:text-emerald-200 bg-emerald-500/10 px-3 py-1.5 rounded-lg w-max transition">
                    Update Gig Descriptions →
                  </button>
                </div>
                
                <div className="bg-violet-500/5 border border-violet-500/20 rounded-2xl p-5 flex flex-col gap-3 justify-between">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-violet-400 font-bold mb-2 flex items-center gap-2">
                      <Target className="h-3 w-3" /> Pricing Suggestion
                    </div>
                    <p className="text-sm text-white/80 leading-relaxed">
                      Your React Development gigs are currently priced <span className="text-violet-400 font-bold">15% below</span> the market average for your reputation tier.
                    </p>
                  </div>
                  <button className="text-[10px] uppercase tracking-widest text-violet-300 hover:text-violet-200 bg-violet-500/10 px-3 py-1.5 rounded-lg w-max transition">
                    Adjust Pricing →
                  </button>
                </div>
              </div>
            </div>

            {/* Earnings Trajectory */}
            <div className="md:col-span-1 glass-panel rounded-3xl p-6 flex flex-col">
              <h3 className="text-[10px] uppercase tracking-[0.25em] text-white/50 mb-1">Total Lifetime Earnings</h3>
              <div className="text-4xl font-black text-white flex items-baseline gap-2 mt-2">
                1,450 <span className="text-sm font-semibold text-emerald-400">USDC</span>
              </div>
              
              <div className="mt-8 flex-1 relative flex flex-col justify-end">
                {/* CSS Bar Chart */}
                <div className="flex items-end justify-between gap-2 h-32 border-b border-white/10 pb-2">
                  <div className="w-full bg-emerald-500/20 hover:bg-emerald-500/40 transition rounded-t-sm h-[30%] relative group">
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block text-[10px] bg-black px-2 py-1 rounded text-white">$120</div>
                  </div>
                  <div className="w-full bg-emerald-500/20 hover:bg-emerald-500/40 transition rounded-t-sm h-[45%] relative group">
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block text-[10px] bg-black px-2 py-1 rounded text-white">$180</div>
                  </div>
                  <div className="w-full bg-emerald-500/30 hover:bg-emerald-500/50 transition rounded-t-sm h-[20%] relative group">
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block text-[10px] bg-black px-2 py-1 rounded text-white">$90</div>
                  </div>
                  <div className="w-full bg-emerald-500/60 hover:bg-emerald-500/80 transition rounded-t-sm h-[80%] relative group shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block text-[10px] bg-black px-2 py-1 rounded text-white">$320</div>
                  </div>
                  <div className="w-full bg-gradient-to-t from-emerald-500/80 to-teal-400 hover:opacity-80 transition rounded-t-sm h-[100%] relative group shadow-[0_0_20px_rgba(16,185,129,0.5)]">
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block text-[10px] bg-black px-2 py-1 rounded text-white">$450</div>
                  </div>
                </div>
                <div className="flex justify-between text-[8px] uppercase tracking-widest text-white/40 mt-2">
                  <span>Jan</span>
                  <span>Feb</span>
                  <span>Mar</span>
                  <span>Apr</span>
                  <span className="text-emerald-400">May</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      )}
    </div>
  );
}
