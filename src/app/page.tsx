import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileCTA } from "@/components/layout/MobileCTA";
import { BudgetSection } from "@/components/sections/BudgetSection";
import { CommunitiesSection } from "@/components/sections/CommunitiesSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { HeroSection } from "@/components/sections/HeroSection";
import { IntroductionSection } from "@/components/sections/IntroductionSection";
import { RenovationJourney } from "@/components/sections/RenovationJourney";
import { RenovationServices } from "@/components/sections/RenovationServices";
import { WhyRichmanSection } from "@/components/sections/WhyRichmanSection";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <IntroductionSection />
        <RenovationServices />
        <RenovationJourney />
        <CommunitiesSection />
        <BudgetSection />
        <WhyRichmanSection />
        <FAQSection />
        <FinalCTASection />
      </main>
      <Footer />
      <MobileCTA />
    </>
  );
}
