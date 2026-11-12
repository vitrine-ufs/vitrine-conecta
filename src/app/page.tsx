import { Navbar } from "@/src/components/landing/Navbar";
import { HeroSection } from "@/src/components/landing/HeroSection";
import { ObjectiveSection } from "@/src/components/landing/ObjectiveSection";
import { FeaturesSection } from "@/src/components/landing/FeaturesSection";
import { HowItWorksSection } from "@/src/components/landing/HowItWorksSection";
import { DifferentialsSection } from "@/src/components/landing/DifferentialsSection";
import { TeamSection } from "@/src/components/landing/TeamSection";
import { ContactSection } from "@/src/components/landing/ContactSection";
import { SiteFooter } from "@/src/components/landing/SiteFooter";

export default function PosterPresentationPage() {
  return (
    <div id="topo" className="min-h-screen flex flex-col bg-[#f6f8fa] text-slate-900">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ObjectiveSection />
        <FeaturesSection />
        <HowItWorksSection />
        <DifferentialsSection />
        <TeamSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
