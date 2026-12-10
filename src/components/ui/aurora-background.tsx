import React from 'react';
import { cn } from '../../lib/utils';

export interface AuroraBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Applies a soft radial edge mask so the aurora fades gently toward section bounds */
  showRadialGradient?: boolean;
  children?: React.ReactNode;
}

export function AuroraBackground({
  className,
  children,
  showRadialGradient = true,
  ...props
}: AuroraBackgroundProps) {
  const auroraLayers = (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Layer 1: Clean White to Ice-Blue Base */}
      <div className="absolute inset-0 bg-[linear-gradient(154deg,#FFFFFF_0%,#F8FAFF_44%,#EDF3FF_44.2%,#F5F8FF_100%)]" />

      <div
        className={cn(
          'absolute inset-0',
          showRadialGradient &&
            '[mask-image:radial-gradient(ellipse_92%_88%_at_50%_42%,#000_60%,rgba(0,0,0,0.48)_90%,transparent_100%)]',
        )}
      >
        {/* Layer 2A: Dominant Soft Blue Aurora Ribbon (Upper-Left to Center-Right, 20% opacity) */}
        <div
          className="animate-klido-aurora-a will-change-transform absolute -left-[18%] -top-[22%] h-[115%] w-[125%] opacity-[0.20] blur-[90px]"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 50% 42% at 28% 34%, #2454F5 0%, #8BB4FF 44%, #DCE9FF 70%, transparent 86%), radial-gradient(ellipse 46% 38% at 74% 44%, #123FFF 0%, #A9C7FF 46%, #EAF1FF 72%, transparent 88%)',
          }}
        />

        {/* Layer 2B: Secondary Ice-Blue & Whisper-Faint Cool Periwinkle Sweep (17% opacity) */}
        <div
          className="animate-klido-aurora-b will-change-transform absolute -bottom-[22%] -right-[16%] h-[110%] w-[120%] opacity-[0.17] blur-[100px]"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 54% 44% at 68% 62%, #2454F5 0%, #96BAFF 42%, #E0E5FF 66%, transparent 86%), radial-gradient(ellipse 42% 36% at 24% 66%, #88B0FF 0%, #DCE9FF 52%, transparent 82%)',
          }}
        />

        {/* Layer 3: Subtle Klido Lime-Green Edge Glow (8% Atmospheric Accent) */}
        <div
          className="animate-klido-aurora-c will-change-transform absolute -left-[10%] top-[10%] h-[80%] w-[74%] opacity-[0.08] blur-[96px]"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 46% 42% at 24% 44%, #C2F81A 0%, #C8FF32 40%, transparent 74%)',
          }}
        />

        {/* Layer 4: Faint Edge-Corner Lime Glow on Lower Right (6% Atmospheric Accent) */}
        <div
          className="absolute -bottom-[12%] -right-[8%] h-[58%] w-[52%] opacity-[0.06] blur-[94px]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 65% 65%, #C8FF32 0%, #EAF1FF 52%, transparent 78%)',
          }}
        />
      </div>

      {/* Soft white bottom blend for seamless transition into the next section */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#F8FAFF]/75" />
    </div>
  );

  if (!children) {
    return (
      <div
        aria-hidden="true"
        className={cn('pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#F8FAFF]', className)}
        {...props}
      >
        {auroraLayers}
      </div>
    );
  }

  return (
    <div
      className={cn('relative overflow-hidden bg-[#F8FAFF]', className)}
      {...props}
    >
      {auroraLayers}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
