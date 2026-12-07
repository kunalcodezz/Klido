import { ArrowUpRight } from 'lucide-react';
import { KLIDO_SERVICES } from '../data/servicesData';
import { ServiceCarousel } from './ui/animated-service-card';

export function ServicesCarouselSection() {
  return (
    <div className="border-b border-[#E5E9F2] bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Editorial Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-[#123FFF] uppercase">
              <span
                className="inline-block h-[3px] w-6 rounded-full bg-[#C2F81A]"
                aria-hidden="true"
              />
              <span>WHAT WE DO</span>
            </div>

            <h2 className="font-display mt-3 text-balance text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-[#0D1126] sm:text-4xl lg:text-[2.75rem]">
              Everything Your Business Needs to Grow.
            </h2>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A5268]">
              From acquiring customers to automating operations, we build the systems,
              strategies, and digital experiences that move your business forward.
            </p>
          </div>

          <div className="shrink-0">
            <a
              href="#contact"
              className="group inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#CFD6E6] bg-white px-5 py-2.5 text-sm font-semibold text-[#0D1126] transition-colors duration-150 hover:border-[#0D1126] hover:bg-[#F7F9FE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123FFF]"
            >
              <span>Discuss a Custom Scope</span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Animated 8-Service Carousel */}
        <ServiceCarousel services={KLIDO_SERVICES} className="mt-10 sm:mt-12" />

        {/* Growth Ecosystem Footer Line */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E9F2] pt-6 text-xs text-[#6B7388] sm:text-sm">
          <p className="font-medium text-[#0D1126]">
            Marketing · Technology · Operations · Automation
          </p>
          <p>Drag or use arrows to explore all 8 core capabilities</p>
        </div>
      </div>
    </div>
  );
}
