import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { baseSepolia } from "wagmi/chains";

export const wagmiAdapter = getDefaultConfig({
  appName: "ProofFlow AI",
  projectId: "YOUR_PROJECT_ID", // It's fine for a demo hackathon if empty, though WalletConnect might complain. Let's provide a dummy one if needed or leave a placeholder.
  chains: [baseSepolia],
  ssr: true, // If your dApp uses server side rendering (SSR)
});
