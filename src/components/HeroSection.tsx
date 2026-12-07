import { ArrowUpRight, CirclePlay, Layers, PlaySquare, Users } from 'lucide-react';

const CAPABILITY_ITEMS = [
  {
    id: 'ads',
    label: 'Meta & Google Ads',
    href: '#services',
    icon: 'bars' as const,
  },
  {
    id: 'content',
    label: 'Content Creation',
    href: '#services',
    icon: 'play' as const,
  },
  {
    id: 'influencer',
    label: 'Influencer Marketing',
    href: '#work',
    icon: 'users' as const,
  },
  {
    id: 'strategy',
    label: 'Brand Strategy',
    href: '#approach',
    icon: 'layers' as const,
  },
];

function MetaAdsCard({ className = '' }: { className?: string }) {
  const bars = [
    { h: '14%', color: '#E6EEFF' },
    { h: '22%', color: '#D7E3FF' },
    { h: '28%', color: '#C5D7FF' },
    { h: '38%', color: '#AFC7FF' },
    { h: '50%', color: '#8FB0FF' },
    { h: '64%', color: '#618EFF' },
    { h: '80%', color: '#3168FF' },
    { h: '96%', color: '#123FFF' },
  ];

  return (
    <div
      className={`rounded-[22px] border border-white bg-white p-4 shadow-[0_22px_50px_-14px_rgba(13,17,38,0.14),0_4px_12px_-4px_rgba(13,17,38,0.06)] sm:p-5 ${className}`}
    >
      <div className="flex items-center gap-2">
        <svg
          className="h-5 w-7 shrink-0"
          viewBox="0 0 36 22"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M10.2 3.2C6.4 3.2 3.5 6.8 3.5 11.4C3.5 15.6 5.9 18.6 9.3 18.6C12.1 18.6 14.2 16.5 16.8 12.1L18.4 9.3C20.5 5.8 22.8 3.2 26.2 3.2C29.9 3.2 32.5 6.7 32.5 11.3C32.5 15.7 29.8 18.6 26.3 18.6C23.5 18.6 21.4 16.6 18.8 12.4L17.9 10.9"
            stroke="#0064E0"
            strokeWidth="2.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18.1 10.8C15.5 15.3 13.1 18.6 9.3 18.6"
            stroke="#123FFF"
            strokeWidth="2.9"
            strokeLinecap="round"
          />
        </svg>
        <span className="font-display text-sm font-bold tracking-tight text-[#0D1126] sm:text-[15px]">
          Meta Ads
        </span>
      </div>

      <div className="mt-4 flex h-16 items-end gap-1.5 sm:h-[74px] sm:gap-2">
        {bars.map((bar, index) => (
          <div
            key={index}
            className="flex-1 rounded-t-[4px] rounded-b-[2px]"
            style={{
              height: bar.h,
              backgroundColor: bar.color,
            }}
          />
        ))}
      </div>
    </div>
  );
}

function ContentInfluencersCard({ className = '' }: { className?: string }) {
  return (
    <div
      className={`rounded-[22px] border border-white bg-white p-3.5 shadow-[0_28px_60px_-16px_rgba(13,17,38,0.16),0_6px_16px_-4px_rgba(13,17,38,0.07)] sm:p-4 ${className}`}
    >
      <div className="flex items-center gap-2.5">
        <svg
          className="h-7 w-7 shrink-0 sm:h-8 sm:w-8"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="igGrad" x1="4" y1="28" x2="28" y2="4" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEDA75" />
              <stop offset="28%" stopColor="#FA7E1E" />
              <stop offset="58%" stopColor="#D62976" />
              <stop offset="82%" stopColor="#962FBF" />
              <stop offset="100%" stopColor="#4F5BD5" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="28" height="28" rx="8" fill="url(#igGrad)" />
          <rect x="7.5" y="7.5" width="17" height="17" rx="5" stroke="white" strokeWidth="2.1" />
          <circle cx="16" cy="16" r="4.1" stroke="white" strokeWidth="2.1" />
          <circle cx="21.2" cy="10.8" r="1.25" fill="white" />
        </svg>
        <div className="font-display text-[13px] font-bold leading-[1.15] tracking-tight text-[#0D1126] sm:text-sm">
          <div>Content</div>
          <div>&amp; Influencers</div>
        </div>
      </div>

      {/* Product preview frame */}
      <div className="mt-3 flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-gradient-to-b from-[#ECEFF6] to-[#E1E6F0] p-3">
        <svg
          viewBox="0 0 140 130"
          className="h-full w-full drop-shadow-[0_12px_14px_rgba(13,17,38,0.18)]"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="hpBand" x1="28" y1="14" x2="112" y2="62" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#EBEEF5" />
              <stop offset="100%" stopColor="#CFD6E4" />
            </linearGradient>
            <linearGradient id="hpCupLeft" x1="20" y1="54" x2="54" y2="108" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="65%" stopColor="#E6EBF4" />
              <stop offset="100%" stopColor="#C3CCDD" />
            </linearGradient>
            <linearGradient id="hpCupRight" x1="84" y1="54" x2="118" y2="108" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="60%" stopColor="#E4E9F3" />
              <stop offset="100%" stopColor="#BCC6D9" />
            </linearGradient>
          </defs>

          {/* Soft floor shadow */}
          <ellipse cx="70" cy="116" rx="44" ry="7" fill="#9AA5BC" fillOpacity="0.28" />

          {/* Headband arch */}
          <path
            d="M31 74C29 41 44 19 70 19C96 19 111 41 109 74"
            stroke="url(#hpBand)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M37 70C36 44 48 26 70 26C92 26 104 44 103 70"
            stroke="#D6DCE8"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Metallic sliders */}
          <rect x="27" y="60" width="5" height="16" rx="2.5" fill="#AEB7C9" />
          <rect x="108" y="60" width="5" height="16" rx="2.5" fill="#AEB7C9" />

          {/* Left earcup & cushion */}
          <ellipse cx="44" cy="84" rx="14" ry="22" transform="rotate(-10 44 84)" fill="#CFD7E6" />
          <ellipse cx="46" cy="84" rx="10.5" ry="18" transform="rotate(-10 46 84)" fill="#B6C0D4" />
          <ellipse cx="36" cy="85" rx="13.5" ry="21.5" transform="rotate(-10 36 85)" fill="url(#hpCupLeft)" />
          <ellipse cx="35" cy="85" rx="7.5" ry="13.5" transform="rotate(-10 35 85)" fill="#F9FAFD" stroke="#DCE2EE" strokeWidth="1.2" />

          {/* Right earcup & cushion */}
          <ellipse cx="96" cy="84" rx="14" ry="22" transform="rotate(10 96 84)" fill="#CFD7E6" />
          <ellipse cx="94" cy="84" rx="10.5" ry="18" transform="rotate(10 94 84)" fill="#B6C0D4" />
          <ellipse cx="104" cy="85" rx="13.5" ry="21.5" transform="rotate(10 104 85)" fill="url(#hpCupRight)" />
          <ellipse cx="105" cy="85" rx="7.5" ry="13.5" transform="rotate(10 105 85)" fill="#F9FAFD" stroke="#DCE2EE" strokeWidth="1.2" />
        </svg>
      </div>

      {/* Post engagement bar */}
      <div className="mt-3 flex items-center justify-between px-0.5 text-[#0D1126]">
        <div className="flex items-center gap-2.5">
          {/* Filled heart */}
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          {/* Comment bubble */}
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {/* Share paper plane */}
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
            <path d="M22 2L11 13" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M22 2L15 22L11 13L2 9L22 2Z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* Bookmark */}
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

function BrandStrategyCard({ className = '' }: { className?: string }) {
  return (
    <div
      className={`rounded-[22px] border border-white bg-white p-4 shadow-[0_22px_50px_-14px_rgba(13,17,38,0.14),0_4px_12px_-4px_rgba(13,17,38,0.06)] sm:p-5 ${className}`}
    >
      <div className="font-display text-sm font-bold leading-[1.2] tracking-tight text-[#0D1126] sm:text-base">
        <div>Brand</div>
        <div>Strategy</div>
      </div>

      <div className="mt-3.5 grid grid-cols-3 gap-2">
        <div className="aspect-square rounded-[9px] bg-[#2D68FF]" />
        <div className="aspect-square rounded-[9px] bg-[#C2F81A]" />
        <div className="aspect-square rounded-[9px] border border-[#DCE3F2] bg-[#E8EEF9]" />
      </div>
    </div>
  );
}

function GoogleAdsCard({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative rounded-[22px] border border-white bg-white p-4 shadow-[0_28px_60px_-16px_rgba(13,17,38,0.16),0_6px_16px_-4px_rgba(13,17,38,0.07)] sm:p-5 ${className}`}
    >
      <div className="flex items-center gap-2">
        {/* Google Ads tri-color triangle logo */}
        <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M3.3 17.5L9.8 6.2C10.5 5 12 4.6 13.2 5.3C14.4 6 14.8 7.5 14.1 8.7L7.6 20C6.9 21.2 5.4 21.6 4.2 20.9C3 20.2 2.6 18.7 3.3 17.5Z"
            fill="#FBBC04"
          />
          <path
            d="M14.1 6.2L20.6 17.5C21.3 18.7 20.9 20.2 19.7 20.9C18.5 21.6 17 21.2 16.3 20L9.8 8.7C9.1 7.5 9.5 6 10.7 5.3C11.9 4.6 13.4 5 14.1 6.2Z"
            fill="#4285F4"
          />
          <circle cx="5.5" cy="18.8" r="2.7" fill="#34A853" />
        </svg>
        <span className="font-display text-sm font-bold tracking-tight text-[#0D1126] sm:text-[15px]">
          Google Ads
        </span>
      </div>

      {/* Rising trend line with arrowhead */}
      <div className="mt-4">
        <svg viewBox="0 0 180 76" className="h-16 w-full overflow-visible sm:h-[72px]" fill="none" aria-hidden="true">
          <path
            d="M10 64L46 46L78 52L110 34L138 38L168 12"
            stroke="#123FFF"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M156 12L170 10.5L166.5 24"
            stroke="#123FFF"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="10" cy="64" r="4.2" fill="#123FFF" />
          <circle cx="46" cy="46" r="4.2" fill="#123FFF" />
          <circle cx="78" cy="52" r="4.2" fill="#123FFF" />
          <circle cx="110" cy="34" r="4.2" fill="#123FFF" />
          <circle cx="138" cy="38" r="4.2" fill="#123FFF" />
        </svg>
      </div>

      {/* Interactive-style cursor & lime click bursts */}
      <div
        className="pointer-events-none absolute -bottom-4 right-5 flex items-center justify-center sm:right-7"
        aria-hidden="true"
      >
        <svg className="h-14 w-14 drop-shadow-[0_6px_12px_rgba(13,17,38,0.22)]" viewBox="0 0 56 56" fill="none">
          {/* Lime burst sparks */}
          <path d="M18 14L12 10" stroke="#C2F81A" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M24 9L23 2" stroke="#C2F81A" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M14 21L7 22" stroke="#C2F81A" strokeWidth="3.2" strokeLinecap="round" />
          {/* Dark pointer arrow */}
          <path
            d="M23 16L43 29L33.5 32L37.5 41.5L32.8 43.5L28.8 34L22.5 40.5L23 16Z"
            fill="#0D1126"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex flex-col justify-between overflow-hidden border-b border-[#E5E9F2] bg-[#F8FAFF] lg:min-h-[calc(100vh-72px)]"
    >
      {/* Subtle diagonal soft-blue geometric background wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(154deg,#FFFFFF_0%,#F8FAFF_44%,#EDF3FF_44.2%,#F6F9FF_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#EEF4FF]/80 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 bottom-16 h-96 w-96 rounded-full bg-[#E6EEFF]/80 blur-3xl"
      />

      {/* Main Centered Hero Stage */}
      <div className="relative mx-auto flex w-full max-w-[1320px] flex-1 items-center px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-10 lg:py-16">
        <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-4">
          {/* Left Floating Card Cluster (Desktop) */}
          <div className="relative hidden lg:col-span-3 lg:flex lg:min-h-[370px] lg:items-center lg:justify-center">
            {/* Lime Green Tilted Accent Shape */}
            <div
              aria-hidden="true"
              className="absolute left-0 top-1/2 h-44 w-44 -translate-y-1/3 -rotate-[18deg] rounded-[34px] bg-[#C8FA1E] shadow-[0_24px_48px_-14px_rgba(194,248,26,0.55)]"
            />
            <div className="relative h-[340px] w-full max-w-[270px]">
              <MetaAdsCard className="absolute -left-2 top-0 z-10 w-[212px] -rotate-[8deg] transition-transform duration-200 hover:-translate-y-1" />
              <ContentInfluencersCard className="absolute left-7 top-[118px] z-20 w-[210px] -rotate-[10deg] transition-transform duration-200 hover:-translate-y-1" />
            </div>
          </div>

          {/* Center Typographic Hero & CTAs */}
          <div className="relative z-20 mx-auto flex max-w-[600px] flex-col items-center text-center lg:col-span-6">
            <div className="relative inline-block">
              {/* Top-Right 3 Lime Burst Lines */}
              <svg
                className="pointer-events-none absolute -right-6 -top-7 h-10 w-10 sm:-right-9 sm:-top-8 sm:h-12 sm:w-12"
                viewBox="0 0 48 48"
                fill="none"
                aria-hidden="true"
              >
                <path d="M12 18L15 5" stroke="#C2F81A" strokeWidth="4" strokeLinecap="round" />
                <path d="M22 24L33 12" stroke="#C2F81A" strokeWidth="4" strokeLinecap="round" />
                <path d="M27 33L41 28" stroke="#C2F81A" strokeWidth="4" strokeLinecap="round" />
              </svg>

              <h1 className="font-display italic text-[2.4rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#0D1126] sm:text-[3.25rem] lg:text-[3.75rem]">
                <span className="block">Marketing that</span>
                <span className="block">moves your</span>
                <span className="mt-0.5 block text-[#123FFF]">
                  <span>business </span>
                  <span className="relative inline-block">
                    <span>forward</span>
                    {/* Lime-green hand-drawn swoosh underline */}
                    <svg
                      className="pointer-events-none absolute -bottom-2.5 left-0 w-full sm:-bottom-3"
                      viewBox="0 0 240 16"
                      fill="none"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 11.5C68 4.2 156 3.5 237 10.5"
                        stroke="#C2F81A"
                        strokeWidth="5.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </span>
              </h1>
            </div>

            <p className="mt-7 max-w-[450px] text-balance text-[15px] leading-[1.55] text-[#3F475E] sm:text-[17px]">
              A performance-focused digital marketing agency for brands that want real growth,
              not just reach.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
              <a
                href="#contact"
                className="group inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[14px] bg-[#123FFF] px-6 py-3 text-[15px] font-semibold text-white shadow-[0_14px_30px_-10px_rgba(18,63,255,0.48)] transition-all duration-150 hover:bg-[#0D31CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123FFF] sm:px-7"
              >
                <span>Start a Project</span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#work"
                className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-[14px] border border-[#E2E7F3] bg-white px-6 py-3 text-[15px] font-semibold text-[#0D1126] shadow-[0_10px_28px_-10px_rgba(13,17,38,0.12)] transition-all duration-150 hover:border-[#CFD6E6] hover:bg-[#FAFBFD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123FFF] sm:px-7"
              >
                <CirclePlay className="h-[18px] w-[18px] shrink-0 text-[#0D1126]" aria-hidden="true" />
                <span>See Our Work</span>
              </a>
            </div>
          </div>

          {/* Right Floating Card Cluster (Desktop) */}
          <div className="relative hidden lg:col-span-3 lg:flex lg:min-h-[370px] lg:items-center lg:justify-center">
            {/* Periwinkle Blue Tilted Accent Shape */}
            <div
              aria-hidden="true"
              className="absolute right-0 top-1/2 h-44 w-44 -translate-y-1/4 rotate-[16deg] rounded-[34px] bg-gradient-to-br from-[#89B0FF] to-[#6B97FF] shadow-[0_24px_48px_-14px_rgba(18,63,255,0.32)]"
            />
            <div className="relative h-[340px] w-full max-w-[270px]">
              <BrandStrategyCard className="absolute right-1 top-2 z-10 w-[195px] rotate-[8deg] transition-transform duration-200 hover:-translate-y-1" />
              <GoogleAdsCard className="absolute right-4 top-[146px] z-20 w-[240px] rotate-[6deg] transition-transform duration-200 hover:-translate-y-1" />
            </div>
          </div>

          {/* Responsive Card Strip for Mobile & Tablet */}
          <div className="mx-auto grid w-full max-w-[680px] grid-cols-2 gap-4 pt-2 sm:grid-cols-4 lg:hidden">
            <MetaAdsCard className="p-3.5" />
            <ContentInfluencersCard className="p-3.5" />
            <BrandStrategyCard className="p-3.5" />
            <GoogleAdsCard className="p-3.5" />
          </div>
        </div>
      </div>

      {/* Bottom 4-Capability Strip */}
      <div className="relative z-10 border-t border-[#E6EBF5] bg-white/80 backdrop-blur-sm">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 divide-y divide-[#E6EBF5] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {CAPABILITY_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="group flex min-h-[58px] items-center justify-center gap-2.5 px-3 py-3.5 text-sm font-medium text-[#0D1126] transition-colors duration-150 hover:bg-[#F7F9FE] hover:text-[#123FFF] sm:py-4"
              >
                {item.icon === 'bars' && (
                  <svg
                    className="h-5 w-5 shrink-0 text-[#123FFF]"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <rect x="3" y="15" width="3.2" height="5" rx="1" />
                    <rect x="8.2" y="12" width="3.2" height="8" rx="1" />
                    <rect x="13.4" y="8" width="3.2" height="12" rx="1" />
                    <rect x="18.6" y="4" width="3.2" height="16" rx="1" />
                  </svg>
                )}
                {item.icon === 'play' && (
                  <PlaySquare
                    className="h-5 w-5 shrink-0 text-[#123FFF]"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                )}
                {item.icon === 'users' && (
                  <Users
                    className="h-5 w-5 shrink-0 text-[#123FFF]"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                )}
                {item.icon === 'layers' && (
                  <Layers
                    className="h-5 w-5 shrink-0 text-[#123FFF]"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                )}
                <span className="whitespace-nowrap">{item.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
