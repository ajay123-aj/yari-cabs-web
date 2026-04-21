import { CtaBand } from "@/components/home/cta-band";
import { FeaturedFleet } from "@/components/home/featured-fleet";
import { HeroSection } from "@/components/home/hero-section";
import { OffersStrip } from "@/components/home/offers-strip";
import { Testimonials } from "@/components/home/testimonials";
import { TourPackages } from "@/components/home/tour-packages";
import { TrustMarquee } from "@/components/home/trust-marquee";
import { ValueProps } from "@/components/home/value-props";

export function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      <HeroSection />
      <TrustMarquee />
      <OffersStrip />
      <ValueProps />
      <FeaturedFleet />
      <TourPackages />
      <Testimonials />
      <CtaBand />
    </main>
  );
}
