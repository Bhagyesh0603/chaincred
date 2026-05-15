import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { baseSepolia } from "wagmi/chains";

export const wagmiAdapter = getDefaultConfig({
  appName: "ProofFlow AI",
  // IMPORTANT: You MUST use a real Project ID from https://cloud.walletconnect.com for the connection to work.
  // The 'Proposal expired' error occurs because the fake/dummy project ID is rejected by WalletConnect.
  projectId: "c18a91f5d9472e0a294d13fb590a2a4b", 
  chains: [baseSepolia],
  ssr: true, // If your dApp uses server side rendering (SSR)
});
