import type { Metadata } from "next";
import {
  Barlow_Semi_Condensed,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { CartDrawer, CartProvider } from "@/components/layout/CartDrawer";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-jakarta",
  display: "swap",
});

const barlowSemiCondensed = Barlow_Semi_Condensed({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-poster",
  display: "swap",
});

export const metadata: Metadata = {
  title: "THE LITTLE HOUSE | Crumbs • Coffee • Creamery — Hyderabad",
  description:
    "Small-batch bakes, specialty coffee, and artisan ice cream creamery in Hyderabad. Fresh crumbs, good coffee, happy hearts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${playfairDisplay.variable} ${plusJakartaSans.variable} ${barlowSemiCondensed.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-cream text-ink font-sans">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
