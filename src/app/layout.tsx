import type { Metadata } from "next";
import { Archivo, Bayon } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Drawers from "@/components/Drawers";
import { UIProvider } from "@/context/UIContext";
import { MembershipProvider } from "@/context/MembershipContext";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthProvider";
import { WishlistProvider } from "@/context/WishlistContext";
import MusicPlayer from "@/components/MusicPlayer";
import Script from "next/script";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-main",
});

const bayon = Bayon({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-condensed",
});

export const metadata: Metadata = {
  title: "GLINT | Premium Accessories & Apparel",
  description: "Discover exclusive jewelry, watches, perfumes, and apparel at GLINT. Elevate your aura with our curated luxury collections. Join the Members Club for exclusive drops.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${bayon.variable}`}>
      <body suppressHydrationWarning>
        <UIProvider>
          <AuthProvider>
            <CartProvider>
              <WishlistProvider>
                <MembershipProvider>
                  <Navbar />
                  <Drawers />
                  <MusicPlayer />
                  <main>{children}</main>
                  <Footer />
                  <Script src="https://checkout.razorpay.com/v1/checkout.js" />
                </MembershipProvider>
              </WishlistProvider>
            </CartProvider>
          </AuthProvider>
        </UIProvider>
      </body>
    </html>
  );
}
