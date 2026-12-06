import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Muhamad Awad — Art Director", template: "%s — Muhamad Awad" },
  description: "Portfolio of Muhamad Awad, art director with over seven years of experience.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
