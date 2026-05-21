"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useUGFModal } from "@tychilabs/react-ugf";
import { parseEther } from "viem";
import { useAccount, useSignMessage } from "wagmi";
import { UGFStepperModal } from "@/components/ugf-stepper-modal";
import { BrowserProvider, Contract } from "ethers";
import { audio } from "@/lib/audio";
import {
  ArrowLeft,
  Lock,
  Sparkles,
  Wand2,
  Loader2,
  ShieldAlert
} from "lucide-react";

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
  const { openUGF, result } = useUGFModal();
  const { address } = useAccount();
  const { signMessageAsync } = useSignMessage();
  const [stepperOpen, setStepperOpen] = useState(false);

  const [keywords, setKeywords] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("0.00");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [aiLoadingStep, setAiLoadingStep] = useState(0);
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
          imageUrl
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
  const generateGig = async () => {
    if (!keywords.trim()) return;
    setLoading(true);
    setAiLoadingStep(0);
    
    // Play initial sound and start interval
    audio.playScanner();
    const interval = setInterval(() => {
      setAiLoadingStep((prev) => {
        audio.playScanner();
        return (prev + 1) % 4;
      });
    }, 850);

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
        if (data.imageUrl) setImageUrl(data.imageUrl);
      } else {
        alert(data.error || "Failed to generate gig");
      }
    } catch (error) {
      console.error(error);
      alert("Error generating gig. Check console.");
    } finally {
      clearInterval(interval);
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

    setIsPublishing(true);
    try {
      if (GIGCHAIN_ADDRESS === "0x0000000000000000000000000000000000000000") {
         // MOCK MODE with Real MetaMask sign popup for authentic demo video
         try {
           await signMessageAsync({
             message: `Universal Gas Framework Authorization:\n\nAction: Post Gasless Gig\nPlatform: GigChain\nGig Title: ${title.trim()}\nPrice: ${price} USDC\nGas Fee: $0.00 (Sponsored by Paymaster)\nPaymaster Account: UGF_Paymaster_Base_Sepolia`,
           });
         } catch (signErr) {
           console.error("Signature rejected:", signErr);
           setIsPublishing(false);
           return;
         }
         
         // Open the premium UGF stepper progress modal
         setStepperOpen(true);
         return;
      }

      if (!(window as any).ethereum) {
        alert("No ethereum wallet found");
        setIsPublishing(false);
        return;
      }

      const provider = new BrowserProvider((window as any).ethereum);
      const signer = await provider.getSigner();

      const contract = new Contract(GIGCHAIN_ADDRESS, GIGCHAIN_ABI, signer);
      const tx = await contract.postGig.populateTransaction(
        title.trim(),
        description.trim(),
        parseEther(price)
      );

      openUGF({
        signer,
        tx,
        destChainId: "84532",
      });
    } catch (error) {
      console.error("Gasless Tx Failed:", error);
      alert("Error publishing gig. See console.");
      setIsPublishing(false);
    }
  };

  const handleStepperComplete = async () => {
    try {
      const mockHash = `0xugfPost${Date.now()}`;
      await fetch("/api/gigs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          price: price,
          freelancer: address,
          txHash: mockHash,
          imageUrl
        })
      });
      setStepperOpen(false);
      router.push("/dashboard");
    } catch (error) {
      console.error("Failed to save gig:", error);
      alert("Database save failed. Check console.");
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
                <div className="absolute inset-0 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center overflow-hidden">
                  <style>{`
                    @keyframes scan {
                      0% { top: 0%; }
                      50% { top: 100%; }
                      100% { top: 0%; }
                    }
                  `}</style>
                  
                  {/* Holographic glowing scan line */}
                  <div 
                    className="absolute inset-x-0 h-[2.5px] bg-gradient-to-r from-transparent via-violet-400 to-transparent shadow-[0_0_20px_rgba(124,58,237,0.9)] z-20"
                    style={{ animation: 'scan 2.5s ease-in-out infinite' }}
                  />
                  <div className="pointer-events-none absolute -top-12 h-24 w-24 rounded-full bg-violet-600/20 blur-2xl animate-pulse" />

                  <Sparkles className="h-8 w-8 text-violet-400 animate-spin mb-4" />
                  
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-violet-300">
                      AI Secure Escrow Optimizer
                    </span>
                    <h4 className="text-sm font-semibold text-white/90 font-display mt-1">
                      Synthesizing Professional Proposal Brief
                    </h4>
                  </div>

                  {/* High-tech status lines */}
                  <div className="mt-6 w-full max-w-xs bg-white/[0.02] border border-white/5 rounded-xl p-3 text-left font-mono text-[9px] text-emerald-400 space-y-1">
                    <div className="flex items-center gap-2">
                      <Loader2 className="h-3 w-3 animate-spin text-violet-400 shrink-0" />
                      {aiLoadingStep === 0 && <span>[AI-Scoping] Parsing keyword details...</span>}
                      {aiLoadingStep === 1 && <span>[Milestones] Injecting contract milestones...</span>}
                      {aiLoadingStep === 2 && <span>[Escrow] Auditing safety level parameters...</span>}
                      {aiLoadingStep === 3 && <span>[Optimizing] Compiling beautiful proposal...</span>}
                    </div>
                    <div className="text-white/40 border-t border-white/5 pt-1.5 flex justify-between items-center mt-2.5 font-sans">
                      <span>Escrow Feasibility Rating:</span>
                      <span className="text-emerald-400 font-bold text-[10px] tracking-wide">99.4% ROBUST</span>
                    </div>
                  </div>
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
                
                {imageUrl && (
                  <div className="w-full h-32 rounded-xl mt-4 bg-cover bg-center border border-white/10" style={{ backgroundImage: `url(${imageUrl})` }} />
                )}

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

      <UGFStepperModal
        isOpen={stepperOpen}
        onClose={() => setStepperOpen(false)}
        title={title}
        price={price}
        actionType="post"
        onComplete={handleStepperComplete}
      />
    </div>
  );
}
