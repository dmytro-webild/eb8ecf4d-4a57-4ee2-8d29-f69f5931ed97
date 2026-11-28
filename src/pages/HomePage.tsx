import HeroSection from "@/components/sections/roofing/HeroSection";
import ServicesSection from "@/components/sections/roofing/ServicesSection";
import WhyChooseUsSection from "@/components/sections/roofing/WhyChooseUsSection";
import HowItWorksSection from "@/components/sections/roofing/HowItWorksSection";
import ServiceAreaSection from "@/components/sections/roofing/ServiceAreaSection";
import TestimonialsSection from "@/components/sections/roofing/TestimonialsSection";
import FaqSection from "@/components/sections/roofing/FaqSection";
import ContactSection from "@/components/sections/roofing/ContactSection";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroSection" data-section="hero">
        <HeroSection />
      </div>

      <div id="services" data-webild-section="ServicesSection" data-section="services">
        <ServicesSection />
      </div>

      <div id="why-us" data-webild-section="WhyChooseUsSection" data-section="why-us">
        <WhyChooseUsSection />
      </div>

      <div id="how-it-works" data-webild-section="HowItWorksSection" data-section="how-it-works">
        <HowItWorksSection />
      </div>

      <div id="service-area" data-webild-section="ServiceAreaSection" data-section="service-area">
        <ServiceAreaSection />
      </div>

      <div id="testimonials" data-webild-section="TestimonialsSection" data-section="testimonials">
        <TestimonialsSection />
      </div>

      <div id="faq" data-webild-section="FaqSection" data-section="faq">
        <FaqSection />
      </div>

      <div id="contact" data-webild-section="ContactSection" data-section="contact">
        <ContactSection />
      </div>
    </>
  );
}
