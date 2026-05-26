import HeroSection from "@/components/home/HeroSection";
import MissionSection from "@/components/home/MissionSection";
import AboutSection from "@/components/home/AboutSection";
import ImpactSection from "@/components/home/ImpactSection";
import CorePrograms from "@/components/home/CorePrograms";
import GallerySection from "@/components/home/GallerySection";
import DonateSection from "@/components/home/DonateSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <MissionSection />
      <AboutSection />
      <CorePrograms />
      <GallerySection />
      <ImpactSection />
      <DonateSection />
      <TestimonialsSection />
    </>
  );
}