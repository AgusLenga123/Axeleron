import type { Metadata } from "next";
import { site } from "@/lib/site";
import { Hero } from "@/components/landing/Hero";
import { Marquee } from "@/components/landing/Marquee";
import { Showcase } from "@/components/landing/Showcase";
import { Conversion } from "@/components/landing/Conversion";
import { Process } from "@/components/landing/Process";
import { Pricing } from "@/components/landing/Pricing";
import { Booking } from "@/components/landing/Booking";
import { FAQ } from "@/components/landing/FAQ";
import { FinalCTA, StickyCTA } from "@/components/landing/FinalCTA";

export const metadata: Metadata = {
  title: `Landings que venden, online en ${site.deliveryDays} días por USD ${site.price} | Axeliron`,
  description: `Diseño, copy y desarrollo de landing pages de alta conversión. Lista en ${site.deliveryDays} días hábiles, USD ${site.price} pago único y garantía de satisfacción.`,
  keywords: "landing page, landing page barata, alta conversión, diseño web, leads, landing en 7 días, coaches, clínicas, pymes",
  openGraph: {
    title: `Axeliron — Tu landing que vende, online en ${site.deliveryDays} días`,
    description: `Landing pages de alta conversión por USD ${site.price}. Diseño + copy + desarrollo en ${site.deliveryDays} días hábiles.`,
    type: "website",
    locale: "es_AR",
  },
};

export default function LandingsPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-background text-foreground">
      <Hero />
      <Marquee />
      <Showcase />
      <Conversion />
      <Process />
      <Pricing />
      <Booking />
      <FAQ />
      <FinalCTA />
      <StickyCTA />
    </main>
  );
}
