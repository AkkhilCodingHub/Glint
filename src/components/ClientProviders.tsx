"use client";

/**
 * ClientProviders — thin "use client" wrapper that lives in the layout.
 *
 * Rules:
 *  • Server Components cannot use `ssr: false` with next/dynamic.
 *  • All context providers are client-only anyway.
 *  • Keeping this file small means layout.tsx stays a Server Component
 *    (good for metadata, fonts, etc.).
 */

import dynamic from "next/dynamic";
import { UIProvider } from "@/context/UIContext";
import { MembershipProvider } from "@/context/MembershipContext";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthProvider";
import { WishlistProvider } from "@/context/WishlistContext";
import { ProductProvider } from "@/context/ProductContext";
import Navbar from "@/components/Navbar";
import Drawers from "@/components/Drawers";
import LoadingScreen from "@/components/LoadingScreen";
import { ReactNode } from "react";

// Below-fold / client-only — split into separate chunks, never in SSR bundle
const MusicPlayer = dynamic(() => import("@/components/MusicPlayer"), {
  ssr: false,
});
const Footer = dynamic(() => import("@/components/Footer"), {
  ssr: false,
  loading: () => null,
});

export default function ClientProviders({ children }: { children: ReactNode }) {
  return (
    <UIProvider>
      <AuthProvider>
        <ProductProvider>
          <CartProvider>
            <WishlistProvider>
              <MembershipProvider>
                <LoadingScreen />
                <Navbar />
                <Drawers />
                <MusicPlayer />
                <main>{children}</main>
                <Footer />
              </MembershipProvider>
            </WishlistProvider>
          </CartProvider>
        </ProductProvider>
      </AuthProvider>
    </UIProvider>
  );
}
