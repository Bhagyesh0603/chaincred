import { prisma } from "@/lib/prisma";
import { GigsExplore } from "@/components/gigs-explore";

export default async function DashboardPage() {
  const gigs = await prisma.gig.findMany({
    select: {
      id: true,
      title: true,
      description: true,
      price: true,
      category: true,
      active: true,
      freelancer: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40" />
      <div className="pointer-events-none absolute -top-32 right-[-10%] h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.25),rgba(0,0,0,0)_60%)] blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-20%] left-[-10%] h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(14,116,144,0.2),rgba(0,0,0,0)_60%)] blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 pt-28 pb-20">
        <header className="mb-10">
          <div className="text-xs uppercase tracking-[0.35em] text-white/50">Marketplace</div>
          <h1 className="font-display text-3xl sm:text-4xl text-white mt-3">Explore Gigs</h1>
          <p className="text-sm sm:text-base text-white/60 mt-3 max-w-2xl">
            Discover top talent and decentralized projects curated across the GigChain network.
          </p>
        </header>

        <GigsExplore gigs={gigs} />
      </div>
    </div>
  );
}