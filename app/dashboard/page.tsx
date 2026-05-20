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

<<<<<<< Updated upstream
      <div className="relative max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 pt-28 pb-20">
        <header className="mb-10">
          <div className="text-xs uppercase tracking-[0.35em] text-white/50">Marketplace</div>
          <h1 className="font-display text-3xl sm:text-4xl text-white mt-3">Explore Gigs</h1>
          <p className="text-sm sm:text-base text-white/60 mt-3 max-w-2xl">
            Discover top talent and decentralized projects curated across the GigChain network.
          </p>
        </header>

        <GigsExplore gigs={gigs} />
=======
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
        {gigs.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-500 bg-gray-50 dark:bg-gray-900 rounded-xl border border-dashed border-gray-300 dark:border-gray-700">
            <h3 className="text-lg font-medium mb-2">No Gigs Found</h3>
            <p>You haven't posted any gigs yet, or the blockchain is still syncing.</p>
          </div>
        ) : (
          gigs.map((gig) => (
            <div key={gig.id} className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30 px-2 py-1 rounded">
                    {gig.category}
                  </span>
                  <span className="font-bold text-lg">{gig.price} USDC</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{gig.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3">
                  {gig.description}
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center">
                <a href={`/freelancer/${gig.freelancer}`} className="text-xs text-blue-500 hover:text-blue-700 hover:underline font-mono" title={gig.freelancer}>
                  {gig.freelancer.substring(0, 6)}...{gig.freelancer.substring(gig.freelancer.length - 4)}
                </a>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${gig.active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {gig.active ? 'Active' : 'Inactive'}
                </span>
              </div>
            </div>
          ))
        )}
>>>>>>> Stashed changes
      </div>
    </div>
  );
}