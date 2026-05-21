import { PrismaClient } from '@prisma/client';
import DashboardTabs from './DashboardTabs';
import Link from 'next/link';
import { PlusCircle, Sparkles } from 'lucide-react';

const prisma = new PrismaClient();

export default async function DashboardPage() {
  // Fetch gigs with orders
  const gigs = await prisma.gig.findMany({
    include: {
      orders: true
    },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="relative overflow-hidden min-h-screen">
      {/* Background aesthetics */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.25),rgba(0,0,0,0)_60%)] blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 pt-28 pb-20 flex flex-col gap-8">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-1">
            <h1 className="font-display text-3xl sm:text-4xl text-white">Dashboard Workspace</h1>
            <p className="text-sm text-white/50">Manage your gasless contracts and monitor paymaster transactions.</p>
          </div>
          
          <Link
            href="/post"
            className="group shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-black transition hover:shadow-[0_0_24px_rgba(255,255,255,0.25)]"
          >
            <PlusCircle className="h-4. w-4." />
            Post a Gig Free
          </Link>
        </div>

        {/* Interactive Workspace / Telemetry Tabs */}
        <div className="mt-4">
          <DashboardTabs gigs={gigs as any[]} />
        </div>
      </div>
    </div>
  );
}