import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Prevent Next.js (Webpack) from attempting to resolve dynamic, optional imports that don't exist in our evm-only project
  webpack: (config) => {
    config.resolve.fallback = {
      ...config.resolve.fallback,
      "@solana/web3.js": false,
      "@mysten/sui/jsonRpc": false,
      "@mysten/sui": false,
    };
    return config;
  },
  // Tells Next 16's Turbopack dev server not to panic about the webpack override above
  turbopack: {},
  async headers() {
    return [
      {
        // Add headers to solve the Cross-Origin-Opener-Policy browser error
        // Using "same-origin-allow-popups" instead of "same-origin" to ensure
        // Coinbase Wallet and other web3 popups can communicate back to the app.
        source: "/:path*",
        headers: [
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin-allow-popups",
          },
          {
            key: "Cross-Origin-Embedder-Policy",
            value: "unsafe-none",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
