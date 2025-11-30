import { FeaturesSection } from "@/components/FeatureSection";
import { Footer } from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import { PricingSection } from "@/components/pricing-section";
import { TestimonialsSection } from "@/components/Testimonial-section";

export default function Home() {
  return (
    <main>
      <HeroSection />
       <FeaturesSection />
      <TestimonialsSection />
      <PricingSection />
      <Footer />

    </main>
  );
}


