import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { HireButton } from "@/components/hire-button";
import { ArrowLeft, CheckCircle2, Clock, ShieldCheck, User } from "lucide-react";

function extractBullets(description: string) {
  return description
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("-") || line.startsWith("*"))
    .map((line) => line.replace(/^[-*]\s?/, ""));
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 2,
  }).format(price);
}

export default async function GigDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const gigId = Number(params.id);
  if (!Number.isFinite(gigId)) {
    notFound();
  }

  const gig = await prisma.gig.findUnique({
    where: { id: gigId },
  });

  if (!gig) {
    notFound();
  }

  const bullets = extractBullets(gig.description);
  const deliverables = bullets.length
    ? bullets
    : [
        "Scope alignment and technical review",
        "Full delivery aligned with your acceptance criteria",
        "Clear communication and milestone updates",
      ];

  const paragraphs = gig.description
    .split("\n\n")
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) => paragraph && !paragraph.startsWith("-") && !paragraph.startsWith("*"));

  const shortAddress = `${gig.freelancer.substring(0, 6)}...${gig.freelancer.slice(-4)}`;

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.25),rgba(0,0,0,0)_60%)] blur-3xl" />
      <div className="relative max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 pt-28 pb-20">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/50">
          <Link href="/dashboard" className="inline-flex items-center gap-2 hover:text-white transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Marketplace
          </Link>
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[10px] text-white/60">
            <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Escrow Protected
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] gap-10">
          <div className="space-y-8">
            <div>
              <h1 className="font-display text-3xl sm:text-4xl text-white">{gig.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-xs text-white/60 mt-4">
                <div className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                  4.9 (124 verified reviews)
                </div>
                <div className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Avg. delivery: 4 days
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <h2 className="font-display text-xl text-white mb-4">About this gig</h2>
              <div className="space-y-4 text-sm text-white/70">
                {paragraphs.length > 0 ? (
                  paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))
                ) : (
                  <p>{gig.description}</p>
                )}
              </div>

              <div className="mt-6">
                <h3 className="text-xs uppercase tracking-[0.3em] text-white/50 mb-3">Scope of work</h3>
                <ul className="space-y-2 text-sm text-white/70">
                  {deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <ShieldCheck className="h-4 w-4 text-emerald-300 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-white/60">
                {gig.category}
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-white/60">
                Security
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-white/60">
                Audit
              </span>
            </div>
          </div>

          <div className="space-y-6 lg:sticky lg:top-28 h-fit">
            <div className="glass-panel rounded-2xl p-6">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-xs uppercase tracking-[0.3em] text-white/50">Fixed Price</div>
                  <div className="text-3xl font-semibold text-white mt-2">
                    {formatPrice(gig.price)}
                    <span className="text-xs uppercase tracking-[0.3em] text-white/50 ml-2">USDC</span>
                  </div>
                </div>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-emerald-200">
                  Escrow Protected
                </span>
              </div>

              <ul className="mt-6 space-y-3 text-sm text-white/70">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                  Funds locked in smart contract
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                  Released only after approval
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                  Zero platform fee
                </li>
              </ul>

              <div className="mt-6">
                <HireButton gigId={gig.id} amount={gig.price} />
              </div>

              <div className="mt-4 text-[11px] uppercase tracking-[0.3em] text-white/40 text-center">
                Triggers escrow on Base Sepolia
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-6 flex items-center gap-4">
              <div className="h-12 w-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center">
                <User className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="text-sm text-white">{shortAddress}</div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-white/50">Level 2 Creator</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
