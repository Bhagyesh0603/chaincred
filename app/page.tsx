import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  Lock,
  Percent,
  PlusCircle,
  Shield,
  Star,
  User,
  Wallet,
} from "lucide-react";
//hi
export default function Home() {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none fixed inset-0 bg-grid-pattern opacity-60" />
      <div className="pointer-events-none fixed -top-48 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.32),rgba(0,0,0,0)_60%)] blur-3xl" />
      <div className="pointer-events-none fixed top-1/3 -left-40 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(14,116,144,0.24),rgba(0,0,0,0)_65%)] blur-3xl" />

      <div className="relative px-6 sm:px-10 lg:px-16 max-w-6xl mx-auto pt-28 pb-24">
        <section className="flex flex-col lg:flex-row items-center gap-16 lg:gap-20 pt-10 pb-20">
          <div className="flex-1 flex flex-col items-start gap-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] uppercase tracking-[0.35em] text-white/70 animate-reveal-fade">
              Gasless. Onchain. Human.
            </div>

            <h1
              className="font-display text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.05] max-w-2xl animate-reveal-up"
              style={{ animationDelay: "120ms" }}
            >
              Freelance without fees. Onchain without gas.
            </h1>

            <p
              className="text-base sm:text-lg text-white/70 max-w-xl animate-reveal-up"
              style={{ animationDelay: "220ms" }}
            >
              GigChain connects freelancers and clients on Base. Zero platform cuts, zero ETH needed, and escrow that settles instantly.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-4 mt-2 animate-reveal-up"
              style={{ animationDelay: "320ms" }}
            >
              <Link
                href="/dashboard"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-black transition hover:shadow-[0_0_24px_rgba(255,255,255,0.25)]"
              >
                Explore Gigs
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/post"
                className="glass-panel inline-flex items-center justify-center gap-2 rounded-lg px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-white/10"
              >
                <PlusCircle className="h-4 w-4" />
                Post a Gig Free
              </Link>
            </div>

            <div
              className="flex flex-wrap items-center gap-6 text-xs text-white/60 uppercase tracking-[0.25em] animate-reveal-up"
              style={{ animationDelay: "420ms" }}
            >
              <span>Zero fees</span>
              <span>Gasless settlement</span>
              <span>AI structured briefs</span>
            </div>
          </div>

          <div className="flex-1 w-full flex justify-center lg:justify-end">
            <div className="glass-panel rounded-2xl p-6 w-full max-w-md relative animate-float-slow">
              <div className="absolute -top-4 -left-4 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-lg">
                <Star className="inline-block h-3 w-3 mr-2" />
                AI Generated
              </div>
              <div className="absolute -top-4 -right-4 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-lg">
                <CheckCircle2 className="inline-block h-3 w-3 mr-2" />
                Gasless
              </div>

              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="font-display text-lg text-white mb-1">Smart Contract Auditor</h3>
                  <p className="text-xs text-white/60 flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    Due in 3 days
                  </p>
                </div>
                <div className="text-right">
                  <span className="block text-lg font-semibold text-white">2500 USDC</span>
                  <span className="text-xs text-white/60">Fixed Budget</span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-2/3 rounded-full bg-white" />
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded bg-white/5 border border-white/10 px-2 py-1 text-xs uppercase tracking-[0.2em] text-white/70">
                    Solidity
                  </span>
                  <span className="rounded bg-white/5 border border-white/10 px-2 py-1 text-xs uppercase tracking-[0.2em] text-white/70">
                    Security
                  </span>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                    <User className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-xs text-white">0x71...A3F9</span>
                </div>
                <button className="rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-white/10">
                  Bid Now
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-2xl px-8 py-8 flex flex-col md:flex-row items-center gap-8 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-white/10 animate-reveal-up">
          <div className="flex-1 flex flex-col items-center text-center px-4 py-2">
            <Percent className="h-8 w-8 text-white mb-3" />
            <span className="font-display text-base text-white">0% Platform Fee</span>
            <span className="text-xs text-white/60 uppercase tracking-[0.2em] mt-1">Keep what you earn</span>
          </div>
          <div className="flex-1 flex flex-col items-center text-center px-4 py-2">
            <Wallet className="h-8 w-8 text-white mb-3" />
            <span className="font-display text-base text-white">Gasless Transactions</span>
            <span className="text-xs text-white/60 uppercase tracking-[0.2em] mt-1">Sponsored by paymaster</span>
          </div>
          <div className="flex-1 flex flex-col items-center text-center px-4 py-2">
            <Lock className="h-8 w-8 text-white mb-3" />
            <span className="font-display text-base text-white">Trustless Escrow</span>
            <span className="text-xs text-white/60 uppercase tracking-[0.2em] mt-1">Smart contract secured</span>
          </div>
        </section>

        <section className="mt-24">
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl sm:text-4xl text-white mb-4">The Future of Work</h2>
            <p className="text-base text-white/65 max-w-2xl mx-auto">
              A seamless, decentralized workflow designed to remove friction between talent and opportunity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="glass-panel rounded-2xl p-8 relative overflow-hidden animate-reveal-up" style={{ animationDelay: "120ms" }}>
              <div className="absolute -top-6 -right-6 text-7xl font-semibold text-white/5">01</div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center mb-6">
                  <FileText className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-display text-lg text-white mb-3">Post Your Gig</h3>
                <p className="text-sm text-white/65">
                  Describe your needs. Our AI assists in structuring gig details and estimating fair market rates.
                </p>
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-8 relative overflow-hidden animate-reveal-up" style={{ animationDelay: "200ms" }}>
              <div className="absolute -top-6 -right-6 text-7xl font-semibold text-white/5">02</div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center mb-6">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-display text-lg text-white mb-3">Lock Escrow</h3>
                <p className="text-sm text-white/65">
                  The client locks USDC in a transparent smart contract. Funds are secured and visible before work begins.
                </p>
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-8 relative overflow-hidden animate-reveal-up" style={{ animationDelay: "280ms" }}>
              <div className="absolute -top-6 -right-6 text-7xl font-semibold text-white/5">03</div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center mb-6">
                  <Wallet className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-display text-lg text-white mb-3">Get Paid Instantly</h3>
                <p className="text-sm text-white/65">
                  Deliver the work. Once approved, the smart contract releases USDC to your wallet. No waiting periods.
                </p>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-24 border-t border-white/10 pt-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
              <Wallet className="h-4 w-4 text-white" />
            </div>
            <div>
              <div className="font-display text-sm text-white">GigChain</div>
              <div className="text-xs text-white/60">&copy; 2024 GigChain Protocol. Built for the decentralized future.</div>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-xs uppercase tracking-[0.2em] text-white/60">
            <Link href="/" className="hover:text-white transition-colors">Documentation</Link>
            <Link href="/" className="hover:text-white transition-colors">Whitepaper</Link>
            <Link href="/" className="hover:text-white transition-colors">Security</Link>
            <Link href="/" className="hover:text-white transition-colors">Community</Link>
            <Link href="/" className="hover:text-white transition-colors">Terms</Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
