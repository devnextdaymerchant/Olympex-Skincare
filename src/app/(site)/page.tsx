import type { Metadata } from "next";
import { AboutTeaser } from "@/components/home/AboutTeaser";
import { Assurances } from "@/components/home/Assurances";
import { CategoryIndex } from "@/components/home/CategoryIndex";
import { FaqSection } from "@/components/home/FaqSection";
import { Hero } from "@/components/home/Hero";
import { IngredientCards } from "@/components/home/IngredientCards";
import { ReadTheLabel } from "@/components/home/ReadTheLabel";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { RoutineSection } from "@/components/home/RoutineSection";
import { Showcase } from "@/components/home/Showcase";
import { Spotlight } from "@/components/home/Spotlight";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} | ${siteConfig.tagline}` },
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Assurances />
      <Showcase />
      <CategoryIndex />
      <RoutineSection />
      <Spotlight />
      <IngredientCards />
      <ReadTheLabel />
      <AboutTeaser />
      <ReviewsSection />
      <FaqSection />
    </>
  );
}
