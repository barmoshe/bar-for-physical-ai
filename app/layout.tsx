import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Outfit } from "next/font/google";
import "@/src/site/marketing-base.css";
import "@/src/site/site.css";
import "@/src/site/tokens.css";

const f0 = Outfit({ subsets: ["latin"], weight: ["400","500","600","700"], variable: "--bf-font", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://bar-for-physical-ai.vercel.app"),
  title: "Bar Moshe, AI Engineer for a physical AI team",
  description: "AI and full-stack engineer applying to a stealth physical AI startup.",
  robots: { index: false, follow: false },
  openGraph: { title: "Bar Moshe, AI Engineer for a physical AI team", description: "AI and full-stack engineer applying to a stealth physical AI startup.", type: "website" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" className={[f0.variable].join(" ")}>
      <body>
        <Script src="https://bar-for-companies.vercel.app/track.js" data-bar-for-id="physical-ai" strategy="afterInteractive" />
        {children}
      </body>
    </html>
  );
}
