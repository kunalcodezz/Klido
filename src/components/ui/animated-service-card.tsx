import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Button } from './button';
import type { KlidoServiceItem } from '../../data/servicesData';

interface AnimatedServiceCardProps {
  service: KlidoServiceItem;
  index: number;
}

export function AnimatedServiceCard({ service, index }: AnimatedServiceCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const Icon = service.icon;

  if (service.image) {
    return (
      <motion.article
        initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
        whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.45,
          delay: prefersReducedMotion ? 0 : (index % 3) * 0.07,
          ease: [0.16, 1, 0.3, 1],
        }}
        whileHover={prefersReducedMotion ? undefined : { y: -6 }}
        className={cn(
          'group relative flex h-[400px] flex-col overflow-hidden rounded-2xl border p-0 shadow-[0_14px_38px_-18px_rgba(13,17,38,0.12)] transition-shadow duration-200 hover:shadow-[0_24px_48px_-18px_rgba(13,17,38,0.24)] sm:h-[425px] lg:h-[440px]',
          service.cardClassName,
        )}
      >
        <img
          src={service.image}
          alt={`${service.title} — ${service.description}`}
          referrerPolicy="no-referrer"
          className={cn(
            'h-full w-full object-cover min-[500px]:max-md:object-contain transition-transform duration-300 group-hover:scale-[1.02]',
            service.imagePositionClassName ?? 'object-center',
          )}
        />

        <h3 className="sr-only">{service.title}</h3>
        <p className="sr-only">{service.description}</p>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: prefersReducedMotion ? 0 : (index % 3) * 0.07,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={prefersReducedMotion ? undefined : { y: -6 }}
      className={cn(
        'group flex h-[400px] flex-col justify-between rounded-2xl border p-7 shadow-[0_14px_38px_-18px_rgba(13,17,38,0.12)] transition-shadow duration-200 hover:shadow-[0_24px_48px_-18px_rgba(13,17,38,0.18)] sm:h-[425px] sm:p-8 lg:h-[440px]',
        service.cardClassName,
      )}
    >
      {/* Top Row: Number + Category */}
      <div className="flex items-center justify-between gap-4">
        <span
          className={cn(
            'font-mono-tabular text-sm font-semibold tracking-wider',
            service.numberClassName,
          )}
        >
          {service.number}
        </span>
        <span
          className={cn(
            'text-[11px] font-semibold tracking-[0.12em] uppercase',
            service.categoryClassName,
          )}
        >
          {service.category}
        </span>
      </div>

      {/* Middle Focal Icon */}
      <div className="my-auto flex items-center py-6">
        <div
          className={cn(
            'flex h-16 w-16 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105',
            service.iconBoxClassName,
          )}
        >
          <Icon
            className={cn('h-8 w-8', service.iconClassName)}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Bottom Title & Description */}
      <div>
        <div
          className={cn('mb-4 h-[2.5px] w-8 rounded-full', service.accentBarClassName)}
          aria-hidden="true"
        />
        <h3
          className={cn(
            'font-display text-2xl font-bold leading-[1.18] tracking-tight',
            service.titleClassName,
          )}
        >
          {service.title}
        </h3>
        <p
          className={cn(
            'mt-3 text-sm leading-relaxed sm:text-[15px]',
            service.descriptionClassName,
          )}
        >
          {service.description}
        </p>
      </div>
    </motion.article>
  );
}

interface ServiceCarouselProps {
  services: KlidoServiceItem[];
  className?: string;
}

export function ServiceCarousel({ services, className }: ServiceCarouselProps) {
  const prefersReducedMotion = useReducedMotion();
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    loop: true,
    slidesToScroll: 1,
  });

  const [canScrollPrev, setCanScrollPrev] = useState(true);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [snapCount, setSnapCount] = useState(services.length);
  const [isPaused, setIsPaused] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setSnapCount(emblaApi.scrollSnapList().length);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  // Auto-swipe every 2 seconds in a continuous loop
  useEffect(() => {
    if (!emblaApi || prefersReducedMotion || isPaused) return;

    const advance = () => {
      if (!document.hidden) {
        emblaApi.scrollNext();
      }
    };

    let intervalId = window.setInterval(advance, 2000);

    const handlePointerDown = () => {
      window.clearInterval(intervalId);
    };

    const handleReset = () => {
      window.clearInterval(intervalId);
      intervalId = window.setInterval(advance, 2000);
    };

    emblaApi.on('pointerDown', handlePointerDown);
    emblaApi.on('select', handleReset);
    emblaApi.on('pointerUp', handleReset);

    return () => {
      window.clearInterval(intervalId);
      emblaApi.off('pointerDown', handlePointerDown);
      emblaApi.off('select', handleReset);
      emblaApi.off('pointerUp', handleReset);
    };
  }, [emblaApi, isPaused, prefersReducedMotion]);

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index);
    },
    [emblaApi],
  );

  return (
    <div
      className={cn('relative', className)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Klido core services"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') {
          scrollPrev();
        } else if (e.key === 'ArrowRight') {
          scrollNext();
        }
      }}
    >
      {/* Embla Viewport */}
      <div ref={emblaRef} className="overflow-hidden">
        <div className="-ml-6 flex py-4">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="min-w-0 flex-[0_0_100%] pl-6 md:flex-[0_0_50%] lg:flex-[0_0_33.3333%]"
            >
              <AnimatedServiceCard service={service} index={index} />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Carousel Navigation & Progress Controls */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2" role="tablist" aria-label="Service slides">
          {Array.from({ length: snapCount }).map((_, idx) => {
            const active = idx === selectedIndex;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => scrollTo(idx)}
                className={cn(
                  'min-h-[44px] px-1 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123FFF]',
                )}
              >
                <span
                  className={cn(
                    'block h-1.5 rounded-full transition-all duration-200',
                    active ? 'w-8 bg-[#123FFF]' : 'w-2.5 bg-[#CFD6E6] hover:bg-[#99A4BF]',
                  )}
                />
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono-tabular mr-2 text-xs font-medium text-[#6B7388]">
            {String(selectedIndex + 1).padStart(2, '0')} / {String(snapCount).padStart(2, '0')}
          </span>
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            aria-label="Previous service"
            className="rounded-full"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={scrollNext}
            disabled={!canScrollNext}
            aria-label="Next service"
            className="rounded-full"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </div>
  );
}
