"use client";

import { ConnectWalletButton } from "@/components/connect-button";
import Link from "next/link";
import { Briefcase } from "lucide-react";

export function Navbar() {
  return (
    <nav className="border-b border-white/10 bg-black/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Briefcase className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl tracking-tight">GigChain</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/post" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden sm:block">
              Post a Gig
            </Link>
            <Link href="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden sm:block">
              My Gigs & Orders
            </Link>
            <ConnectWalletButton />
          </div>
        </div>
      </div>
    </nav>
  );
}
