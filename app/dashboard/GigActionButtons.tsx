'use client';

import { useState } from 'react';

export default function GigActionButtons({ gig }: { gig: any }) {
  const [loading, setLoading] = useState(false);

  // Check if gig already has an active order (status !== 'completed')
  const activeOrder = gig.orders && gig.orders.length > 0 
    ? gig.orders.find((o: any) => o.status === 'active') 
    : null;

  async function handleHire() {
    setLoading(true);
    try {
      // 1. Simulate the Blockchain delay (2 seconds)
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockTxHash = `0xMockStart${Date.now()}`;
      
      // 2. Hit the database API directly to save the order
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contractId: -1, 
          gigId: gig.id,
          freelancer: gig.freelancer,
          amount: gig.price,
          lockTxHash: mockTxHash
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to create order');

      alert(`✅ Mock: Successfully hired! Payment logically locked in escrow.\n(Fake Hash: ${mockTxHash})`);
      window.location.reload();
    } catch (err: any) {
      console.error(err);
      alert('Failed to lock payment: ' + err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleRelease() {
    if (!activeOrder) return;
    setLoading(true);
    try {
      // 1. Simulate Blockchain delay (2 seconds)
      await new Promise(resolve => setTimeout(resolve, 2000));

      // 2. Update order status to completed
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

      alert('💸 Mock: Funds have been magically released to the freelancer!');
      window.location.reload();
    } catch (err: any) {
      console.error(err);
      alert('Failed to release funds: ' + err.message);
    } finally {
      setLoading(false);
    }
  }

  // If there's an active order, show Release Funds
  if (activeOrder) {
    return (
      <button 
        onClick={handleRelease}
        disabled={loading}
        className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-xl transition disabled:opacity-50"
      >
        {loading ? 'Processing on Mock-chain...' : 'Approve & Release Funds'}
      </button>
    );
  }

  // Otherwise show Hire
  return (
    <button 
      onClick={handleHire}
      disabled={loading}
      className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-xl transition disabled:opacity-50"
    >
      {loading ? 'Locking Mock Payment...' : 'Hire Freelancer (Mock Escrow)'}
    </button>
  );
}