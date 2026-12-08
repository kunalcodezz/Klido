export type BillingCycle = 'monthly' | 'yearly';

export type PricingPlanId =
  | 'meta-ads'
  | 'growth-bundle'
  | 'social-media-marketing'
  | 'influencer-marketing'
  | 'business-operations';

export interface PricingPlan {
  id: PricingPlanId;
  name: string;
  subtitle: string;
  description: string;
  /**
   * EDITABLE PRICING CONFIGURATION
   * Update monthlyPrice and yearlyMonthlyPrice below to adjust retainer rates.
   * Yearly rates reflect a 20% annual commitment savings.
   */
  monthlyPrice: number | null;
  yearlyMonthlyPrice: number | null;
  customPriceLabel?: string;
  isRecommended?: boolean;
  badge?: string;
  ctaLabel: string;
  ctaIntent: 'enquiry' | 'consultation';
  primaryFeatures: string[];
  additionalHeading: string;
  additionalFeatures: string[];
  mappedDisciplines: string[];
}

export const YEARLY_DISCOUNT_PERCENT = 20;

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'meta-ads',
    name: 'Meta Ads',
    subtitle: 'Paid acquisition',
    description: 'Run, optimize, and scale paid campaigns on Meta.',
    monthlyPrice: 9999,
    yearlyMonthlyPrice: 7999,
    ctaLabel: 'Get Started',
    ctaIntent: 'enquiry',
    primaryFeatures: [
      'Campaign setup & management',
      'Creative testing (A/B)',
      'Audience targeting & refinement',
      'Budget optimization',
    ],
    additionalHeading: 'Reporting & support',
    additionalFeatures: [
      'Monthly performance report',
      'Email support',
    ],
    mappedDisciplines: ['Meta Ads'],
  },
  {
    id: 'growth-bundle',
    name: 'Growth Bundle',
    subtitle: 'Most Popular',
    description: 'All-in-one growth plan for maximum brand impact.',
    monthlyPrice: 28999,
    yearlyMonthlyPrice: 23199,
    isRecommended: true,
    badge: 'Most Popular',
    ctaLabel: 'Start Growth Bundle',
    ctaIntent: 'enquiry',
    primaryFeatures: [
      'Meta Ads management',
      'Social media strategy & content',
      'Influencer campaign execution',
      'Business operations support',
    ],
    additionalHeading: 'Analytics & priority care',
    additionalFeatures: [
      'Reels & premium creative designs',
      'Campaign optimization',
      'Unified performance analytics',
      'Priority support',
    ],
    mappedDisciplines: [
      'Meta Ads',
      'Social Media',
      'Influencer Marketing',
      'Business Operations',
    ],
  },
  {
    id: 'social-media-marketing',
    name: 'Social Media Marketing',
    subtitle: 'Brand & content',
    description: 'Build a strong, active, and memorable brand presence.',
    monthlyPrice: 6999,
    yearlyMonthlyPrice: 5599,
    ctaLabel: 'Get Started',
    ctaIntent: 'enquiry',
    primaryFeatures: [
      'Content strategy & calendar',
      'Post & reel creative direction',
      'Multi-platform management',
      'Community engagement',
    ],
    additionalHeading: 'Reporting & support',
    additionalFeatures: [
      'Monthly growth report',
      'Email support',
    ],
    mappedDisciplines: ['Social Media'],
  },
  {
    id: 'influencer-marketing',
    name: 'Influencer Marketing',
    subtitle: 'Creator partnerships',
    description: 'Collaborate with the right creators for real reach.',
    monthlyPrice: 6999,
    yearlyMonthlyPrice: 5599,
    ctaLabel: 'Get Started',
    ctaIntent: 'enquiry',
    primaryFeatures: [
      'Creator research & shortlisting',
      'Outreach & collaboration',
      'Campaign execution',
      'Content review & approval',
    ],
    additionalHeading: 'Reporting & support',
    additionalFeatures: [
      'Performance & ROI report',
      'Email support',
    ],
    mappedDisciplines: ['Influencer Marketing'],
  },
  {
    id: 'business-operations',
    name: 'Business Operations',
    subtitle: 'Systems & workflows',
    description: 'Streamline, manage, and scale your business workflows.',
    monthlyPrice: 6999,
    yearlyMonthlyPrice: 5599,
    ctaLabel: 'Request Consultation',
    ctaIntent: 'consultation',
    primaryFeatures: [
      'Process setup & optimization',
      'Operations & workflow management',
      'Tool & automation setup',
      'Team & task coordination',
    ],
    additionalHeading: 'Reporting & support',
    additionalFeatures: [
      'Performance & efficiency report',
      'Priority communication',
    ],
    mappedDisciplines: ['Business Operations'],
  },
];
