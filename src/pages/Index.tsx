import { useState, useCallback } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProductShowcase from "@/components/ProductShowcase";
import ProductGrid3D from "@/components/ProductGrid3D";
import Ring3DCarousel from "@/components/Ring3DCarousel";
import TechnologySection from "@/components/TechnologySection";
import UseCasesSection from "@/components/UseCasesSection";
import AboutSection from "@/components/AboutSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import WelcomeAnimation from "@/components/WelcomeAnimation";

const Index = () => {
  const [showContent, setShowContent] = useState(false);

  const handleAnimationComplete = useCallback(() => {
    setShowContent(true);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {!showContent && <WelcomeAnimation onComplete={handleAnimationComplete} />}
      {showContent && (
        <>
          <Navbar />
          <HeroSection />
          <ProductShowcase />
          <ProductGrid3D />
          <Ring3DCarousel />
          <TechnologySection />
          <UseCasesSection />
          <AboutSection />
          <TestimonialsSection />
          <CTASection />
          <ContactSection />
          <Footer />
        </>
      )}
    </div>
  );
};

export default Index;
