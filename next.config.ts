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
    // www.yaranewyork.com -> yaranewyork.com
    { source: "/:path*", has: [{ type: "host", value: "www.yaranewyork.com" }], destination: "https://yaranewyork.com/:path*", permanent: true },
    // Addresses from the old WordPress site, so Google results and old links still land somewhere useful.
    ...[
      ["/about-us", "/about"],
      ["/rings", "/shop?category=Rings"],
      ["/necklace", "/shop?category=Necklaces"],
      ["/bracelets", "/shop?category=Bracelets"],
      ["/earrings", "/shop?category=Earrings"],
      ["/collection", "/collections"],
      ["/product/:slug", "/shop"],
      ["/my-account/:path*", "/"],
      ["/checkout", "/cart"],
      ["/refund-policy", "/delivery-returns"],
      ["/return-and-refund-policy", "/delivery-returns"],
      ["/return-refund-policy", "/delivery-returns"],
      ["/shipping-policy", "/delivery-returns"],
      ["/privacy-policy", "/privacy"],
      ["/terms-conditions", "/terms"],
      ["/feed", "/"],
      ["/comments/feed", "/"],
    ].map(([source, destination]) => ({ source, destination, permanent: true })),
  ],
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Serve image files as-is. Vercel's Hobby plan caps image optimizations per
    // month; once the cap is hit, every uncached size returns 402 and shows as a
    // broken photo. Our files are already web-sized (product JPGs ~1200px/100KB).
    unoptimized: true,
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
