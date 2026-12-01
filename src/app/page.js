import Hero from "@/components/sections/Hero";
import ProductIntro from "@/components/sections/ProductIntro";
import FeaturesShowcase from "@/components/sections/FeaturesShowcase";
import PrivacySection from "@/components/sections/PrivacySection";
import SecurityPreview from "@/components/sections/SecurityPreview";
import HowItWorks from "@/components/sections/HowItWorks";
import Screenshots from "@/components/sections/Screenshots";
import FaqSection from "@/components/sections/FaqSection";
import DownloadCTA from "@/components/sections/DownloadCTA";
import { FAQ_ITEMS } from "@/data/faq";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductIntro />
      <FeaturesShowcase />
      <PrivacySection />
      <SecurityPreview />
      <HowItWorks />
      <Screenshots />
      <FaqSection items={FAQ_ITEMS} limit={5} />
      <DownloadCTA />
    </>
  );
}
