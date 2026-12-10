import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { HeroSection } from '../components/HeroSection';
import { BrandsSection } from '../components/BrandsSection';
import { ServicesCarouselSection } from '../components/ServicesCarouselSection';
import { PricingSection } from '../components/PricingSection';
import { HowWeWorkSection } from '../components/HowWeWorkSection';
import { ContactSection } from '../components/ContactSection';
import { FAQSection } from '../components/FAQSection';
import type { SelectedPlanState } from '../components/ProjectBriefSection';

export function HomePage() {
  const location = useLocation();
  const routeSelectedPlan =
    (location.state as { selectedPlan?: SelectedPlanState } | null)
      ?.selectedPlan ?? null;
  const [selectedPlan, setSelectedPlan] = useState<SelectedPlanState | null>(
    routeSelectedPlan,
  );

  useEffect(() => {
    if (routeSelectedPlan) {
      setSelectedPlan(routeSelectedPlan);
    }
  }, [routeSelectedPlan]);

  const handlePlanSelect = (plan: SelectedPlanState) => {
    setSelectedPlan(plan);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div>
      {/* ========================================================================= */}
      {/* SECTION 1: HOME (#home)                                                  */}
      {/* ========================================================================= */}
      <HeroSection />

      {/* Selected Client Brands Showcase (also anchored for #about nav link) */}
      <div id="about" className="scroll-mt-24">
        <BrandsSection />
      </div>

      {/* ========================================================================= */}
      {/* SECTION 2: SERVICES (#services)                                          */}
      {/* ========================================================================= */}
      <section id="services" className="scroll-mt-24">
        {/* Animated 8-Service Carousel ("Everything Your Business Needs to Grow.") */}
        <ServicesCarouselSection />

        {/* Pricing & Packages */}
        <PricingSection onSelectPlan={handlePlanSelect} />
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3: APPROACH (#approach)                                          */}
      {/* ========================================================================= */}
      <section id="approach" className="scroll-mt-24">
        {/* How We Work Process Timeline */}
        <HowWeWorkSection />
      </section>

      {/* ========================================================================= */}
      {/* SECTION 4: CONTACT (#contact) & FAQ                                      */}
      {/* ========================================================================= */}
      <section id="contact" className="scroll-mt-24">
        {/* Contact Form with Interactive Globe & EmailJS Automation */}
        <ContactSection id="contact-form" selectedPlan={selectedPlan} />
      </section>

      {/* Frequently Asked Questions */}
      <FAQSection />
    </div>
  );
}
