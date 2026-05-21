"use client";

import { useState } from "react";
import { useAccount, useSignMessage } from "wagmi";
import { Lock } from "lucide-react";
import { UGFStepperModal } from "./ugf-stepper-modal";

type HireButtonProps = {
  gigId: number;
  amount: number;
};

export function HireButton({ gigId, amount }: HireButtonProps) {
  const { address, isConnected } = useAccount();
  const { signMessageAsync } = useSignMessage();
  const [isPending, setIsPending] = useState(false);
  const [stepperOpen, setStepperOpen] = useState(false);

  const handleHire = async () => {
    if (!isConnected || !address) {
      alert("Please connect your wallet first.");
      return;
    }

    setIsPending(true);
    try {
      // Trigger cost-free signature for realistic presentation flow
      await signMessageAsync({
        message: `Universal Gas Framework Escrow Lock Authorization:\n\nAction: Hire Freelancer & Lock Escrow\nPlatform: GigChain\nGig ID: ${gigId}\nAmount: ${amount} USDC\nGas Fee: $0.00 (Sponsored by Paymaster)\nPaymaster Account: UGF_Paymaster_Base_Sepolia`,
      });

      // Show UGF Stepper Modal
      setStepperOpen(true);
    } catch (error) {
      console.error("Failed to authorize escrow:", error);
      setIsPending(false);
    }
  };

  const handleStepperComplete = async () => {
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ gigId, client: address, amount }),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Failed to lock escrow.");
        setStepperOpen(false);
        setIsPending(false);
        return;
      }

      setStepperOpen(false);
      setIsPending(false);
      alert("🎉 Escrow locked successfully! Order is now active.");
      window.location.reload();
    } catch (error) {
      console.error("Failed to create order:", error);
      alert("Unable to lock escrow. Please try again.");
      setStepperOpen(false);
      setIsPending(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleHire}
        disabled={isPending}
        className="w-full rounded-xl bg-white px-4 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-black transition hover:shadow-[0_0_20px_rgba(255,255,255,0.25)] disabled:opacity-50 inline-flex items-center justify-center gap-2"
      >
        <Lock className="h-4 w-4" />
        {isPending ? "Locking..." : "Hire & Lock Payment"}
      </button>

      <UGFStepperModal
        isOpen={stepperOpen}
        onClose={() => {
          setStepperOpen(false);
          setIsPending(false);
        }}
        title={`Gig Escrow Lock (Gig ID: #${gigId})`}
        price={amount.toString()}
        actionType="lock"
        onComplete={handleStepperComplete}
      />
    </>
  );
}
