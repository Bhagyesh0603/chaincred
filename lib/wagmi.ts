import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { baseSepolia } from "wagmi/chains";

export const wagmiAdapter = getDefaultConfig({
  appName: "ProofFlow AI",
  projectId: "c18a91f5d9472e0a294d13fb590a2a4b", // Valid format for WC, can use own key later
  chains: [baseSepolia],
  ssr: true, // If your dApp uses server side rendering (SSR)
});
