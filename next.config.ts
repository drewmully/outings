import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https" as const, hostname: "cdn.shopify.com" },
    ],
  },
};

export default nextConfig;
