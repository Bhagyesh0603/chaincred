"use client";

import { useState } from "react";
import { useAccount } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { GitBranch, Code2, Award, Zap, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { Radar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";
import { useRouter } from "next/navigation";

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

export default function Home() {
  const { isConnected, address } = useAccount();
  const [repoUrl, setRepoUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isMinting, setIsMinting] = useState(false);
  const [result, setResult] = useState<any>(null);
  const router = useRouter();

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!repoUrl) return;

    setIsAnalyzing(true);
    setResult(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ repoUrl }),
      });

      if (!res.ok) throw new Error("Failed to analyze");

      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Analysis failed. Check console or try another repo.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleMint = async () => {
    if (!result || !address) return;

    setIsMinting(true);
    try {
      const res = await fetch("/api/mint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          walletAddress: address,
          title: result.title,
          score: result.overallScore,
          skillsJson: JSON.stringify(
            result.skills.map((skill: string) => ({
              skill,
              score: result.scores[skill] || 0,
            }))
          ),
          summary: result.summary,
          repoUrl,
        }),
      });

      if (!res.ok) throw new Error("Failed to mint");

      const data = await res.json();
      router.push(`/credential/${data.credentialId}`);
    } catch (error) {
      console.error(error);
      alert("Minting failed.");
    } finally {
      setIsMinting(false);
    }
  };

  if (!isConnected) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-12 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60 mb-6">
            Prove your skills.
            <br />
            On-chain. Gasless.
          </h1>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            Paste a GitHub repo &rarr; AI reads your code &rarr; mint a verifiable credential. No ETH needed.
          </p>

          <div className="flex justify-center mb-16">
            <ConnectButton />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-left">
            <div className="glass p-6 rounded-2xl">
              <Code2 className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-semibold text-lg mb-2">AI Analysis</h3>
              <p className="text-sm text-muted-foreground">Gemini 1.5 Flash reads your actual code, not just self-reported tags.</p>
            </div>
            <div className="glass p-6 rounded-2xl">
              <Zap className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-semibold text-lg mb-2">Gasless Mint</h3>
              <p className="text-sm text-muted-foreground">Universal Gasless Forwarder handles transaction fees. Zero ETH required.</p>
            </div>
            <div className="glass p-6 rounded-2xl">
              <Award className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-semibold text-lg mb-2">Shareable Proof</h3>
              <p className="text-sm text-muted-foreground">Get a verifiable on-chain credential and a beautiful radar chart card.</p>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col p-6 sm:p-12 max-w-3xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full"
      >
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold mb-2">Analyze Repository</h2>
          <p className="text-muted-foreground">Paste a public GitHub URL to generate your skill profile.</p>
        </div>

        <form onSubmit={handleAnalyze} className="flex gap-2 mb-12">
          <div className="relative flex-1">
            <GitBranch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <input
              type="url"
              required
              placeholder="https://github.com/owner/repo"
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-primary text-white"
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
              disabled={isAnalyzing || isMinting}
            />
          </div>
          <button
            type="submit"
            disabled={isAnalyzing || isMinting || !repoUrl}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing...
              </>
            ) : (
              "Analyze"
            )}
          </button>
        </form>

        {isAnalyzing && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-2xl p-8 text-center"
          >
            <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-6" />
            <h3 className="text-xl font-medium mb-2">Reading Codebase...</h3>
            <p className="text-muted-foreground animate-pulse">Gemini is analyzing structure, languages, and complexity.</p>
          </motion.div>
        )}

        {result && !isAnalyzing && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-2xl p-6 sm:p-8"
          >
            <div className="flex flex-col sm:flex-row gap-8">
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-primary mb-1">{result.title}</h3>
                <div className="text-6xl font-black text-white mb-4">{result.overallScore}<span className="text-2xl text-muted-foreground font-medium">/100</span></div>
                <p className="text-muted-foreground mb-6 leading-relaxed">{result.summary}</p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {result.skills.map((skill: string) => (
                    <span key={skill} className="px-3 py-1 bg-white/10 rounded-full text-sm font-medium">
                      {skill}
                    </span>
                  ))}
                </div>

                <button
                  onClick={handleMint}
                  disabled={isMinting}
                  className="w-full bg-white text-black hover:bg-white/90 py-4 rounded-xl font-bold text-lg transition-transform active:scale-[0.98] disabled:opacity-50 flex justify-center items-center gap-2"
                >
                  {isMinting ? (
                    <>
                      <Loader2 className="w-6 h-6 animate-spin" />
                      Securing on Base Sepolia...
                    </>
                  ) : (
                    "Mint Credential"
                  )}
                </button>
              </div>

              <div className="w-full sm:w-64 h-64 flex-shrink-0 bg-black/20 rounded-xl p-4 border border-white/5">
                <Radar
                  data={{
                    labels: result.skills,
                    datasets: [
                      {
                        label: "Score",
                        data: result.skills.map((s: string) => result.scores[s] || 0),
                        backgroundColor: "rgba(79, 70, 229, 0.2)",
                        borderColor: "rgba(79, 70, 229, 1)",
                        borderWidth: 2,
                        pointBackgroundColor: "rgba(79, 70, 229, 1)",
                      },
                    ],
                  }}
                  options={{
                    scales: {
                      r: {
                        min: 0,
                        max: 100,
                        ticks: { display: false },
                        grid: { color: "rgba(255, 255, 255, 0.1)" },
                        angleLines: { color: "rgba(255, 255, 255, 0.1)" },
                        pointLabels: { color: "rgba(255, 255, 255, 0.7)" },
                      },
                    },
                    plugins: { legend: { display: false } },
                  }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
