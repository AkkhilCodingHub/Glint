import type { Metadata } from "next";
import { Archivo, Bayon } from "next/font/google";
import "./globals.css";
import ClientProviders from "@/components/ClientProviders";
import Script from "next/script";
import { ReactNode } from "react";

// next/font inlines fonts into <head> and adds preconnect automatically.
// display: "swap" → text renders immediately with a fallback font.
const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-main",
  display: "swap",
  preload: true,
});

const bayon = Bayon({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-condensed",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "GLINT | Premium Accessories & Apparel",
  description:
    "Discover exclusive jewelry, watches, perfumes, and apparel at GLINT. Elevate your aura with our curated luxury collections. Join the Members Club for exclusive drops.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${bayon.variable}`}>
      <body suppressHydrationWarning>
        <ClientProviders>{children}</ClientProviders>
        {/* Razorpay: loaded after the page is interactive, never blocks render */}
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
