import { Check } from 'lucide-react';
import { StackingCards, StackingCardItem } from './ui/stacking-cards';
import { MethodIllustration } from './MethodIllustrations';

interface WorkflowStage {
  number: '01' | '02' | '03' | '04';
  label: string;
  title: string;
  description: string;
  deliverables: string[];
}

const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    number: '01',
    label: 'STRATEGY',
    title: 'Discover & Strategize',
    description:
      'Every successful campaign starts with understanding your business. We dive deep into your goals, audience and competitors to build a strategy that actually makes sense.',
    deliverables: [
      'Goals & audience workshop',
      'Competitor & market review',
      'Positioning & campaign roadmap',
    ],
  },
  {
    number: '02',
    label: 'BUILD',
    title: 'Create & Build',
    description:
      'Great strategy deserves great execution. We design the creatives, build the funnels and set up the automations, so everything is on brand, tested and ready to launch.',
    deliverables: [
      'Ad creatives & landing pages',
      'Funnels & workflow automation',
      'Tracking & QA before launch',
    ],
  },
  {
    number: '03',
    label: 'LAUNCH',
    title: 'Launch & Execute',
    description:
      'Time to go live. We launch your campaigns across the right channels, manage budgets day to day and keep every moving part running smoothly, with clear updates along the way.',
    deliverables: [
      'Multi-channel campaign launch',
      'Budget & bid management',
      'Regular progress updates',
    ],
  },
  {
    number: '04',
    label: 'ANALYZE',
    title: 'Analyze & Optimize',
    description:
      'Once campaigns are live, the real work begins. We track what matters, find what is working and what is not, and keep refining so every rupee works harder.',
    deliverables: [
      'Performance tracking & dashboards',
      'A/B testing & refinements',
      'Clear, insight-led reporting',
    ],
  },
];

export function HowWeWorkSection() {
  const totalCards = WORKFLOW_STAGES.length;

  return (
    <section
      id="how-we-work"
      className="relative scroll-mt-20 border-b border-[#E5E9F2] bg-[#F5F8FF] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Section Introduction */}
        <div className="max-w-3xl pb-10 sm:pb-14 lg:pb-16">
          <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-[#123FFF] uppercase">
            <span
              className="inline-block h-[3px] w-6 rounded-full bg-[#C2F81A]"
              aria-hidden="true"
            />
            <span>THE KLIDO METHOD</span>
          </div>

          <h2 className="font-display mt-4 text-balance text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#0D1126] sm:text-5xl lg:text-[3.5rem]">
            Great work isn&apos;t accidental. It&apos;s a process.
          </h2>
        </div>

        {/* Stacking Cards Track */}
        <StackingCards
          totalCards={totalCards}
          scaleMultiplier={0.035}
          className="flex flex-col gap-[20vh] pb-6 sm:gap-[24vh] lg:gap-[28vh] lg:pb-10"
        >
          {WORKFLOW_STAGES.map((stage, index) => (
            <StackingCardItem
              key={stage.number}
              index={index}
              topOffsetBasePx={84}
              topOffsetStepPx={12}
            >
              <article className="overflow-hidden rounded-[26px] border border-[#EAEEF8] bg-white shadow-[0_24px_64px_-22px_rgba(18,63,255,0.11),0_8px_24px_-12px_rgba(13,17,38,0.06)] sm:rounded-[30px]">
                <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
                  {/* Left Side: Badge, Title, Description & 3 Deliverables */}
                  <div className="lg:col-span-6">
                    <div className="flex items-center gap-3">
                      <span className="font-display inline-flex h-7 min-w-[36px] items-center justify-center rounded-lg bg-[#1641FF] px-2.5 text-xs font-bold tracking-wide text-white tabular-nums">
                        {stage.number}
                      </span>
                      <span className="font-display text-xs font-semibold tracking-[0.14em] text-[#46526A] uppercase">
                        {stage.label}
                      </span>
                      <span
                        className="inline-block h-[2.5px] w-5 rounded-full bg-[#B4F000]"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="font-display mt-5 text-balance text-2xl font-bold leading-[1.12] tracking-[-0.025em] text-[#0D1126] sm:text-3xl lg:text-[2.25rem]">
                      {stage.title}
                    </h3>

                    <p className="mt-4 max-w-[445px] text-sm leading-[1.68] text-[#4A5368] sm:text-[15px]">
                      {stage.description}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {stage.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 text-sm font-medium text-[#0D1126]"
                        >
                          <span
                            className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EEF3FF] text-[#1641FF]"
                            aria-hidden="true"
                          >
                            <Check className="h-3 w-3" strokeWidth={2.75} />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right Side: Custom Vector Illustration */}
                  <div className="lg:col-span-6">
                    <MethodIllustration stage={stage.number} />
                  </div>
                </div>
              </article>
            </StackingCardItem>
          ))}
        </StackingCards>
      </div>
    </section>
  );
}
