import { AboutBand } from "@/components/home/AboutBand";
import { FavoritesCarousel } from "@/components/home/FavoritesCarousel";
import { HeroSection } from "@/components/home/HeroSection";
import { LocationSection } from "@/components/home/LocationSection";
import { PillarsGrid } from "@/components/home/PillarsGrid";
import { PlaceAndComboSection } from "@/components/home/PlaceAndComboSection";
import { TestimonialsAndFaq } from "@/components/home/TestimonialsAndFaq";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutBand />
      <FavoritesCarousel />
      <PillarsGrid />
      <PlaceAndComboSection />
      <TestimonialsAndFaq />
      <LocationSection />
    </>
  );
}
