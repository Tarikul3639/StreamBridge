import { AuroraBackground } from "@/components/aurora-background";
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { FeaturesSection } from "@/components/features-section";
import { FormatsSection } from "@/components/formats-section";
import { HowItWorksSection } from "@/components/how-it-works-section";
import { FaqSection } from "@/components/faq-section";
import { CtaSection } from "@/components/cta-section";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <main className="relative min-h-screen">
      <AuroraBackground />
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <FormatsSection />
      <HowItWorksSection />
      <FaqSection />
      <CtaSection />
      <Footer />
    </main>
  );
}
