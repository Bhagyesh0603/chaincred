import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";

export default async function ExplorePage() {
  const credentials = await prisma.credential.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto p-6 sm:p-12">
      <div className="mb-12">
        <h1 className="text-4xl font-black mb-4">Explore Credentials</h1>
        <p className="text-xl text-muted-foreground">Discover verified on-chain skills from top developers.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {credentials.map((cred) => {
          const skills = JSON.parse(cred.skillsJson);
          const topSkills = skills.slice(0, 3).map((s: any) => s.skill);

          return (
            <Link key={cred.id} href={`/credential/${cred.id}`}>
              <div className="glass rounded-2xl p-6 hover:bg-white/10 transition-colors cursor-pointer border border-white/5 h-full flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-bold text-lg leading-tight flex-1 pr-4">{cred.title}</h3>
                  <div className="bg-primary/20 text-primary px-3 py-1 rounded-full font-black text-sm">
                    {cred.score}
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-6 flex-1">
                  {topSkills.map((skill: string) => (
                    <span key={skill} className="px-2 py-1 bg-white/5 rounded-md text-xs font-medium text-muted-foreground">
                      {skill}
                    </span>
                  ))}
                  {skills.length > 3 && (
                    <span className="px-2 py-1 bg-white/5 rounded-md text-xs font-medium text-muted-foreground">
                      +{skills.length - 3}
                    </span>
                  )}
                </div>

                <div className="flex justify-between items-center text-xs text-muted-foreground border-t border-white/5 pt-4">
                  <span className="font-mono">{cred.walletAddress.substring(0, 6)}...{cred.walletAddress.slice(-4)}</span>
                  <span>{formatDistanceToNow(new Date(cred.createdAt))} ago</span>
                </div>
              </div>
            </Link>
          );
        })}

        {credentials.length === 0 && (
          <div className="col-span-full py-20 text-center text-muted-foreground">
            No credentials minted yet. Be the first!
          </div>
        )}
      </div>
    </div>
  );
}
