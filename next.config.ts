import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hide the "N" dev badge (dev-only; never shown on the live site).
  devIndicators: false,
  // Dev only: lets phones/tablets on the same Wi-Fi open the local dev server (e.g. http://192.168.x.x:3000).
  allowedDevOrigins: ["192.168.*.*"],
  // Contact details now live on the appointments page.
  redirects: async () => [
    { source: "/contact", destination: "/appointments", permanent: true },
    // Aquamarine & Sapphire was split into two collections (Dec 2026).
    { source: "/collections/aquamarine-and-sapphire", destination: "/collections/sapphires", permanent: true },
  ],
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // 90 is used for the large homepage photos (banner, categories, editorial).
    qualities: [75, 90],
    remotePatterns: [
      { protocol: "https", hostname: "cdn.shopify.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
