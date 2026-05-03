import type { Metadata } from "next";
import { Archivo, Bayon } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Drawers from "@/components/Drawers";
import { UIProvider } from "@/context/UIContext";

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
  title: "DRIP ESSENTIALS | GLINT",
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
          <Navbar />
          <Drawers />
          <main>{children}</main>
          <Footer />
        </UIProvider>
      </body>
    </html>
  );
}
