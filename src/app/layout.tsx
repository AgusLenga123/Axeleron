import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Providers } from "@/components/layout/Providers";
import { Analytics } from "@/components/analytics/Analytics";
import { GoogleTagManager } from "@/components/analytics/GoogleTagManager";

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

// Valores por defecto del sitio. Cada página define su title, description y canonical con pageMetadata().
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  description:
    "Stocka, el ERP y punto de venta para comercios multi-sucursal, landings que venden y chatbots y callbots con IA. Por Axeliron.",
  openGraph: {
    siteName: site.name,
    type: "website",
    locale: "es_AR",
  },
  twitter: {
    card: "summary_large_image",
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
      lang="es-AR"
      className={cn("dark scroll-smooth", geist.variable, geistMono.variable, instrument.variable)}
    >
      <body className="noise min-h-screen bg-background font-sans antialiased">
        <GoogleTagManager />
        <Analytics />
        <Providers>
          <Navbar />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
