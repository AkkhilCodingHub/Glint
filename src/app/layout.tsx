import type { Metadata } from "next";
import { Archivo, Bayon } from "next/font/google";
import "./globals.css";
import ClientProviders from "@/components/ClientProviders";
import Script from "next/script";
import { ReactNode } from "react";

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

import type { Viewport } from "next";

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: {
    default: "GLINT | Premium Accessories & Apparel",
    template: "%s | GLINT"
  },
  description:
    "Discover exclusive jewelry, watches, perfumes, and apparel at GLINT. Elevate your aura with our curated luxury collections. Join the Members Club for exclusive drops.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      process.env.NEXTAUTH_URL ||
      "https://glint-vert.vercel.app"
  ),
  openGraph: {
    title: "GLINT | Premium Accessories & Apparel",
    description: "Discover exclusive jewelry, watches, perfumes, and apparel at GLINT. Elevate your aura.",
    url: "/",
    siteName: "GLINT",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GLINT | Premium Accessories & Apparel",
    description: "Discover exclusive jewelry, watches, perfumes, and apparel at GLINT.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${bayon.variable}`}>
      <body suppressHydrationWarning>
        <ClientProviders>{children}</ClientProviders>
        {}
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
