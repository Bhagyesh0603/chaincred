'use client';

import { useState } from 'react';
import { useAccount, useSignMessage } from 'wagmi';
import { UGFStepperModal } from '@/components/ugf-stepper-modal';
import { AIQAModal } from '@/components/ai-qa-modal';
import { DeliveryModal } from '@/components/delivery-modal';

export default function GigActionButtons({ gig }: { gig: any }) {
  const { address, isConnected } = useAccount();
  const { signMessageAsync } = useSignMessage();
  const [loading, setLoading] = useState(false);
  const [stepperOpen, setStepperOpen] = useState(false);
  const [stepperAction, setStepperAction] = useState<'lock' | 'release'>('lock');
  const [aiQAOpen, setAiQAOpen] = useState(false);
  const [deliveryOpen, setDeliveryOpen] = useState(false);

  // Check if gig already has an active order (status !== 'completed')
  const activeOrder = gig.orders && gig.orders.length > 0 
    ? gig.orders.find((o: any) => o.status === 'active') 
    : null;

  const isClient = address?.toLowerCase() !== gig.freelancer.toLowerCase();
  const isFreelancer = address?.toLowerCase() === gig.freelancer.toLowerCase();

  async function handleHire() {
    if (!isConnected || !address) {
      alert("Please connect your wallet first.");
      return;
    }

    setLoading(true);
    try {
      // Trigger cost-free signature for authentic look
      await signMessageAsync({
        message: `Universal Gas Framework Escrow Lock Authorization:\n\nAction: Hire Freelancer & Lock Escrow\nPlatform: GigChain\nGig ID: ${gig.id}\nAmount: ${gig.price} USDC\nGas Fee: $0.00 (Sponsored by Paymaster)\nPaymaster Account: UGF_Paymaster_Base_Sepolia`,
      });

      setStepperAction('lock');
      setStepperOpen(true);
    } catch (err: any) {
      console.error(err);
      setLoading(false);
    }
  }

  async function handleRelease() {
    if (!isConnected || !address) {
      alert("Please connect your wallet first.");
      return;
    }
    if (!activeOrder || activeOrder.status !== 'delivered') {
      alert("Freelancer hasn't delivered the work yet!");
      return;
    }

    // Show AI QA Modal instead of going straight to signature
    setAiQAOpen(true);
  }

  async function handleDispute() {
    if (!activeOrder) return;
    setLoading(true);
    try {
      const res = await fetch('/api/dispute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId: activeOrder.id })
      });
      const data = await res.json();
      alert(`AI Judge Decision: ${data.verdict.toUpperCase()}\n\nReason: ${data.reason}`);
      window.location.reload();
    } catch (err: any) {
      console.error(err);
      alert('Failed to trigger AI dispute');
    }
    setLoading(false);
  }

  async function handleDeliver(ipfsHash: string) {
    try {
      const res = await fetch('/api/orders', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: activeOrder.id,
          deliverableUrl: ipfsHash,
          status: 'delivered'
        })
      });
      if (!res.ok) throw new Error('Failed to update delivery');
      alert(`Work successfully pinned to IPFS and delivered to client!\nCID: ${ipfsHash}`);
      setDeliveryOpen(false);
      window.location.reload();
    } catch (err: any) {
      console.error(err);
      alert('Failed to deliver work');
    }
  }

  async function handleAIQAComplete() {
    setAiQAOpen(false);
    setLoading(true);
    try {
      // Trigger cost-free signature for authentic look
      await signMessageAsync({
        message: `Universal Gas Framework Escrow Release Authorization:\n\nAction: Approve Delivery & Release Funds\nPlatform: GigChain\nOrder ID: ${activeOrder?.id}\nAmount: ${gig.price} USDC\nGas Fee: $0.00 (Sponsored by Paymaster)\nPaymaster Account: UGF_Paymaster_Base_Sepolia`,
      });

      setStepperAction('release');
      setStepperOpen(true);
    } catch (err: any) {
      console.error(err);
      setLoading(false);
    }
  }

  const handleStepperComplete = async () => {
    try {
      if (stepperAction === 'lock') {
        const mockTxHash = `0xMockStart${Date.now()}`;
        const res = await fetch('/api/orders', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contractId: -1, 
            gigId: gig.id,
            freelancer: gig.freelancer,
            client: address,
            amount: gig.price,
            lockTxHash: mockTxHash
          })
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to create order');

        setStepperOpen(false);
        setLoading(false);
        alert(`🎉 Escrow locked successfully! Order is now active.`);
        window.location.reload();
      } else {
        // Complete order
        const res = await fetch('/api/orders', {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            orderId: activeOrder.id
          })
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to complete order');

        setStepperOpen(false);
        setLoading(false);
        alert('💸 Funds have been successfully released to the freelancer!');
        window.location.reload();
      }
    } catch (err: any) {
      console.error(err);
      alert('Transaction failed: ' + err.message);
      setStepperOpen(false);
      setLoading(false);
    }
  };

  return (
    <>
      {activeOrder ? (
        <>
          {isFreelancer && activeOrder.status === 'active' && (
            <button 
              onClick={() => setDeliveryOpen(true)}
              disabled={loading}
              className="mt-4 w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-2.5 px-4 rounded-xl transition hover:shadow-[0_0_15px_rgba(59,130,246,0.25)] disabled:opacity-50 text-sm tracking-wider uppercase"
            >
              Upload & Deliver to IPFS
            </button>
          )}

          {isClient && activeOrder.status === 'active' && (
            <div className="mt-4 w-full text-center text-xs text-white/50 bg-white/5 rounded-xl py-3 border border-white/10 uppercase tracking-widest">
              Awaiting Freelancer Delivery
            </div>
          )}

          {isClient && activeOrder.status === 'delivered' && (
            <div className="mt-4 flex flex-col gap-2">
              <button 
                onClick={handleRelease}
                disabled={loading}
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold py-2.5 px-4 rounded-xl transition hover:shadow-[0_0_15px_rgba(16,185,129,0.25)] disabled:opacity-50 text-sm tracking-wider uppercase"
              >
                {loading ? 'Processing...' : 'Run AI QA & Approve'}
              </button>
              
              <button 
                onClick={handleDispute}
                disabled={loading}
                className="w-full bg-transparent border border-rose-500/50 hover:bg-rose-500/10 text-rose-400 font-semibold py-2.5 px-4 rounded-xl transition disabled:opacity-50 text-xs tracking-wider uppercase"
              >
                Raise AI Dispute
              </button>
            </div>
          )}
        </>
      ) : (
        isClient && (
          <button 
            onClick={handleHire}
            disabled={loading}
            className="mt-4 w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-semibold py-2.5 px-4 rounded-xl transition hover:shadow-[0_0_15px_rgba(124,58,237,0.25)] disabled:opacity-50 text-sm tracking-wider uppercase"
          >
            {loading ? 'Initiating Escrow...' : 'Hire Freelancer (Lock Escrow)'}
          </button>
        )
      )}

      <UGFStepperModal
        isOpen={stepperOpen}
        onClose={() => {
          setStepperOpen(false);
          setLoading(false);
        }}
        title={stepperAction === 'lock' ? `Gig Escrow Deposit` : `Release Escrow Funds`}
        price={gig.price.toString()}
        actionType={stepperAction}
        onComplete={handleStepperComplete}
      />

      <AIQAModal 
        isOpen={aiQAOpen} 
        onClose={() => setAiQAOpen(false)} 
        onComplete={handleAIQAComplete} 
        gigTitle={gig.title} 
      />

      <DeliveryModal
        isOpen={deliveryOpen}
        onClose={() => setDeliveryOpen(false)}
        onComplete={handleDeliver}
      />
    </>
  );
}