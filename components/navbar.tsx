"use client";

import { ConnectWalletButton } from "@/components/connect-button";
import Link from "next/link";
import { Briefcase } from "lucide-react";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/10 bg-black/60 backdrop-blur-lg">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2 text-white hover:opacity-80 transition-opacity">
            <Briefcase className="h-6 w-6 text-white" />
            <span className="font-display text-lg font-semibold tracking-tight">GigChain</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-xs uppercase tracking-[0.3em] text-white border-b-2 border-white pb-2"
            >
              Explore
            </Link>
            <Link
              href="/dashboard"
              className="text-xs uppercase tracking-[0.3em] text-white/60 hover:text-white transition-colors"
            >
              Gigs
            </Link>
            <Link
              href="/post"
              className="text-xs uppercase tracking-[0.3em] text-white/60 hover:text-white transition-colors"
            >
              Talent
            </Link>
            <Link
              href="/"
              className="text-xs uppercase tracking-[0.3em] text-white/60 hover:text-white transition-colors"
            >
              Docs
            </Link>
          </div>

          <ConnectWalletButton variant="light" />
        </div>
      </div>
    </nav>
  );
}
