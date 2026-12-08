import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { NumberFlowGroup } from '@number-flow/react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Headphones,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { cn } from '../../lib/utils';
import {
  PRICING_PLANS,
  YEARLY_DISCOUNT_PERCENT,
  type BillingCycle,
  type PricingPlan,
} from '../../data/pricing-plans';
import { PricingCard, formatInr } from './pricing-card';
import type { SelectedPlanState } from '../ProjectBriefSection';

export interface PricingSectionProps {
  onSelectPlan?: (plan: SelectedPlanState) => void;
  className?: string;
}

const ENGAGEMENT_STANDARDS = [
  {
    icon: Zap,
    title: 'Client-owned ad accounts',
    detail: 'Direct billing with zero hidden media markups',
  },
  {
    icon: Calendar,
    title: 'Flexible retainers',
    detail: 'Adjust or scale scopes cleanly with 30-day notice',
  },
  {
    icon: Headphones,
    title: 'Senior execution team',
    detail: 'Direct communication with the strategists doing the work',
  },
  {
    icon: ShieldCheck,
    title: 'Tailored scopes',
    detail: 'Deliverables calibrated to your channels and goals',
  },
];

function getCardsPerView() {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 768) return 2;
  return 1;
}

export function PricingSection({ onSelectPlan, className }: PricingSectionProps) {
  const [billing, setBilling] = useState<BillingCycle>('monthly');
  const [cardsPerView, setCardsPerView] = useState<number>(getCardsPerView);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startScrollLeft: number;
    moved: boolean;
  }>({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const prefersReducedMotion = useReducedMotion();
  const navigate = useNavigate();

  const maxIndex = Math.max(0, PRICING_PLANS.length - cardsPerView);
  const snapCount = maxIndex + 1;

  const getCardStep = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el || el.children.length < 2) return 0;
    const first = el.children[0] as HTMLElement;
    const second = el.children[1] as HTMLElement;
    return second.offsetLeft - first.offsetLeft;
  }, []);

  const syncScrollState = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const perView = getCardsPerView();
    const localMaxIndex = Math.max(0, PRICING_PLANS.length - perView);
    const step = getCardStep();
    const maxScrollLeft = Math.max(0, el.scrollWidth - el.clientWidth);

    let nextIndex = 0;
    if (step > 0) {
      if (el.scrollLeft >= maxScrollLeft - 4 && maxScrollLeft > 0) {
        nextIndex = localMaxIndex;
      } else {
        nextIndex = Math.min(
          localMaxIndex,
          Math.max(0, Math.round(el.scrollLeft / step)),
        );
      }
    }

    setActiveIndex(nextIndex);
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(el.scrollLeft < maxScrollLeft - 4);
  }, [getCardStep]);

  useEffect(() => {
    const handleResize = () => {
      const nextPerView = getCardsPerView();
      setCardsPerView(nextPerView);
      requestAnimationFrame(syncScrollState);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [syncScrollState]);

  const scrollByCards = useCallback(
    (delta: number) => {
      const el = scrollContainerRef.current;
      if (!el) return;
      const step = getCardStep();
      if (step <= 0) return;
      el.scrollBy({
        left: delta * step,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    },
    [getCardStep, prefersReducedMotion],
  );

  const scrollToGroup = useCallback(
    (index: number) => {
      const el = scrollContainerRef.current;
      if (!el || el.children.length === 0) return;
      const clampedIndex = Math.min(maxIndex, Math.max(0, index));
      const first = el.children[0] as HTMLElement;
      const target = el.children[clampedIndex] as HTMLElement | undefined;
      if (!target) return;
      const targetOffset = target.offsetLeft - first.offsetLeft;
      el.scrollBy({
        left: targetOffset - el.scrollLeft,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    },
    [maxIndex, prefersReducedMotion],
  );

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, a, input, select, textarea')) {
      return;
    }
    const el = scrollContainerRef.current;
    if (!el) return;
    dragStateRef.current = {
      active: true,
      startX: e.pageX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active) return;
    const el = scrollContainerRef.current;
    if (!el) return;
    const deltaX = e.pageX - drag.startX;
    if (Math.abs(deltaX) > 4) {
      drag.moved = true;
    }
    el.scrollLeft = drag.startScrollLeft - deltaX;
  };

  const stopDragging = () => {
    if (!dragStateRef.current.active) return;
    const wasMoved = dragStateRef.current.moved;
    dragStateRef.current.active = false;
    setIsDragging(false);

    const el = scrollContainerRef.current;
    if (wasMoved && el && el.children.length > 0) {
      const step = getCardStep();
      if (step > 0) {
        const nearestIndex = Math.min(
          maxIndex,
          Math.max(0, Math.round(el.scrollLeft / step)),
        );
        const first = el.children[0] as HTMLElement;
        const target = el.children[nearestIndex] as HTMLElement | undefined;
        if (target) {
          const targetOffset = target.offsetLeft - first.offsetLeft;
          el.scrollBy({
            left: targetOffset - el.scrollLeft,
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
          });
        }
      }
      window.setTimeout(() => {
        dragStateRef.current.moved = false;
      }, 60);
    }

    requestAnimationFrame(syncScrollState);
  };

  const handleChoosePlan = (plan: PricingPlan) => {
    if (dragStateRef.current.moved) {
      dragStateRef.current.moved = false;
      return;
    }

    const isCustom =
      plan.monthlyPrice === null || plan.yearlyMonthlyPrice === null;
    const activeRate = isCustom
      ? null
      : billing === 'yearly'
        ? plan.yearlyMonthlyPrice
        : plan.monthlyPrice;

    const billingNote =
      isCustom || activeRate === null
        ? billing === 'yearly'
          ? 'Custom Pricing (Annual Partnership)'
          : 'Custom Pricing'
        : billing === 'yearly'
          ? `Yearly billing (${formatInr(activeRate)}/month, Save ${YEARLY_DISCOUNT_PERCENT}%)`
          : `Monthly billing (${formatInr(activeRate)}/month)`;

    const allFeatures = [...plan.primaryFeatures, ...plan.additionalFeatures];

    const payload: SelectedPlanState = {
      name: plan.name,
      price:
        plan.ctaIntent === 'consultation' && !isCustom
          ? `Custom Consultation · ${billingNote}`
          : billingNote,
      features: allFeatures,
      disciplines: plan.mappedDisciplines,
    };

    if (onSelectPlan) {
      onSelectPlan(payload);
      return;
    }

    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    navigate('/#contact', {
      state: {
        selectedPlan: payload,
      },
    });
  };

  return (
    <section
      id="pricing"
      className={cn(
        'relative scroll-mt-20 border-t border-[#E5E9F2] bg-[#F8F9FC] py-16 sm:py-20 lg:py-24',
        className,
      )}
    >
      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-[#123FFF] uppercase">
            <span
              className="inline-block h-[3px] w-6 rounded-full bg-[#C2F81A]"
              aria-hidden="true"
            />
            <span>OUR PRICING</span>
          </div>

          <h2 className="font-display mt-3 text-balance text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-[#0D1126] sm:text-4xl lg:text-[2.75rem]">
            The right strategy.{' '}
            <span className="relative inline-block text-[#123FFF]">
              <span>The right investment.</span>
              <svg
                className="pointer-events-none absolute -bottom-2 left-0 w-full"
                viewBox="0 0 280 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 8.5C82 3.5 190 2.5 278 6.5"
                  stroke="#C2F81A"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p className="mt-5 text-base leading-relaxed text-[#4A5268]">
            Structured retainer models for creative execution, social growth, and
            performance acquisition—designed to scale calmly as your brand matures.
          </p>

          {/* Monthly / Yearly Animated Billing Toggle */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3">
            <div
              role="group"
              aria-label="Billing frequency"
              className="inline-flex items-center rounded-xl border border-[#E5E9F2] bg-white p-1 shadow-[0_8px_24px_-12px_rgba(13,17,38,0.1)]"
            >
              <button
                type="button"
                aria-pressed={billing === 'monthly'}
                onClick={() => setBilling('monthly')}
                className={cn(
                  'relative z-10 inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-lg px-5 py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123FFF]',
                  billing === 'monthly'
                    ? 'text-white'
                    : 'text-[#4A5268] hover:text-[#0D1126]',
                )}
              >
                {billing === 'monthly' ? (
                  <motion.span
                    layoutId={
                      prefersReducedMotion ? undefined : 'klido-billing-indicator'
                    }
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-lg bg-[#0D1126]"
                  />
                ) : null}
                <span>Monthly</span>
              </button>

              <button
                type="button"
                aria-pressed={billing === 'yearly'}
                onClick={() => setBilling('yearly')}
                className={cn(
                  'relative z-10 inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg px-5 py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123FFF]',
                  billing === 'yearly'
                    ? 'text-white'
                    : 'text-[#4A5268] hover:text-[#0D1126]',
                )}
              >
                {billing === 'yearly' ? (
                  <motion.span
                    layoutId={
                      prefersReducedMotion ? undefined : 'klido-billing-indicator'
                    }
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-lg bg-[#0D1126]"
                  />
                ) : null}
                <span>Yearly</span>
                <span
                  className={cn(
                    'rounded-md px-2 py-0.5 text-[11px] font-bold tracking-tight transition-colors duration-150',
                    billing === 'yearly'
                      ? 'bg-[#C2F81A] text-[#0D1126]'
                      : 'bg-[#EEF2FF] text-[#123FFF]',
                  )}
                >
                  Save {YEARLY_DISCOUNT_PERCENT}%
                </span>
              </button>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Horizontal Scroll-Snap Pricing Carousel (Strictly 3 cards desktop / 2 tablet / 1 mobile) */}
      <NumberFlowGroup>
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Klido pricing plans"
          className="mx-auto mt-10 max-w-[1264px]"
          onKeyDown={(e) => {
            const target = e.target as HTMLElement;
            if (target.closest('input, textarea, select')) return;
            if (e.key === 'ArrowLeft') {
              e.preventDefault();
              if (canScrollPrev) scrollByCards(-1);
            } else if (e.key === 'ArrowRight') {
              e.preventDefault();
              if (canScrollNext) scrollByCards(1);
            }
          }}
        >
          {/* Carousel Viewport + Outer Left/Right Circular Arrows */}
          <div className="relative px-14 sm:px-16">
            <button
              type="button"
              onClick={() => scrollByCards(-1)}
              disabled={!canScrollPrev}
              aria-label="Previous pricing plans"
              className="absolute top-1/2 left-1 z-20 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5E9F2] bg-white text-[#0D1126] shadow-[0_10px_28px_-6px_rgba(13,17,38,0.14)] transition-all duration-150 hover:scale-105 hover:border-[#CFD6E6] hover:bg-[#F7F9FE] hover:shadow-[0_14px_34px_-6px_rgba(13,17,38,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123FFF] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:scale-100 disabled:hover:border-[#E5E9F2] disabled:hover:bg-white sm:left-1.5"
            >
              <ArrowLeft className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            </button>

            <div
              ref={scrollContainerRef}
              onScroll={syncScrollState}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={stopDragging}
              onMouseLeave={stopDragging}
              tabIndex={0}
              aria-label="Scrollable pricing plans"
              className={cn(
                'scrollbar-none flex items-stretch gap-6 overflow-x-auto py-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123FFF] lg:gap-7',
                isDragging
                  ? 'cursor-grabbing select-none'
                  : 'cursor-grab snap-x snap-mandatory scroll-smooth',
              )}
            >
              {PRICING_PLANS.map((plan, index) => (
                <div
                  key={plan.id}
                  className="min-w-0 shrink-0 snap-start flex-[0_0_100%] md:flex-[0_0_calc((100%-24px)/2)] lg:flex-[0_0_calc((100%-56px)/3)]"
                >
                  <PricingCard
                    plan={plan}
                    billing={billing}
                    index={index}
                    onSelect={handleChoosePlan}
                  />
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollByCards(1)}
              disabled={!canScrollNext}
              aria-label="Next pricing plans"
              className="absolute top-1/2 right-1 z-20 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5E9F2] bg-white text-[#0D1126] shadow-[0_10px_28px_-6px_rgba(13,17,38,0.14)] transition-all duration-150 hover:scale-105 hover:border-[#CFD6E6] hover:bg-[#F7F9FE] hover:shadow-[0_14px_34px_-6px_rgba(13,17,38,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123FFF] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:scale-100 disabled:hover:border-[#E5E9F2] disabled:hover:bg-white sm:right-1.5"
            >
              <ArrowRight className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          {/* Subtle Centered Pagination Dots */}
          <div className="mt-2 flex items-center justify-center">
            <div
              className="flex items-center gap-1.5"
              role="tablist"
              aria-label="Pricing plan groups"
            >
              {Array.from({ length: snapCount }).map((_, idx) => {
                const active = idx === activeIndex;
                const groupEnd = Math.min(
                  PRICING_PLANS.length,
                  idx + cardsPerView,
                );
                return (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={
                      cardsPerView === 1
                        ? `Show ${PRICING_PLANS[idx].name} plan`
                        : `Show plans ${idx + 1} to ${groupEnd}`
                    }
                    onClick={() => scrollToGroup(idx)}
                    className="flex min-h-[44px] items-center justify-center px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123FFF]"
                  >
                    <span
                      className={cn(
                        'block h-1.5 rounded-full transition-all duration-200',
                        active
                          ? 'w-8 bg-[#123FFF]'
                          : 'w-2.5 bg-[#CFD6E6] hover:bg-[#99A4BF]',
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </NumberFlowGroup>

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Editorial Scope Note */}
        <p className="mt-4 text-center text-xs leading-relaxed text-[#6B7388]">
          Indicative retainer guide — final scope, channel mix, and creative
          cadence are calibrated to your brand during discovery. Ad spend is
          billed directly by platforms.
        </p>

        {/* Bottom 4-Column Engagement Standards */}
        <div className="mt-10 grid gap-6 border-t border-[#E5E9F2] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {ENGAGEMENT_STANDARDS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#123FFF]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-[#0D1126]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#4A5268]">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
