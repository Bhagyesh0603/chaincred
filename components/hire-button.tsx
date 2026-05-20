"use client";

import { useState } from "react";
import { useAccount } from "wagmi";
import { Lock } from "lucide-react";

type HireButtonProps = {
  gigId: number;
  amount: number;
};

export function HireButton({ gigId, amount }: HireButtonProps) {
  const { address, isConnected } = useAccount();
  const [isPending, setIsPending] = useState(false);

  const handleHire = async () => {
    if (!isConnected || !address) {
      alert("Please connect your wallet first.");
      return;
    }

    setIsPending(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ gigId, client: address, amount }),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Failed to lock escrow.");
        return;
      }

      alert("Escrow locked! Order is now active.");
    } catch (error) {
      console.error("Failed to create order:", error);
      alert("Unable to lock escrow. Please try again.");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleHire}
      disabled={isPending}
      className="w-full rounded-xl bg-white px-4 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-black transition hover:shadow-[0_0_20px_rgba(255,255,255,0.25)] disabled:opacity-50 inline-flex items-center justify-center gap-2"
    >
      <Lock className="h-4 w-4" />
      {isPending ? "Locking..." : "Hire & Lock Payment"}
    </button>
  );
}
