import type { Metadata } from "next";
import { Space_Grotesk, IBM_Plex_Mono, Source_Serif_4 } from "next/font/google";
import { CartProvider } from "@/components/cart/CartProvider";
import { FloatingTicket } from "@/components/cart/FloatingTicket";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500"],
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "The Cupping Room",
    template: "%s · The Cupping Room",
  },
  description:
    "A coffee shop built around the ritual of cupping — origin, process, and tasting notes at counter level.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${ibmPlexMono.variable} ${sourceSerif.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingTicket />
        </CartProvider>
      </body>
    </html>
  );
}
