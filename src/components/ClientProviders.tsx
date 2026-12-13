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
import { usePathname } from "next/navigation";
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

const MusicPlayer = dynamic(() => import("@/components/MusicPlayer"), {
  ssr: false,
});
const Footer = dynamic(() => import("@/components/Footer"), {
  ssr: false,
  loading: () => null,
});

export default function ClientProviders({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith("/admin");

  return (
    <UIProvider>
      <AuthProvider>
        <ProductProvider>
          <CartProvider>
            <WishlistProvider>
              <MembershipProvider>
                <LoadingScreen />
                {!isAdminRoute && <Navbar />}
                {!isAdminRoute && <Drawers />}
                {!isAdminRoute && <MusicPlayer />}
                <main>{children}</main>
                {!isAdminRoute && <Footer />}
              </MembershipProvider>
            </WishlistProvider>
          </CartProvider>
        </ProductProvider>
      </AuthProvider>
    </UIProvider>
  );
}
