import { PrismaClient } from '@prisma/client';
import { ShieldCheck, Trophy, Target, FileCode, CheckCircle2, Hexagon, Star } from 'lucide-react';
import Link from 'next/link';

const prisma = new PrismaClient();

export default async function FreelancerProfile({ params }: { params: { address: string } }) {
  const address = params.address;

  // Fetch all orders where this address was the freelancer
  const orders = await prisma.order.findMany({
    where: { freelancer: address },
    include: { gig: true },
    orderBy: { id: 'desc' }
  });

  const completedOrders = orders.filter(o => o.status === 'completed' || o.status === 'disputed_released');
  const totalEarned = completedOrders.reduce((sum, order) => sum + order.amount, 0);
  
  // Calculate Trust Score (Basic MVP logic)
  let trustScore = 70; // baseline
  trustScore += completedOrders.length * 5;
  const disputedRefunded = orders.filter(o => o.status === 'disputed_refunded').length;
  trustScore -= disputedRefunded * 15;
  if (trustScore > 99) trustScore = 99;
  if (trustScore < 20) trustScore = 20;

  // Generate SBT Badge Tier
  let sbtTier = 'Bronze';
  if (completedOrders.length >= 2) sbtTier = 'Silver';
  if (completedOrders.length >= 5) sbtTier = 'Gold';
  if (completedOrders.length >= 10) sbtTier = 'Diamond';

  return (
    <div className="relative overflow-hidden min-h-screen">
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40" />
      <div className="pointer-events-none absolute top-[-20%] left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(79,70,229,0.25),rgba(0,0,0,0)_60%)] blur-3xl" />

      <div className="relative max-w-5xl mx-auto px-6 sm:px-10 pt-28 pb-20 flex flex-col gap-8">
        
        <Link href="/dashboard" className="text-[10px] uppercase tracking-[0.2em] text-white/50 hover:text-white transition">
          ← Back to Dashboard
        </Link>

        {/* Profile Header */}
        <div className="glass-panel rounded-3xl p-8 border border-indigo-500/20 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex flex-col md:flex-row gap-8 items-start md:items-center justify-between relative z-10">
            <div className="flex items-center gap-6">
              {/* Avatar Hash */}
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 p-[2px] shadow-[0_0_30px_rgba(99,102,241,0.3)]">
                <div className="w-full h-full bg-black rounded-[14px] flex items-center justify-center font-mono text-2xl text-white">
                  {address.substring(2, 4).toUpperCase()}
                </div>
              </div>
              
              <div>
                <h1 className="text-2xl font-bold text-white font-mono flex items-center gap-3">
                  {address.substring(0, 8)}...{address.slice(-6)}
                  <ShieldCheck className="h-6 w-6 text-indigo-400" />
                </h1>
                <div className="mt-2 flex gap-3">
                  <span className="text-xs text-white/50 bg-white/5 px-3 py-1 rounded-full border border-white/10 uppercase tracking-widest">
                    Web3 Developer
                  </span>
                  <span className="text-xs text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 uppercase tracking-widest flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Available for Work
                  </span>
                </div>
              </div>
            </div>

            {/* Zero Knowledge Trust Score */}
            <div className="bg-black/50 border border-white/10 rounded-2xl p-4 flex gap-6">
              <div className="text-center">
                <div className="text-3xl font-black text-white">{trustScore}<span className="text-sm text-white/40 font-normal">%</span></div>
                <div className="text-[9px] uppercase tracking-widest text-indigo-300 mt-1">ZK Trust Score</div>
              </div>
              <div className="w-[1px] bg-white/10" />
              <div className="text-center">
                <div className="text-3xl font-black text-emerald-400">${totalEarned}</div>
                <div className="text-[9px] uppercase tracking-widest text-white/40 mt-1">Total Earned</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Soulbound Token Reputation */}
          <div className="lg:col-span-1 glass-panel rounded-3xl p-6 flex flex-col items-center text-center space-y-4">
            <h3 className="text-xs uppercase tracking-widest text-white/50 w-full text-left">Soulbound Credentials</h3>
            
            <div className="relative py-8">
              <div className="absolute inset-0 bg-amber-500/20 blur-2xl rounded-full" />
              <Hexagon className="h-32 w-32 text-amber-500 relative z-10 drop-shadow-[0_0_15px_rgba(245,158,11,0.5)]" strokeWidth={1} />
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <Trophy className="h-10 w-10 text-white" />
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-amber-500">{sbtTier} Status</h2>
              <p className="text-[10px] uppercase tracking-widest text-white/40 mt-2 leading-relaxed">
                Immutable On-Chain Reputation.<br/>Verified by Smart Contract.
              </p>
            </div>

            <div className="w-full bg-white/5 rounded-xl p-3 flex justify-between items-center border border-white/10 mt-4 text-sm">
              <span className="text-white/50">Completed Gigs</span>
              <span className="font-bold text-white">{completedOrders.length}</span>
            </div>
          </div>

          {/* Work History */}
          <div className="lg:col-span-2 glass-panel rounded-3xl p-6">
            <h3 className="text-xs uppercase tracking-widest text-white/50 mb-6">Verified Work History</h3>
            
            <div className="space-y-4">
              {orders.length === 0 ? (
                <div className="text-center py-10 text-white/30 text-sm font-mono">No work history found on-chain.</div>
              ) : (
                orders.map(order => (
                  <div key={order.id} className="bg-black/40 border border-white/5 rounded-2xl p-5 flex flex-col sm:flex-row justify-between gap-4">
                    <div>
                      <h4 className="text-white font-semibold">{order.gig.title}</h4>
                      <div className="flex items-center gap-3 mt-2 text-xs">
                        <span className="text-indigo-400 font-mono bg-indigo-500/10 px-2 py-0.5 rounded">
                          {order.amount} USDC
                        </span>
                        
                        {order.status === 'completed' || order.status === 'disputed_released' ? (
                          <span className="text-emerald-400 flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Successfully Delivered
                          </span>
                        ) : order.status === 'disputed_refunded' ? (
                          <span className="text-rose-400 flex items-center gap-1">
                            <Target className="w-3.5 h-3.5" /> Refunded to Client
                          </span>
                        ) : (
                          <span className="text-amber-400 flex items-center gap-1">
                            <FileCode className="w-3.5 h-3.5" /> In Progress
                          </span>
                        )}
                      </div>
                    </div>

                    {order.deliverableUrl && (
                      <div className="flex flex-col items-end justify-center">
                        <span className="text-[9px] uppercase tracking-widest text-white/30 mb-1">IPFS Deliverable</span>
                        <a href="#" className="text-xs font-mono text-indigo-300 hover:text-indigo-200">
                          {order.deliverableUrl.substring(0, 14)}...
                        </a>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}