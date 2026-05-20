"use client";

<<<<<<< Updated upstream
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
=======
import { useState } from "react";
>>>>>>> Stashed changes
import { useRouter } from "next/navigation";
import { useUGF } from "@tychilabs/react-ugf";
import { parseEther } from "viem";
import { useAccount } from "wagmi";
<<<<<<< Updated upstream
import { BrowserProvider, Contract } from "ethers";
import {
  ArrowLeft,
  Lock,
  Sparkles,
  Wand2,
} from "lucide-react";
=======
>>>>>>> Stashed changes

const GIGCHAIN_ABI = [
  {
    inputs: [
      { internalType: "string", name: "_title", type: "string" },
      { internalType: "string", name: "_description", type: "string" },
      { internalType: "uint256", name: "_price", type: "uint256" },
    ],
    name: "postGig",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
] as const;

const GIGCHAIN_ADDRESS = "0x0000000000000000000000000000000000000000";

export default function PostGigPage() {
  const router = useRouter();
<<<<<<< Updated upstream
  const { openUGF, result } = useUGFModal();
  const { address } = useAccount();

  const [keywords, setKeywords] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("0.00");
  const [loading, setLoading] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);

  const previewTitle = title.trim() || "Untitled Gig";
  const previewDescription = description.trim() || "Your description will appear here. Start typing to see the magic...";
  const previewPrice = useMemo(() => {
    const numericPrice = Number(price);
    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      return "0.00";
    }
    return numericPrice.toFixed(2);
  }, [price]);

  useEffect(() => {
    if (result?.txHash && isPublishing && address) {
      fetch("/api/gigs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          price,
          freelancer: address,
          txHash: result.txHash,
        }),
      })
        .then(() => {
          setIsPublishing(false);
          alert(`Gig Posted Gasless-ly! TxHash: ${result.txHash}`);
          router.push("/dashboard");
        })
        .catch((error) => {
          console.error("Failed to save gig:", error);
          setIsPublishing(false);
        });
    }
  }, [result, isPublishing, address, title, description, price, router]);

=======
  const [keywords, setKeywords] = useState("");
  const [loading, setLoading] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [price, setPrice] = useState("10"); // Default 10 USDC/ETH
  const [gigData, setGigData] = useState<{ title: string; description: string } | null>(null);
  
  const { sendGaslessTransaction } = useUGF();
  const { address } = useAccount();

>>>>>>> Stashed changes
  const generateGig = async () => {
    if (!keywords.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keywords }),
      });
      const data = await res.json();
      if (res.ok) {
        setTitle(data.title ?? "");
        setDescription(data.description ?? "");
      } else {
        alert(data.error || "Failed to generate gig");
      }
    } catch (error) {
      console.error(error);
      alert("Error generating gig. Check console.");
    } finally {
      setLoading(false);
    }
  };

  const publishGig = async () => {
    if (!title.trim() || !description.trim()) {
      alert("Please add a title and description.");
      return;
    }

    if (!address) {
      alert("Please connect your wallet first!");
      return;
    }

    if (GIGCHAIN_ADDRESS === "0x0000000000000000000000000000000000000000") {
      alert("Please deploy the Smart Contract first and insert the Address!");
      return;
    }

    setIsPublishing(true);
    try {
<<<<<<< Updated upstream
      if (GIGCHAIN_ADDRESS === "0x0000000000000000000000000000000000000000") {
         alert("Please deploy the Smart Contract first and insert the Address!");
         setIsPublishing(false);
         return;
=======
<<<<<<< Updated upstream
      if (!(window as any).ethereum) {
        alert("No ethereum wallet found");
        setIsPublishing(false);
        return;
>>>>>>> Stashed changes
      }

      const txHash = await sendGaslessTransaction({
        to: GIGCHAIN_ADDRESS,
        abi: GIGCHAIN_ABI,
        functionName: "postGig",
        args: [title.trim(), description.trim(), parseEther(price)],
      });
<<<<<<< Updated upstream
=======
=======
      if (GIGCHAIN_ADDRESS === "0x0000000000000000000000000000000000000000") {
         alert("Please deploy the Smart Contract first and insert the Address!");
         setIsPublishing(false);
         return;
      }

      const txHash = await sendGaslessTransaction({
        to: GIGCHAIN_ADDRESS,
        abi: GIGCHAIN_ABI,
        functionName: "postGig",
        args: [gigData.title, gigData.description, parseEther(price)],
      });
>>>>>>> Stashed changes

      // Saving to the Prisma Database!
      await fetch("/api/gigs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
<<<<<<< Updated upstream
          title: title.trim(),
          description: description.trim(),
=======
          title: gigData.title,
          description: gigData.description,
>>>>>>> Stashed changes
          price: price,
          freelancer: address,
          txHash: txHash
        })
      });

      alert(`Gig Posted Gasless-ly! TxHash: ${txHash}`);
      router.push("/dashboard");
<<<<<<< Updated upstream
=======
>>>>>>> Stashed changes
>>>>>>> Stashed changes
    } catch (error) {
      console.error("Gasless Tx Failed:", error);
      alert("Error publishing gig. See console.");
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.25),rgba(0,0,0,0)_60%)] blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 pt-28 pb-20">
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/50">
          <Link href="/dashboard" className="inline-flex items-center gap-2 hover:text-white transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Dashboard
          </Link>
        </div>

        <div className="mt-6 flex flex-col gap-2">
          <h1 className="font-display text-3xl sm:text-4xl text-white">Post a Gig</h1>
          <p className="text-sm text-white/60">Your transaction is gasless. Powered by UGF.</p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-10">
          <div className="flex flex-col gap-6">
            <div className="glass-panel rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-white/60">
                <Sparkles className="h-4 w-4" />
                AI Description Generator
              </div>

              <div className="mt-4 flex flex-col gap-4">
                <textarea
                  value={keywords}
                  onChange={(event) => setKeywords(event.target.value)}
                  rows={3}
                  className="w-full rounded-xl border border-white/10 bg-black/40 p-4 text-sm text-white/90 placeholder:text-white/30 outline-none transition input-glow"
                  placeholder="Describe your skill e.g. React Developer"
                />

                <button
                  onClick={generateGig}
                  disabled={loading || !keywords.trim()}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-white/20 disabled:opacity-50"
                >
                  <Wand2 className="h-4 w-4" />
                  {loading ? "Generating..." : "Generate with AI"}
                </button>
              </div>

              {loading && (
                <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex flex-col items-center justify-center gap-3 text-white/80 animate-shimmer">
                  <Sparkles className="h-6 w-6" />
                  <span className="text-xs uppercase tracking-[0.3em]">Synthesizing</span>
                </div>
              )}
            </div>

            <div className="glass-panel rounded-2xl p-6 space-y-5">
              <div className="space-y-2">
                <label className="text-[11px] uppercase tracking-[0.3em] text-white/50">Gig Title</label>
                <input
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white/90 placeholder:text-white/30 outline-none transition input-glow"
                  placeholder="e.g. Smart Contract Audit"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[11px] uppercase tracking-[0.3em] text-white/50">Description</label>
                <textarea
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  rows={6}
                  className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white/90 placeholder:text-white/30 outline-none transition input-glow resize-none"
                  placeholder="Detail what you will deliver..."
                />
              </div>

              <div className="space-y-2">
                <label className="text-[11px] uppercase tracking-[0.3em] text-white/50">Price</label>
                <div className="relative">
                  <input
                    value={price}
                    onChange={(event) => setPrice(event.target.value)}
                    type="number"
                    min="0"
                    step="0.01"
                    className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 pr-20 text-sm text-white/90 placeholder:text-white/30 outline-none transition input-glow"
                    placeholder="0.00"
                  />
                  <div className="absolute inset-y-0 right-3 flex items-center text-[10px] uppercase tracking-[0.3em] text-white/40">
                    USDC
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center gap-4">
              <button
                onClick={publishGig}
                disabled={isPublishing}
                className="w-full rounded-2xl bg-white px-6 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-black transition hover:shadow-[0_0_30px_rgba(255,255,255,0.25)] disabled:opacity-50"
              >
                {isPublishing ? "Publishing..." : "Post to GigChain — Free!"}
              </button>

              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-white/60">
                <Lock className="h-4 w-4" />
                You only sign a message. No ETH required.
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="glass-panel rounded-2xl p-6">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-white/50">
                <span>Live Preview</span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">Draft</span>
              </div>

              <div className="mt-4 rounded-2xl border border-white/10 bg-black/40 p-5">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-white/50">Draft</span>
                </div>

                <h3 className="font-display text-lg text-white mt-4">{previewTitle}</h3>
                <p className="text-sm text-white/60 mt-3 line-clamp-4">
                  {previewDescription}
                </p>

                <div className="mt-6 flex items-end justify-between">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.3em] text-white/40">Fixed Rate</div>
                    <div className="text-2xl font-semibold text-white">
                      {previewPrice}
                      <span className="text-[11px] uppercase tracking-[0.3em] text-white/50 ml-2">USDC</span>
                    </div>
                  </div>
                  <div className="w-9 h-9 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white/80">
                    <ArrowLeft className="h-4 w-4 rotate-180" />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 text-sm text-white/60">
              <div className="w-9 h-9 rounded-full border border-white/10 bg-white/5 flex items-center justify-center">
                <Lock className="h-4 w-4" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-[0.3em] text-white/50">Escrow Protection</div>
                <div className="text-sm text-white/70">Funds secured via smart contract.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
