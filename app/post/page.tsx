"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUGFModal } from "@tychilabs/react-ugf";
import { parseEther } from "viem";
import { useAccount } from "wagmi";
import { BrowserProvider } from "ethers";

import { Contract } from "ethers";

const GIGCHAIN_ABI = [
  {
    "inputs": [
      { "internalType": "string", "name": "_title", "type": "string" },
      { "internalType": "string", "name": "_description", "type": "string" },
      { "internalType": "uint256", "name": "_price", "type": "uint256" }
    ],
    "name": "postGig",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
] as const;

// We will replace this after we deploy the contract!
const GIGCHAIN_ADDRESS = "0x0000000000000000000000000000000000000000";

export default function PostGigPage() {
  const router = useRouter();
  const [keywords, setKeywords] = useState("");
  const [loading, setLoading] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [price, setPrice] = useState("10"); // Default 10 USDC/ETH
  const [gigData, setGigData] = useState<{ title: string; description: string } | null>(null);
  
  const { openUGF, result } = useUGFModal();
  const { address } = useAccount();

  // Handle result from UGF Modal
  useEffect(() => {
    if (result?.txHash && isPublishing && gigData && address) {
      // Save it to the database once gasless tx completes
      fetch("/api/gigs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: gigData.title,
          description: gigData.description,
          price: price,
          freelancer: address,
          txHash: result.txHash
        })
      }).then(() => {
        setIsPublishing(false);
        alert(`Gig Posted Gasless-ly! TxHash: ${result.txHash}`);
        router.push("/dashboard");
      });
    }
  }, [result, isPublishing, gigData, price, address, router]);

  const generateGig = async () => {
    if (!keywords) return;
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keywords }),
      });
      const data = await res.json();
      if (res.ok) {
        setGigData({ title: data.title, description: data.description });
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
    if (!gigData) return;
    if (!address) {
      alert("Please connect your wallet first!");
      return;
    }
    
    setIsPublishing(true);
    try {
      if (GIGCHAIN_ADDRESS === "0x0000000000000000000000000000000000000000") {
         alert("Please deploy the Smart Contract first and insert the Address!");
         setIsPublishing(false);
         return;
      }

      // We need to request the modern injected provider
      if (!(window as any).ethereum) {
         alert("No ethereum wallet found");
         setIsPublishing(false);
         return;
      }

      const provider = new BrowserProvider((window as any).ethereum);
      const signer = await provider.getSigner();

      // Encode the transaction data
      const contract = new Contract(GIGCHAIN_ADDRESS, GIGCHAIN_ABI, signer);
      const tx = await contract.postGig.populateTransaction(
        gigData.title, 
        gigData.description, 
        parseEther(price)
      );

      // Open the UGF Modal for gasless confirmation
      openUGF({
        signer,
        tx,
        destChainId: "84532" // Base Sepolia
      });

    } catch (error) {
      console.error("Gasless Tx Failed:", error);
      alert("Error publishing gig. See console.");
      setIsPublishing(false);
    }
  };

  return (
    <div className="container mx-auto max-w-2xl py-12 px-4 gap-6 flex flex-col">
      <h1 className="text-3xl font-bold">Post a new Gig</h1>

      <div className="bg-gray-100 dark:bg-gray-900 p-6 rounded-xl space-y-4">
        <label className="block font-medium">Keywords or idea for your Gig</label>
        <textarea
          className="w-full p-3 rounded border dark:bg-gray-800 dark:border-gray-700"
          rows={3}
          placeholder="e.g. Modern minimalist logo design for tech startup"
          value={keywords}
          onChange={(e) => setKeywords(e.target.value)}
        />
        <button onClick={generateGig} disabled={loading || !keywords} className="w-full py-2 bg-blue-600 text-white rounded font-medium disabled:opacity-50 transition-opacity">
          {loading ? "Generating using AI..." : "Generate Professional Description"}
        </button>
      </div>

      {gigData && (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 space-y-4 shadow-sm">
          <h2 className="text-xl font-bold">{gigData.title}</h2>
          <div className="whitespace-pre-wrap text-gray-700 dark:text-gray-300">
            {gigData.description}
          </div>

          <div className="pt-4 flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">Price (ETH/USDC)</label>
              <input 
                type="number" 
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700" 
              />
            </div>
          </div>

          <div className="pt-4 flex gap-4">
            <button onClick={() => setGigData(null)} className="flex-1 py-2 rounded font-medium border border-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              Discard
            </button>
            <button onClick={publishGig} disabled={isPublishing} className="flex-1 py-2 bg-green-600 text-white rounded font-medium hover:bg-green-700 transition-colors disabled:opacity-50">
              {isPublishing ? "Posting..." : "Post to GigChain Free!"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
