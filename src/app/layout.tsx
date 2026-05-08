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
  title: "GLINT",
  description: "Exact replica of the luxury essentials collection.",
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
              <MembershipProvider>
                <Navbar />
                <Drawers />
                <MusicPlayer />
                <main>{children}</main>
                <Footer />
                <Script src="https://checkout.razorpay.com/v1/checkout.js" />
              </MembershipProvider>
            </CartProvider>
          </AuthProvider>
        </UIProvider>
      </body>
    </html>
  );
}
