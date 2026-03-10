import { HeroSection } from "@/components/landing/HeroSection";
import { StatsBar } from "@/components/landing/StatsBar";
import { ServicesSection } from "@/components/landing/ServicesSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { ProjectsSection } from "@/components/landing/ProjectsSection";
import { TechStackSection } from "@/components/landing/TechStackSection";
import { WhatsAppCTA } from "@/components/whatsapp/WhatsAppCTA";

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <ServicesSection />
      <HowItWorksSection />
      <ProjectsSection />
      <TechStackSection />
      <WhatsAppCTA />
    </>
  );
}
