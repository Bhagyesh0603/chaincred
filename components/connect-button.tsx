"use client";

import { useAccount, useConnect, useDisconnect } from "wagmi";
import { useState, useRef, useEffect } from "react";
import { Wallet, ChevronDown, LogOut, Copy, Check } from "lucide-react";

type ConnectWalletButtonProps = {
  variant?: "default" | "light";
  className?: string;
};

export function ConnectWalletButton({ variant = "default", className }: ConnectWalletButtonProps) {
  const { address, isConnected, chain } = useAccount();
  const { connectors, connect, isPending } = useConnect();
  const { disconnect } = useDisconnect();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showWallets, setShowWallets] = useState(false);
  const [copied, setCopied] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const connectButtonClasses =
    variant === "light"
      ? "flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black shadow-[0_10px_24px_rgba(255,255,255,0.15)] hover:bg-zinc-200 transition-all"
      : "flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-5 py-2.5 rounded-xl font-medium transition-colors disabled:opacity-50 text-sm";

  const connectedButtonClasses =
    variant === "light"
      ? "flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-2.5 text-sm font-medium text-white hover:bg-white/20 transition-colors"
      : "flex items-center gap-2 bg-white/5 border border-white/10 hover:bg-white/10 transition-colors rounded-xl px-4 py-2.5 text-sm font-medium";

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
        setShowWallets(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCopy = () => {
    if (address) {
      navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const truncatedAddress = address
    ? `${address.substring(0, 6)}...${address.slice(-4)}`
    : "";

  if (isConnected && address) {
    return (
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setShowDropdown(!showDropdown)}
          className={`${connectedButtonClasses} ${className ?? ""}`.trim()}
        >
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="font-mono">{truncatedAddress}</span>
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </button>

        {showDropdown && (
          <div className="absolute right-0 top-full mt-2 w-64 bg-[#0a0a0a] border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50">
            <div className="p-4 border-b border-white/5">
              <div className="text-xs text-muted-foreground mb-1">Connected to</div>
              <div className="font-mono text-sm text-white">{truncatedAddress}</div>
              <div className="text-xs text-primary mt-1">{chain?.name || "Base Sepolia"}</div>
            </div>

            <div className="p-2">
              <button
                onClick={handleCopy}
                className="w-full flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-white/5 rounded-lg transition-colors text-left"
              >
                {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4 text-muted-foreground" />}
                {copied ? "Copied!" : "Copy address"}
              </button>
              <button
                onClick={() => { disconnect(); setShowDropdown(false); }}
                className="w-full flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-red-500/10 text-red-400 rounded-lg transition-colors text-left"
              >
                <LogOut className="w-4 h-4" />
                Disconnect
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Not connected — show connect button or wallet selector
  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setShowWallets(!showWallets)}
        disabled={isPending}
        className={`${connectButtonClasses} ${className ?? ""}`.trim()}
      >
        <Wallet className="w-4 h-4" />
        {isPending ? "Connecting..." : "Connect Wallet"}
      </button>

      {showWallets && (
        <div className="absolute right-0 top-full mt-2 w-72 bg-[#0a0a0a] border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50">
          <div className="p-4 border-b border-white/5">
            <h3 className="font-semibold text-sm">Connect a Wallet</h3>
            <p className="text-xs text-muted-foreground mt-1">Choose your preferred wallet</p>
          </div>
          <div className="p-2">
            {connectors.map((connector) => (
              <button
                key={connector.uid}
                onClick={() => {
                  connect({ connector });
                  setShowWallets(false);
                }}
                className="w-full flex items-center gap-3 px-3 py-3 text-sm hover:bg-white/5 rounded-lg transition-colors text-left"
              >
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Wallet className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <div className="font-medium">{connector.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {connector.name === "MetaMask" ? "Browser extension" : "Connect"}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
