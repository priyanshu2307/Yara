import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hide the "N" dev badge (dev-only; never shown on the live site).
  devIndicators: false,
  // Contact details now live on the appointments page.
  redirects: async () => [{ source: "/contact", destination: "/appointments", permanent: true }],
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
