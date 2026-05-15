"use client";

import { useEffect, useRef, useState } from "react";
import { Radar } from "react-chartjs-2";
import confetti from "canvas-confetti";
import { ExternalLink, Download, Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

export function CredentialClient({ credential }: { credential: any }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Fire confetti on load (assuming they just minted)
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#4f46e5', '#818cf8', '#ffffff']
    });
  }, []);

  const skills = JSON.parse(credential.skillsJson);
  const labels = skills.map((s: any) => s.skill);
  const dataPoints = skills.map((s: any) => s.score);

  const handleDownload = async () => {
    if (!cardRef.current) return;
    
    // We can use html2canvas to easily capture the React element, but the PRD
    // mentions Browser Canvas API for zero dependencies. Let's do a simple canvas draw.
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 630; // Standard OG image size
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Background
    ctx.fillStyle = "#0a0a0a";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid lines (subtle)
    ctx.strokeStyle = "rgba(255,255,255,0.05)";
    ctx.lineWidth = 1;
    for (let i = 0; i < canvas.width; i += 40) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, canvas.height); ctx.stroke();
    }
    for (let i = 0; i < canvas.height; i += 40) {
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(canvas.width, i); ctx.stroke();
    }

    // Title
    ctx.fillStyle = "#fcfcfc";
    ctx.font = "bold 64px sans-serif";
    ctx.fillText(credential.title, 80, 120);

    // Score
    ctx.fillStyle = "#4f46e5";
    ctx.font = "bold 120px sans-serif";
    ctx.fillText(credential.score.toString(), 80, 260);
    
    ctx.fillStyle = "#a3a3a3";
    ctx.font = "bold 48px sans-serif";
    ctx.fillText("/100", 80 + ctx.measureText(credential.score.toString()).width + 10, 260);

    // Wallet
    ctx.fillStyle = "#a3a3a3";
    ctx.font = "32px monospace";
    ctx.fillText(`Owner: ${credential.walletAddress.substring(0,6)}...${credential.walletAddress.slice(-4)}`, 80, 360);

    // Base Sepolia badge
    ctx.fillStyle = "rgba(79, 70, 229, 0.2)";
    ctx.fillRoundRect = function(x, y, w, h, r) {
      this.beginPath(); this.moveTo(x+r, y); this.lineTo(x+w-r, y); this.quadraticCurveTo(x+w, y, x+w, y+r); this.lineTo(x+w, y+h-r); this.quadraticCurveTo(x+w, y+h, x+w-r, y+h); this.lineTo(x+r, y+h); this.quadraticCurveTo(x, y+h, x, y+h-r); this.lineTo(x, y+r); this.quadraticCurveTo(x, y, x+r, y); this.closePath(); this.fill();
    };
    ctx.fillRoundRect(80, 420, 340, 60, 30);
    
    ctx.fillStyle = "#818cf8";
    ctx.font = "bold 24px sans-serif";
    ctx.fillText("✓ Verified on Base Sepolia", 100, 458);

    // ProofFlow AI Branding
    ctx.fillStyle = "#fcfcfc";
    ctx.font = "bold 32px sans-serif";
    ctx.fillText("ProofFlow AI", canvas.width - 280, canvas.height - 60);

    // Download
    const dataUrl = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.download = `proofflow-${credential.walletAddress.substring(0,6)}.png`;
    link.href = dataUrl;
    link.click();
  };

  if (!mounted) return null;

  return (
    <div className="w-full" ref={cardRef}>
      <div className="glass rounded-3xl p-8 sm:p-12 overflow-hidden relative">
        {/* Decorative blobs */}
        <div className="absolute top-[-20%] left-[-10%] w-[40%] h-[50%] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[40%] h-[50%] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row gap-12">
          {/* Left Column: Info */}
          <div className="flex-1 flex flex-col justify-center">
            <div className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 text-primary font-semibold rounded-full text-sm mb-6 w-max">
              Verified Credential #{credential.id}
            </div>

            <h1 className="text-4xl md:text-5xl font-black mb-4 leading-tight">{credential.title}</h1>
            
            <div className="flex items-baseline gap-2 mb-8">
              <span className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-400">
                {credential.score}
              </span>
              <span className="text-3xl text-muted-foreground font-medium">/100</span>
            </div>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              {credential.summary}
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {labels.map((skill: string) => (
                <span key={skill} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-medium">
                  {skill}
                </span>
              ))}
            </div>

            <div className="flex flex-col gap-3 text-sm text-muted-foreground bg-black/40 p-4 rounded-xl border border-white/5">
              <div className="flex items-center justify-between">
                <span>Owner:</span>
                <span className="font-mono text-white">{credential.walletAddress}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Repository:</span>
                <a href={credential.repoUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-primary hover:underline">
                  GitHub <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="flex items-center justify-between">
                <span>Transaction:</span>
                <a href={`https://sepolia.basescan.org/tx/${credential.txHash}`} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-primary hover:underline">
                  {credential.txHash.substring(0,10)}... <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/10">
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> Minted</span>
                <span>{formatDistanceToNow(new Date(credential.createdAt))} ago</span>
              </div>
            </div>
          </div>

          {/* Right Column: Chart */}
          <div className="w-full md:w-[400px] flex flex-col items-center justify-center">
            <div className="w-full aspect-square bg-black/40 rounded-2xl p-6 border border-white/5 shadow-2xl flex items-center justify-center relative">
              <Radar
                data={{
                  labels: labels,
                  datasets: [
                    {
                      label: "Score",
                      data: dataPoints,
                      backgroundColor: "rgba(79, 70, 229, 0.25)",
                      borderColor: "rgba(79, 70, 229, 1)",
                      borderWidth: 3,
                      pointBackgroundColor: "rgba(79, 70, 229, 1)",
                      pointBorderColor: "#fff",
                      pointHoverBackgroundColor: "#fff",
                      pointHoverBorderColor: "rgba(79, 70, 229, 1)",
                    },
                  ],
                }}
                options={{
                  scales: {
                    r: {
                      min: 0,
                      max: 100,
                      ticks: { display: false, stepSize: 20 },
                      grid: { color: "rgba(255, 255, 255, 0.1)", circular: true },
                      angleLines: { color: "rgba(255, 255, 255, 0.1)" },
                      pointLabels: { 
                        color: "rgba(255, 255, 255, 0.9)",
                        font: { size: 12, family: 'system-ui', weight: 'bold' }
                      },
                    },
                  },
                  plugins: { legend: { display: false } },
                  maintainAspectRatio: false,
                }}
              />
            </div>

            <button
              onClick={handleDownload}
              className="mt-8 w-full bg-white text-black hover:bg-white/90 py-4 rounded-xl font-bold text-lg transition-transform active:scale-[0.98] flex justify-center items-center gap-2"
            >
              <Download className="w-5 h-5" />
              Download Card
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
