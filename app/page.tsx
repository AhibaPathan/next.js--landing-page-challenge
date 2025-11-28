"use client";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import ProductHighlights from "@/components/ProductHighlights";
import PricingSection from "@/components/PricingSection";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";




export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <FeaturesSection />
      <ProductHighlights />
      <PricingSection />
      <ContactCTA />
      <Footer />
    </main>
  );
}
