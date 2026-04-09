import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { ProblemSection } from "../components/ProblemSection";
import { MetricsSection } from "../components/MetricsSection";
import { ModulesSection } from "../components/ModulesSection";
import { HowItWorksSection } from "../components/HowItWorksSection";
import { AudienceSection } from "../components/AudienceSection";
import { PricingSection } from "../components/PricingSection";
import { CTASection } from "../components/CTASection";
import { FAQSection } from "../components/FAQSection";
import { Footer } from "../components/Footer";

export default function Index() {
  return (
    <div className="min-h-screen bg-[#020408]">
      <Navbar />
      <Hero />
      <ProblemSection />
      <MetricsSection />
      <section id="plataforma">
        <ModulesSection />
      </section>
      <HowItWorksSection />
      <AudienceSection />
      <PricingSection />
      <CTASection />
      <FAQSection />
      <Footer />
    </div>
  );
}
