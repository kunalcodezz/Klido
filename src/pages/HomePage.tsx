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
        {/* Working Methodology & 90-Day Rhythm */}
        <div className="border-t border-[#E5E9F2] bg-[#F7F9FE] py-14 sm:py-18 lg:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-sm font-medium text-[#4A5268]">
                <span
                  className="inline-block h-[3px] w-5 rounded-full bg-[#C2F81A]"
                  aria-hidden="true"
                />
                <span>Operating Approach</span>
              </div>
              <h2 className="font-display mt-3 text-balance text-3xl font-bold tracking-tight text-[#0D1126] sm:text-4xl lg:text-5xl">
                Clear sequences, verifiable tracking, and zero black-box management.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A5268] sm:text-lg">
                Good marketing operations feel calm and predictable. Here is how Klido
                onboards accounts, inspects diagnostic hygiene, and collaborates week to week.
              </p>
            </div>
          </div>
        </div>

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
