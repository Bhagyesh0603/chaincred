"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Plus, Search, Sparkles } from "lucide-react";

type GigItem = {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  active: boolean;
  freelancer: string;
};

type GigsExploreProps = {
  gigs: GigItem[];
};

const filters = ["All", "Design", "Development", "Writing"] as const;

type FilterOption = (typeof filters)[number];

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 2,
  }).format(price);
}

export function GigsExplore({ gigs }: GigsExploreProps) {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const filteredGigs = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return gigs.filter((gig) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        gig.title.toLowerCase().includes(normalizedQuery) ||
        gig.description.toLowerCase().includes(normalizedQuery);

      if (activeFilter === "All") {
        return matchesQuery;
      }

      const category = gig.category.toLowerCase();
      const matchesCategory = category.includes(activeFilter.toLowerCase());
      return matchesQuery && matchesCategory;
    });
  }, [gigs, query, activeFilter]);

  return (
    <div className="flex flex-col gap-6">
      <div className="glass-panel rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row gap-4 items-center justify-between">
        <div className="relative w-full lg:w-96">
          <Search className="h-4 w-4 text-white/50 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search gigs..."
            className="w-full rounded-xl border border-white/10 bg-black/40 py-3 pl-11 pr-4 text-sm text-white/90 placeholder:text-white/40 outline-none transition focus:border-white/30 input-glow"
          />
        </div>

        <div className="flex items-center gap-3 overflow-x-auto w-full lg:w-auto pb-1 hide-scrollbar">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={
                filter === activeFilter
                  ? "shrink-0 rounded-full bg-white text-black px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em]"
                  : "shrink-0 rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/60 transition hover:border-white/30 hover:text-white"
              }
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {filteredGigs.length === 0 ? (
        <div className="glass-panel rounded-2xl p-10 text-center text-white/60">
          No gigs match your search yet. Try a different filter or be the first to post.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredGigs.map((gig) => (
            <Link
              key={gig.id}
              href={`/gigs/${gig.id}`}
              className="glass-panel rounded-2xl p-6 flex flex-col gap-5 transition hover:border-white/20"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-xl text-white leading-tight">
                  {gig.title}
                </h3>
                {gig.active && (
                  <span className="shrink-0 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-white/70">
                    Gasless
                  </span>
                )}
              </div>

              <p className="text-sm text-white/60 line-clamp-3">
                {gig.description}
              </p>

              <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/10">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-white/40">Bounty</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-semibold text-white">
                      {formatPrice(gig.price)}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">
                      USDC
                    </span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/70">
                  View Details
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}

          <Link
            href="/post"
            className="glass-panel rounded-2xl p-6 border border-dashed border-white/20 flex flex-col items-center justify-center gap-4 text-center text-white/70 hover:border-white/40 transition"
          >
            <div className="w-12 h-12 rounded-xl border border-white/20 bg-white/5 flex items-center justify-center">
              <Plus className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <div className="text-sm uppercase tracking-[0.25em]">Post Your Gig</div>
              <div className="text-xs text-white/50">Create a new listing</div>
            </div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/50">
              <Sparkles className="h-4 w-4" />
              AI Assisted
            </div>
          </Link>
        </div>
      )}
    </div>
  );
}
