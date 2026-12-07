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
  title: "Stocka — ERP y punto de venta para comercios | Axeliron",
  description:
    "Stocka es el ERP y punto de venta para ferreterías, distribuidoras y cadenas de locales: stock separado por sucursal, precios flexibles, cajas con arqueo ciego y auditoría que nadie puede borrar. Probalo 14 días gratis.",
  keywords:
    "ERP, punto de venta, POS, multi-sucursal, control de stock, arqueo ciego, ferreterías, distribuidoras, cadenas de locales, Argentina",
  openGraph: {
    title: "Stocka — ERP y punto de venta para comercios",
    description: "Cajas a prueba de fraude, stock por sucursal y auditoría que nadie puede borrar. Por Axeliron.",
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
