import { PrismaClient } from '@prisma/client';
import Link from 'next/link';
import { HireButton } from '@/components/hire-button';

const prisma = new PrismaClient();

export default async function FreelancerProfilePage({ params }: { params: { address: string } }) {
  const { address } = params;
  
  const gigs = await prisma.gig.findMany({
    where: { freelancer: address },
    include: { orders: true },
    orderBy: { createdAt: 'desc' }
  });

  // Calculate stats
  const totalGigs = gigs.length;
  const completedOrders = gigs.flatMap(g => g.orders).filter(o => o.status === 'completed');
  const totalEarned = completedOrders.reduce((sum, order) => sum + order.amount, 0);

  return (
    <div className="container mx-auto max-w-5xl py-12 px-4 gap-6 flex flex-col">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-lg">
        <h1 className="text-3xl font-bold mb-2">Freelancer Profile</h1>
        <p className="text-blue-100 font-mono text-sm bg-black/20 inline-block px-3 py-1 rounded-lg">
          {address}
        </p>
        
        <div className="flex gap-8 mt-8">
          <div className="bg-white/10 rounded-xl p-4 min-w-32 backdrop-blur-sm">
            <p className="text-blue-100 text-sm">Active Gigs</p>
            <p className="text-3xl font-bold">{totalGigs}</p>
          </div>
          <div className="bg-white/10 rounded-xl p-4 min-w-32 backdrop-blur-sm">
            <p className="text-blue-100 text-sm">Gigs Completed</p>
            <p className="text-3xl font-bold">{completedOrders.length}</p>
          </div>
          <div className="bg-white/10 rounded-xl p-4 min-w-32 backdrop-blur-sm">
            <p className="text-blue-100 text-sm">Total Earned</p>
            <p className="text-3xl font-bold">{totalEarned} USDC</p>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Services Offered</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
        {gigs.length === 0 ? (
          <p className="text-gray-500">This freelancer hasn't posted any gigs yet.</p>
        ) : (
          gigs.map((gig) => (
            <div key={gig.id} className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30 px-2 py-1 rounded">
                    {gig.category || 'Service'}
                  </span>
                  <span className="font-bold text-lg">{gig.price} USDC</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{gig.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3">
                  {gig.description}
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                <HireButton gigId={gig.id} amount={gig.price} />
              </div>
            </div>
          ))
        )}
      </div>
      
      <div className="mt-4">
        <Link href="/dashboard" className="text-blue-600 hover:underline">
          &larr; Back to all Gigs
        </Link>
      </div>
    </div>
  );
}