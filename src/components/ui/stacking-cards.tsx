import {
  createContext,
  useContext,
  useRef,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
  type UseScrollOptions,
} from 'motion/react';
import { cn } from '../../lib/utils';

interface StackingCardsContextValue {
  progress: MotionValue<number>;
  totalCards: number;
  scaleMultiplier: number;
}

const StackingCardsContext = createContext<StackingCardsContextValue | null>(null);

export function useStackingCards() {
  const context = useContext(StackingCardsContext);
  if (!context) {
    throw new Error('StackingCardItem must be used within a StackingCards component.');
  }
  return context;
}

export interface StackingCardsProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  totalCards: number;
  scaleMultiplier?: number;
  scrollOptions?: Omit<UseScrollOptions, 'target'>;
}

export function StackingCards({
  children,
  totalCards,
  scaleMultiplier = 0.035,
  scrollOptions,
  className,
  ...props
}: StackingCardsProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: scrollOptions?.offset ?? ['start start', 'end end'],
    ...scrollOptions,
  });

  return (
    <StackingCardsContext.Provider
      value={{
        progress: scrollYProgress,
        totalCards,
        scaleMultiplier,
      }}
    >
      <div
        ref={containerRef}
        className={cn('relative w-full', className)}
        {...props}
      >
        {children}
      </div>
    </StackingCardsContext.Provider>
  );
}

export interface StackingCardItemProps {
  index: number;
  children: ReactNode;
  className?: string;
  topOffsetBasePx?: number;
  topOffsetStepPx?: number;
}

export function StackingCardItem({
  index,
  children,
  className,
  topOffsetBasePx = 88,
  topOffsetStepPx = 14,
}: StackingCardItemProps) {
  const { progress, totalCards, scaleMultiplier } = useStackingCards();
  const prefersReducedMotion = useReducedMotion();

  const safeTotal = Math.max(totalCards, 1);
  const rangeStart = index / safeTotal;
  const targetScale = 1 - (safeTotal - 1 - index) * scaleMultiplier;

  const scale = useTransform(
    progress,
    [rangeStart, 1],
    [1, prefersReducedMotion ? 1 : targetScale],
  );

  const topPx = topOffsetBasePx + index * topOffsetStepPx;

  return (
    <motion.div
      style={{
        scale,
        top: `${topPx}px`,
        zIndex: index + 1,
      }}
      className={cn(
        'sticky origin-top will-change-transform',
        className,
      )}
    >
      {children}
    </motion.div>
  );
}
