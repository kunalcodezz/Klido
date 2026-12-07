import { ArrowDown } from 'lucide-react';
import { StackingCards, StackingCardItem } from './ui/stacking-cards';
import discoverImg from '../assets/images/process_discover_strategize_1796667913024.jpg';
import createImg from '../assets/images/process_create_build_1796667912121.jpg';
import launchImg from '../assets/images/process_launch_execute_1796667913060.jpg';
import analyzeImg from '../assets/images/process_analyze_optimize_1796667912245.jpg';
import scaleImg from '../assets/images/process_scale_grow_1796667913248.jpg';

interface WorkflowStage {
  number: string;
  label: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  surfaceClass: string;
}

const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    number: '01',
    label: 'STRATEGY',
    title: 'Discover & Strategize',
    description:
      'Every successful campaign starts with understanding your business. We dive deep into your goals, audience, competitors and market positioning to build a strategy that actually makes sense.',
    image: discoverImg,
    imageAlt:
      'Creative strategy workspace with printed research documents, brand moodboards, and campaign planning notes',
    surfaceClass: 'bg-white',
  },
  {
    number: '02',
    label: 'CREATIVE',
    title: 'Create & Build',
    description:
      "From compelling creatives to high-converting websites, we turn strategic ideas into experiences that capture attention and communicate your brand's value.",
    image: createImg,
    imageAlt:
      'Creative production studio desk displaying website interface layouts and typography grids',
    surfaceClass: 'bg-[#F8FAFE]',
  },
  {
    number: '03',
    label: 'EXECUTION',
    title: 'Launch & Execute',
    description:
      'We bring everything to life. From targeted advertising campaigns to influencer collaborations, we launch your brand with precision and purpose.',
    image: launchImg,
    imageAlt:
      'Digital advertising campaign screens, social media content plans, and campaign launch setup',
    surfaceClass: 'bg-white',
  },
  {
    number: '04',
    label: 'PERFORMANCE',
    title: 'Analyze & Optimize',
    description:
      "We don't believe in guesswork. We track performance, study audience behavior and continuously optimize campaigns to improve conversions and maximize results.",
    image: analyzeImg,
    imageAlt:
      'Marketing analytics and campaign performance metrics displayed on a modern laptop screen',
    surfaceClass: 'bg-[#F8FAFE]',
  },
  {
    number: '05',
    label: 'GROWTH',
    title: 'Scale & Grow',
    description:
      'Once we discover what works, we scale it. We focus on sustainable growth, stronger brand positioning and long-term business results.',
    image: scaleImg,
    imageAlt:
      'Sunlit agency collaboration workspace showcasing growing brand campaign prints and expansion plans',
    surfaceClass: 'bg-white',
  },
];

export function HowWeWorkSection() {
  const totalCards = WORKFLOW_STAGES.length;

  return (
    <section
      id="how-we-work"
      className="relative scroll-mt-20 border-b border-[#E5E9F2] bg-white py-16 sm:py-20 lg:py-24"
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

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4A5268] sm:text-lg">
            From the first conversation to measurable growth, every step is designed to
            move your business forward.
          </p>

          {/* Subtle Scroll Indicator */}
          <div className="mt-7 inline-flex items-center gap-2.5 text-xs font-medium tracking-wide text-[#6B7388]">
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E5E9F2] bg-[#F7F9FE] text-[#123FFF]">
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
            </span>
            <span>Scroll to explore the 5 stages</span>
          </div>
        </div>

        {/* Stacking Cards Track */}
        <StackingCards
          totalCards={totalCards}
          scaleMultiplier={0.035}
          className="flex flex-col gap-[22vh] pb-6 sm:gap-[26vh] lg:gap-[30vh] lg:pb-10"
        >
          {WORKFLOW_STAGES.map((stage, index) => {
            const progressPercent = ((index + 1) / totalCards) * 100;

            return (
              <StackingCardItem
                key={stage.number}
                index={index}
                topOffsetBasePx={84}
                topOffsetStepPx={12}
              >
                <article
                  className={`overflow-hidden rounded-[24px] border border-[#E5E9F2] shadow-[0_24px_64px_-22px_rgba(13,17,38,0.14)] sm:rounded-[28px] ${stage.surfaceClass}`}
                >
                  <div className="grid gap-6 p-6 sm:gap-8 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-12">
                    {/* Left Side: Step Number, Label, Title, Description */}
                    <div className="flex flex-col justify-between lg:col-span-6">
                      <div>
                        <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.12em]">
                          <span className="font-mono-tabular text-sm font-bold text-[#123FFF]">
                            {stage.number}
                          </span>
                          <span className="text-[#CFD6E6]" aria-hidden="true">
                            /
                          </span>
                          <span className="text-[#4A5268] uppercase">
                            {stage.label}
                          </span>
                        </div>

                        <h3 className="font-display mt-4 text-balance text-2xl font-bold leading-[1.12] tracking-[-0.025em] text-[#0D1126] sm:text-3xl lg:mt-5 lg:text-[2.5rem]">
                          {stage.title}
                        </h3>

                        <p className="mt-4 max-w-lg text-sm leading-[1.65] text-[#4A5268] sm:text-base lg:mt-5 lg:text-[17px]">
                          {stage.description}
                        </p>
                      </div>

                      {/* Clean Progress Footer */}
                      <div className="mt-6 border-t border-[#E5E9F2] pt-4 lg:mt-10 lg:pt-5">
                        <div className="flex items-center justify-between text-xs text-[#6B7388]">
                          <span className="font-mono-tabular font-medium text-[#0D1126]">
                            Step {stage.number} of 0{totalCards}
                          </span>
                          <span className="font-mono-tabular">
                            {Math.round(progressPercent)}%
                          </span>
                        </div>
                        <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#E5E9F2]">
                          <div
                            className="h-full rounded-full bg-[#123FFF] transition-all duration-300"
                            style={{ width: `${progressPercent}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Right Side: Large Editorial Visual */}
                    <div className="lg:col-span-6">
                      <div className="overflow-hidden rounded-2xl border border-[#E5E9F2] bg-[#F7F9FE]">
                        <img
                          src={stage.image}
                          alt={stage.imageAlt}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="aspect-[16/10] w-full object-cover sm:aspect-[4/3]"
                        />
                      </div>
                    </div>
                  </div>
                </article>
              </StackingCardItem>
            );
          })}
        </StackingCards>
      </div>
    </section>
  );
}
