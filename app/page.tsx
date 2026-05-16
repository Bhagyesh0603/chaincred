"use client";

import { useAccount } from "wagmi";
import { ConnectWalletButton } from "@/components/connect-button";
import { motion } from "framer-motion";

export default function Home() {
  const { isConnected } = useAccount();

  if (!isConnected) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-12 text-center max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60 mb-6">
            GigChain
            <br />
            Gasless Freelancing.
          </h1>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            Freelancers post gigs. Clients pay. Payments lock in escrow. Work gets done. Payment releases. All gasless. All on-chain.
          </p>
          <div className="flex justify-center">
            <ConnectWalletButton />
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col p-6 sm:p-12 max-w-6xl mx-auto w-full">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold mb-2">Marketplace</h2>
          <p className="text-muted-foreground">Hire talent. Pay with Mock USD via UGF Escrow.</p>
        </div>
        <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2.5 rounded-xl font-medium transition-colors">
          Post a Gig
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Placeholder Gigs */}
        <div className="glass p-6 rounded-2xl border border-white/5">
           <h3 className="font-bold text-lg mb-2">Design a Modern Logo</h3>
           <p className="text-muted-foreground text-sm mb-4">I will design a sleek, minimalist logo for your Web3 startup.</p>
           <div className="flex justify-between items-center mt-4 pt-4 border-t border-white/10">
              <span className="font-bold text-xl text-primary">$50</span>
              <button className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                 Hire & Lock Escrow
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}
