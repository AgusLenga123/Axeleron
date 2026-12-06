import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Providers } from "@/components/layout/Providers";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
});

export const metadata: Metadata = {
  title: "Stocka — El ERP con IA para pymes | Axeliron",
  description:
    "Stocka es el ERP con inteligencia artificial para pymes: stock, ventas, compras y caja en un solo sistema. Sumale landing y chatbot o callbot para tener la suite tecnológica completa.",
  keywords:
    "ERP, ERP con IA, sistema de gestión, control de stock, pymes, inteligencia artificial, ventas, compras, caja, Argentina",
  openGraph: {
    title: "Stocka — El ERP con IA para pymes",
    description: "Stock, ventas, compras y caja en un solo sistema, con una IA que te dice qué hacer. Por Axeliron.",
    type: "website",
    locale: "es_AR",
  },
};

export const viewport: Viewport = {
  themeColor: "#07070a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={cn("dark scroll-smooth", geist.variable, geistMono.variable, instrument.variable)}
    >
      <body className="noise min-h-screen bg-background font-sans antialiased">
        <Providers>
          <Navbar />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
