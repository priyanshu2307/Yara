import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WelcomePopup } from "@/components/welcome-popup";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Tracking } from "@/components/tracking";
import { site } from "@/lib/site";
import { SITE_URL } from "@/lib/url";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

// Clean sans for prices, labels, menus and body copy (Cormorant stays for headings and product names).
const jost = Jost({ variable: "--font-jost", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.description,
  metadataBase: new URL(SITE_URL),
  openGraph: { siteName: site.name, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
  // Plain, stable icon URLs (files live in public/), so Google's favicon crawler sees the same address on every deploy.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
        <WelcomePopup
          // Birthday field appears once SHOPIFY_ADMIN_ACCESS_TOKEN is set (needed to save it in Shopify).
          collectBirthday={Boolean(process.env.SHOPIFY_ADMIN_ACCESS_TOKEN)}
          image={{ src: "/images/brand/emerald-necklace.webp", alt: "Emerald riviera necklace" }}
        />
        <Analytics />
        <SpeedInsights />
        <Tracking />
      </body>
    </html>
  );
}
