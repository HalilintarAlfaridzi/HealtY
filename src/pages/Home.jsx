import FinalCTASection from "../components/sections/FinalCTASection";
import HeroSection from "../components/sections/HeroSection";
import PackagePreviewSection from "../components/sections/PackagePreviewSection";
import PricingPreviewSection from "../components/sections/PricingPreviewSection";
import ServiceAreaPreviewSection from "../components/sections/ServiceAreaPreviewSection";
import TestimonialsPreviewSection from "../components/sections/TestimonialsPreviewSection";
import WhyChooseSection from "../components/sections/WhyChooseSection";

function Home() {
  return (
    <>
      <HeroSection />
      <WhyChooseSection />
      <PackagePreviewSection />
      <PricingPreviewSection />
      <TestimonialsPreviewSection />
      <ServiceAreaPreviewSection />
      <FinalCTASection />
    </>
  );
}

export default Home;
