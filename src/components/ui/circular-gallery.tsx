import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt?: string;
  objectPosition?: string;
  imageContainerClassName?: string;
  tags?: string[];
}

export interface CircularGalleryProps extends React.HTMLAttributes<HTMLDivElement> {
  items: GalleryItem[];
  /** Base horizontal orbital radius in px on desktop (scales responsively on tablet/mobile) */
  radius?: number;
  /** Continuous rotation speed in degrees per second */
  autoRotateSpeed?: number;
}

interface StageMetrics {
  cardWidth: number;
  cardHeight: number;
  radiusX: number;
  radiusZ: number;
  stageHeight: number;
  perspective: number;
}

function getStageMetrics(containerWidth: number, desktopRadius: number): StageMetrics {
  if (containerWidth >= 1024) {
    return {
      cardWidth: 350,
      cardHeight: 452,
      radiusX: desktopRadius,
      radiusZ: 210,
      stageHeight: 500,
      perspective: 1800,
    };
  }
  if (containerWidth >= 640) {
    return {
      cardWidth: 298,
      cardHeight: 386,
      radiusX: Math.min(295, Math.round(containerWidth * 0.36)),
      radiusZ: 170,
      stageHeight: 436,
      perspective: 1500,
    };
  }
  const safeWidth = Math.max(280, containerWidth);
  const cardWidth = Math.min(268, Math.round(safeWidth * 0.72));
  const cardHeight = Math.max(368, Math.round(cardWidth * 1.38));
  return {
    cardWidth,
    cardHeight,
    radiusX: Math.round(safeWidth * 0.34),
    radiusZ: 140,
    stageHeight: cardHeight + 44,
    perspective: 1200,
  };
}

export const CircularGallery = React.forwardRef<HTMLDivElement, CircularGalleryProps>(
  ({ items, className, radius = 385, autoRotateSpeed = 11, ...props }, forwardedRef) => {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const cardRefs = useRef<(HTMLElement | null)[]>([]);
    const [activeIndex, setActiveIndex] = useState(0);
    const [revealedTouchId, setRevealedTouchId] = useState<string | null>(null);
    const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
    const [metrics, setMetrics] = useState<StageMetrics>(() =>
      getStageMetrics(typeof window !== 'undefined' ? window.innerWidth : 1200, radius),
    );
    const lastPointerTypeRef = useRef<string>('mouse');

    // Animation state stored in refs to avoid React re-renders at 60fps
    const currentRotRef = useRef(0);
    const targetRotRef = useRef(0);
    const activeIndexRef = useRef(0);
    const isHoveredRef = useRef(false);
    const isFocusedRef = useRef(false);
    const isDraggingRef = useRef(false);
    const interactionPauseUntilRef = useRef(0);
    const dragStartXRef = useRef(0);
    const dragLastXRef = useRef(0);
    const dragDistanceRef = useRef(0);
    const metricsRef = useRef(metrics);

    metricsRef.current = metrics;

    // Combine forwarded ref and internal container ref
    const setRefs = useCallback(
      (node: HTMLDivElement | null) => {
        containerRef.current = node;
        if (typeof forwardedRef === 'function') {
          forwardedRef(node);
        } else if (forwardedRef) {
          forwardedRef.current = node;
        }
      },
      [forwardedRef],
    );

    // Track reduced-motion preference
    useEffect(() => {
      if (typeof window === 'undefined' || !window.matchMedia) return;
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      setPrefersReducedMotion(mq.matches);
      const handleChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
      mq.addEventListener('change', handleChange);
      return () => mq.removeEventListener('change', handleChange);
    }, []);

    // Measure container width cleanly with ResizeObserver
    useEffect(() => {
      const el = containerRef.current;
      if (!el) return;

      const update = () => {
        const width = el.clientWidth;
        if (width > 0) {
          setMetrics(getStageMetrics(width, radius));
        }
      };

      update();

      if (typeof ResizeObserver !== 'undefined') {
        const observer = new ResizeObserver(update);
        observer.observe(el);
        return () => observer.disconnect();
      }
      window.addEventListener('resize', update, { passive: true });
      return () => window.removeEventListener('resize', update);
    }, [radius]);

    const itemCount = items.length;
    const anglePerItem = itemCount > 0 ? 360 / itemCount : 360;

    // Rotate smoothly to bring a specific item index front-and-center
    const rotateToIndex = useCallback(
      (index: number) => {
        if (itemCount === 0) return;
        const normalizedIndex = ((index % itemCount) + itemCount) % itemCount;
        const desiredBase = -normalizedIndex * anglePerItem;
        const current = targetRotRef.current;
        const shortestDelta = ((((desiredBase - current) % 360) + 540) % 360) - 180;
        targetRotRef.current = current + shortestDelta;
        interactionPauseUntilRef.current = performance.now() + 2400;
      },
      [anglePerItem, itemCount],
    );

    const stepBy = useCallback(
      (delta: number) => {
        rotateToIndex(activeIndexRef.current + delta);
      },
      [rotateToIndex],
    );

    // Main 60fps requestAnimationFrame loop driving 3D transforms via DOM refs
    useEffect(() => {
      if (itemCount === 0) return;
      let rafId = 0;
      let lastTime = performance.now();

      const applyTransforms = (rotationDeg: number) => {
        const { radiusX, radiusZ } = metricsRef.current;
        let closestIdx = 0;
        let highestDepth = -Infinity;

        for (let i = 0; i < itemCount; i++) {
          const cardEl = cardRefs.current[i];
          const deg = rotationDeg + i * anglePerItem;
          const rad = (deg * Math.PI) / 180;
          const cos = Math.cos(rad);
          const sin = Math.sin(rad);

          if (cos > highestDepth) {
            highestDepth = cos;
            closestIdx = i;
          }

          if (!cardEl) continue;

          const depthNorm = (cos + 1) / 2; // 1 = front, 0 = back
          const x = sin * radiusX;
          const z = (cos - 1) * radiusZ;
          const yawDeg = sin * 32;
          const scale = 0.85 + depthNorm * 0.15;
          const opacity = 0.34 + Math.pow(depthNorm, 0.72) * 0.66;
          const zIndex = Math.round(depthNorm * 200);

          cardEl.style.transform = `translate3d(-50%, -50%, 0) translate3d(${x.toFixed(
            2,
          )}px, 0px, ${z.toFixed(2)}px) rotateY(${yawDeg.toFixed(2)}deg) scale(${scale.toFixed(
            4,
          )})`;
          cardEl.style.opacity = opacity.toFixed(3);
          cardEl.style.zIndex = String(zIndex);
        }

        if (closestIdx !== activeIndexRef.current) {
          activeIndexRef.current = closestIdx;
          setActiveIndex(closestIdx);
          setRevealedTouchId(null);
        }
      };

      const tick = (now: number) => {
        const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
        lastTime = now;

        const isPaused =
          prefersReducedMotion ||
          isHoveredRef.current ||
          isFocusedRef.current ||
          isDraggingRef.current ||
          now < interactionPauseUntilRef.current ||
          (typeof document !== 'undefined' && document.hidden);

        if (!isPaused && autoRotateSpeed !== 0) {
          targetRotRef.current -= autoRotateSpeed * dt;
        }

        const diff = targetRotRef.current - currentRotRef.current;
        if (Math.abs(diff) > 0.001) {
          const easing = prefersReducedMotion ? 0.35 : 1 - Math.exp(-8.5 * dt);
          currentRotRef.current += diff * easing;
        } else {
          currentRotRef.current = targetRotRef.current;
        }

        applyTransforms(currentRotRef.current);
        rafId = window.requestAnimationFrame(tick);
      };

      applyTransforms(currentRotRef.current);
      rafId = window.requestAnimationFrame(tick);

      return () => window.cancelAnimationFrame(rafId);
    }, [anglePerItem, autoRotateSpeed, itemCount, prefersReducedMotion]);

    // Horizontal pointer drag / touch swipe (preserves vertical page scroll via touch-action: pan-y)
    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      lastPointerTypeRef.current = e.pointerType;
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      isDraggingRef.current = true;
      dragStartXRef.current = e.clientX;
      dragLastXRef.current = e.clientX;
      dragDistanceRef.current = 0;

      const handlePointerMove = (moveEvent: PointerEvent) => {
        if (!isDraggingRef.current) return;
        const dx = moveEvent.clientX - dragLastXRef.current;
        dragLastXRef.current = moveEvent.clientX;
        dragDistanceRef.current = Math.max(
          dragDistanceRef.current,
          Math.abs(moveEvent.clientX - dragStartXRef.current),
        );
        targetRotRef.current += dx * 0.34;
      };

      const handlePointerUp = () => {
        isDraggingRef.current = false;
        interactionPauseUntilRef.current = performance.now() + 1400;
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('pointerup', handlePointerUp);
        window.removeEventListener('pointercancel', handlePointerUp);
      };

      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('pointerup', handlePointerUp, { passive: true });
      window.addEventListener('pointercancel', handlePointerUp, { passive: true });
    };

    return (
      <div
        ref={setRefs}
        role="region"
        aria-roledescription="carousel"
        aria-label="Brands we have worked with"
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
        }}
        onFocusCapture={() => {
          isFocusedRef.current = true;
        }}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            isFocusedRef.current = false;
          }
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            stepBy(-1);
          } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            stepBy(1);
          }
        }}
        className={cn('relative w-full select-none', className)}
        {...props}
      >
        {/* 3D Perspective Stage */}
        <div
          onPointerDown={handlePointerDown}
          style={{
            height: `${metrics.stageHeight}px`,
            perspective: `${metrics.perspective}px`,
            touchAction: 'pan-y',
          }}
          className="relative mx-auto w-full cursor-grab overflow-visible active:cursor-grabbing"
        >
          <div
            className="relative h-full w-full"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {items.map((item, index) => {
              const isFront = index === activeIndex;
              const imgFailed = failedImages[item.id];
              const isTouchRevealed = revealedTouchId === item.id;

              return (
                <article
                  key={item.id}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  onClick={() => {
                    if (dragDistanceRef.current > 8) return;
                    if (!isFront) {
                      setRevealedTouchId(null);
                      rotateToIndex(index);
                    } else if (lastPointerTypeRef.current !== 'mouse') {
                      setRevealedTouchId((prev) => (prev === item.id ? null : item.id));
                    }
                  }}
                  style={{
                    width: `${metrics.cardWidth}px`,
                    height: `${metrics.cardHeight}px`,
                    transformStyle: 'preserve-3d',
                    willChange: 'transform, opacity',
                  }}
                  aria-current={isFront ? 'true' : undefined}
                  className={cn(
                    'group absolute left-1/2 top-1/2 overflow-hidden rounded-2xl border transition-[border-color,box-shadow] duration-300',
                    isFront
                      ? 'border-[#0D1126]/15 shadow-[0_28px_64px_-24px_rgba(13,17,38,0.28)]'
                      : 'cursor-pointer border-[#0D1126]/10 shadow-[0_18px_40px_-24px_rgba(13,17,38,0.16)]',
                  )}
                >
                  {/* Primary Brand Visual */}
                  <div
                    className={cn(
                      'absolute inset-0 h-full w-full',
                      item.imageContainerClassName ?? 'bg-[#0B0E1A]',
                    )}
                  >
                    {!imgFailed ? (
                      <img
                        src={item.image}
                        alt={item.imageAlt ?? `${item.title} brand showcase`}
                        referrerPolicy="no-referrer"
                        draggable={false}
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        style={{
                          objectPosition: item.objectPosition ?? '50% 50%',
                        }}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#0D1126] px-6 text-center">
                        <span className="font-display text-2xl font-bold tracking-tight text-white">
                          {item.title}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Subtle Dark Scrim — shown on hover (or touch tap) */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      'pointer-events-none absolute inset-0 transition-opacity duration-300 ease-out group-hover:opacity-100',
                      isTouchRevealed ? 'opacity-100' : 'opacity-0',
                    )}
                    style={{
                      background:
                        'linear-gradient(to top, rgba(10, 14, 30, 0.97) 0%, rgba(10, 14, 30, 0.92) 40%, rgba(10, 14, 30, 0.82) 56%, rgba(10, 14, 30, 0.42) 74%, rgba(10, 14, 30, 0.12) 100%)',
                    }}
                  />

                  {/* Editorial Card Typography — shown on hover, hidden otherwise */}
                  <div
                    className={cn(
                      'pointer-events-none relative z-10 flex h-full flex-col justify-end p-5 text-white transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 sm:p-6',
                      isTouchRevealed ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0',
                    )}
                  >
                    <p className="text-[11px] font-semibold tracking-[0.1em] text-[#C2F81A] uppercase">
                      {item.category}
                    </p>

                    <h3 className="font-display mt-1.5 text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-white/85 sm:text-[13.5px]">
                      {item.description}
                    </p>

                    {item.tags && item.tags.length > 0 && (
                      <div className="mt-3.5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-white/15 pt-3 text-[11px] font-medium tracking-wide text-white/75 sm:text-xs">
                        {item.tags.map((tag, tagIdx) => (
                          <React.Fragment key={tag}>
                            {tagIdx > 0 && (
                              <span aria-hidden="true" className="text-white/35">
                                ·
                              </span>
                            )}
                            <span>{tag}</span>
                          </React.Fragment>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Minimal Editorial Gallery Controls */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 sm:mt-6">
          <div
            className="flex flex-wrap items-center gap-2 sm:gap-5"
            role="tablist"
            aria-label="Select featured brand"
          >
            {items.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => rotateToIndex(idx)}
                  className={cn(
                    'group inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap px-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123FFF] sm:text-sm',
                    active ? 'text-[#0D1126]' : 'text-[#6B7388] hover:text-[#0D1126]',
                  )}
                >
                  <span
                    className={cn(
                      'font-mono-tabular text-[11px] font-semibold',
                      active ? 'text-[#123FFF]' : 'text-[#99A4BF]',
                    )}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className={cn(active && 'font-semibold')}>{item.title}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'block h-[2px] rounded-full transition-all duration-200',
                      active ? 'w-5 bg-[#123FFF]' : 'w-0 bg-transparent',
                    )}
                  />
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            <span className="font-mono-tabular mr-1.5 text-xs font-medium text-[#6B7388]">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(items.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => stepBy(-1)}
              aria-label="Previous brand"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#CFD6E6] bg-white text-[#0D1126] transition-colors duration-150 hover:border-[#0D1126] hover:bg-[#F7F9FE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123FFF]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => stepBy(1)}
              aria-label="Next brand"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#CFD6E6] bg-white text-[#0D1126] transition-colors duration-150 hover:border-[#0D1126] hover:bg-[#F7F9FE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123FFF]"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    );
  },
);

CircularGallery.displayName = 'CircularGallery';
