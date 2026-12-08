import { useRef } from 'react';
import NumberFlow from '@number-flow/react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Infinity as InfinityIcon,
  Layers,
  Settings,
  TrendingUp,
  Users,
} from 'lucide-react';
import { cn } from '../../lib/utils';
import type {
  BillingCycle,
  PricingPlan,
  PricingPlanId,
} from '../../data/pricing-plans';

export function formatInr(amount: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

function PlanMark({
  id,
  recommended,
}: {
  id: PricingPlanId;
  recommended?: boolean;
}) {
  const iconClass = recommended
    ? 'h-5 w-5 text-white'
    : 'h-5 w-5 text-[#123FFF]';

  switch (id) {
    case 'meta-ads':
      return <InfinityIcon className={iconClass} aria-hidden="true" />;
    case 'growth-bundle':
      return <TrendingUp className={iconClass} aria-hidden="true" />;
    case 'social-media-marketing':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'influencer-marketing':
      return <Users className={iconClass} aria-hidden="true" />;
    default:
      return <Settings className={iconClass} aria-hidden="true" />;
  }
}

export interface PricingCardProps {
  plan: PricingPlan;
  billing: BillingCycle;
  index: number;
  onSelect: (plan: PricingPlan) => void;
}

export function PricingCard({
  plan,
  billing,
  index,
  onSelect,
}: PricingCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.12 });
  const prefersReducedMotion = useReducedMotion();

  const isCustomPrice =
    plan.monthlyPrice === null || plan.yearlyMonthlyPrice === null;
  const activePrice = isCustomPrice
    ? null
    : billing === 'yearly'
      ? plan.yearlyMonthlyPrice
      : plan.monthlyPrice;
  const displayedPrice = isCustomPrice
    ? null
    : prefersReducedMotion || isInView
      ? activePrice
      : plan.monthlyPrice;

  const isRecommended = Boolean(plan.isRecommended);
  const isAccentSurface =
    plan.id === 'social-media-marketing' || plan.id === 'business-operations';

  const billingSummary = isCustomPrice
    ? billing === 'yearly'
      ? 'Annual partnership · Tailored scope'
      : 'Custom retainer · Tailored to your scope'
    : billing === 'yearly' && activePrice !== null
      ? `Billed annually (${formatInr(activePrice * 12)}/yr)`
      : 'Billed monthly · Pause or adjust with 30-day notice';

  return (
    <motion.article
      ref={cardRef}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.42,
        delay: prefersReducedMotion ? 0 : index < 3 ? index * 0.07 : 0.04,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      className={cn(
        'relative flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8 transition-shadow duration-200',
        isRecommended
          ? 'border-2 border-[#123FFF] bg-white shadow-[0_24px_60px_-22px_rgba(18,63,255,0.22)] hover:shadow-[0_28px_68px_-20px_rgba(18,63,255,0.28)]'
          : isAccentSurface
            ? 'border border-[#CFD6E6] bg-[#F7F9FE] shadow-[0_14px_38px_-20px_rgba(13,17,38,0.08)] hover:border-[#9FA8BE] hover:shadow-[0_20px_48px_-18px_rgba(13,17,38,0.12)]'
            : 'border border-[#E5E9F2] bg-white shadow-[0_14px_38px_-20px_rgba(13,17,38,0.07)] hover:border-[#CFD6E6] hover:shadow-[0_20px_48px_-18px_rgba(13,17,38,0.12)]',
      )}
    >
      <div>
        {/* Tier Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div
              className={cn(
                'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl',
                isRecommended
                  ? 'bg-[#123FFF] shadow-[0_10px_24px_-8px_rgba(18,63,255,0.5)]'
                  : 'border border-[#E5E9F2] bg-[#EEF2FF]',
              )}
            >
              <PlanMark id={plan.id} recommended={isRecommended} />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold leading-snug tracking-tight text-[#0D1126]">
                {plan.name}
              </h3>
              {plan.badge ? (
                <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#123FFF]">
                  <span
                    className="inline-block h-[3px] w-3.5 rounded-full bg-[#C2F81A]"
                    aria-hidden="true"
                  />
                  <span>{plan.badge}</span>
                </p>
              ) : (
                <p className="mt-0.5 text-xs font-medium text-[#6B7388]">
                  {plan.subtitle}
                </p>
              )}
            </div>
          </div>

          <span className="font-mono-tabular text-xs font-medium text-[#6B7388]">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        {/* Short Description */}
        <p className="mt-4 min-h-[2.75rem] text-sm leading-relaxed text-[#4A5268]">
          {plan.description}
        </p>

        {/* Price & Synchronized Billing Indicator */}
        <div className="mt-6 border-y border-[#E5E9F2] py-6">
          {isCustomPrice ? (
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="font-display text-2xl font-bold tracking-tight text-[#0D1126] sm:text-[1.875rem] sm:leading-[2.25rem]">
                {plan.customPriceLabel ?? 'Custom Pricing'}
              </span>
            </div>
          ) : (
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="font-display font-mono-tabular text-3xl font-bold tracking-tight text-[#0D1126] sm:text-4xl">
                <NumberFlow
                  value={displayedPrice ?? 0}
                  locales="en-IN"
                  format={{
                    style: 'currency',
                    currency: 'INR',
                    maximumFractionDigits: 0,
                  }}
                />
              </span>
              <span className="text-sm font-medium text-[#4A5268]">/month</span>

              {billing === 'yearly' && plan.monthlyPrice !== null ? (
                <span className="font-mono-tabular ml-auto text-xs text-[#6B7388] line-through decoration-[#6B7388]/60">
                  {formatInr(plan.monthlyPrice)}
                </span>
              ) : null}
            </div>
          )}

          <p className="mt-2 text-xs font-medium text-[#6B7388]">
            {billingSummary}
          </p>
        </div>

        {/* Primary Features */}
        <div className="mt-6">
          <p className="text-xs font-semibold tracking-wide text-[#0D1126]">
            Core scope
          </p>
          <ul className="mt-3.5 space-y-3 text-sm text-[#0D1126]">
            {plan.primaryFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5">
                <Check
                  className={cn(
                    'mt-0.5 h-4 w-4 shrink-0',
                    isRecommended ? 'text-[#123FFF]' : 'text-[#4A5268]',
                  )}
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
                <span className="leading-snug">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Hairline Divider Between Primary Features & Additional Inclusions */}
        <div className="my-6 border-t border-[#E5E9F2]" />

        {/* Additional Inclusions */}
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#4A5268]">
            {plan.additionalHeading}
          </p>
          <ul className="mt-3.5 space-y-3 text-sm text-[#4A5268]">
            {plan.additionalFeatures.map((inclusion) => (
              <li key={inclusion} className="flex items-start gap-2.5">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#123FFF]"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
                <span className="leading-snug">{inclusion}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Action Button */}
      <button
        type="button"
        onClick={() => onSelect(plan)}
        className={cn(
          'group mt-8 inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg px-5 py-3 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123FFF]',
          isRecommended
            ? 'bg-[#123FFF] text-white shadow-[0_14px_30px_-12px_rgba(18,63,255,0.55)] hover:bg-[#0D31CC]'
            : isAccentSurface
              ? 'bg-[#0D1126] text-white hover:bg-[#1A2142]'
              : 'border border-[#CFD6E6] bg-white text-[#0D1126] hover:border-[#0D1126] hover:bg-[#F7F9FE]',
        )}
      >
        <span>{plan.ctaLabel}</span>
        <ArrowUpRight
          className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </button>
    </motion.article>
  );
}
