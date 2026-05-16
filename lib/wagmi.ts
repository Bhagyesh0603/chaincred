import { createConfig, http } from "wagmi";
import { baseSepolia } from "wagmi/chains";
import { injected, metaMask, coinbaseWallet } from "wagmi/connectors";

// Zero cost wallet config — no WalletConnect, no signups needed.
// Works with MetaMask extension, Coinbase Wallet extension, or any injected wallet.
export const wagmiAdapter = createConfig({
  chains: [baseSepolia],
  connectors: [
    injected(),
    metaMask(),
    coinbaseWallet({ appName: "ProofFlow AI" }),
  ],
  transports: {
    [baseSepolia.id]: http(),
  },
  ssr: true,
});
