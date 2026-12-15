import { HeroSection } from "@/components/sections/HeroSection";
import { FocusSection } from "@/components/sections/FocusSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { CertsSection } from "@/components/sections/CertsSection";
import { GlyphPortalSection } from "@/components/sections/GlyphPortalSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FocusSection />
      <WorkSection />
      <AboutSection />
      <CertsSection />
      <GlyphPortalSection />
      <ContactSection />
    </>
  );
}
