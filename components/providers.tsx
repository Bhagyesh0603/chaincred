"use client";

import * as React from "react";
import { wagmiAdapter } from "@/lib/wagmi";
import { WagmiProvider } from "wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { UGFProvider } from "@tychilabs/react-ugf";

const queryClient = new QueryClient();

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <WagmiProvider config={wagmiAdapter}>
      <QueryClientProvider client={queryClient}>
        <UGFProvider mode="testnet">
          {children}
        </UGFProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
