import { heroSlides } from "@/config/hero-slides";
import { HeroSlider } from "@/components/home/hero-slider";

export function HeroSection() {
  return <HeroSlider slides={heroSlides} />;
}
