import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  ...(process.env.PORTFOLIO_STATIC_REVIEW === "1" ? { robots: { index: false, follow: false } } : {}),
  title: { default: "Muhamad Awad — Art Director", template: "%s — Muhamad Awad" },
  description: "Portfolio of Muhamad Awad, art director with over seven years of experience.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" /><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Big+Shoulders:wght@600;700;800&family=IBM+Plex+Mono:wght@400;500;600&family=Instrument+Sans:wght@400;500;600&display=swap" /></head><body>{children}</body></html>;
}
