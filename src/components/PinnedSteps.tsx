'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

export interface PinnedStep {
  number: string;
  title: string;
  description: string;
}

interface PinnedStepsProps {
  steps: PinnedStep[];
}

/**
 * Scroll-driven sequence for the "how it works" section. GSAP and ScrollTrigger
 * are imported on the client only. With reduced motion the cards stay in the
 * normal document flow and remain fully readable.
 */
export function PinnedSteps({ steps }: PinnedStepsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !trackRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let disposed = false;
    let revert: (() => void) | undefined;

    void (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (disposed || !sectionRef.current || !trackRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const context = gsap.context(() => {
        const cards = gsap.utils.toArray<HTMLElement>('[data-step-card]');
        gsap.set(cards, { opacity: 0.28, y: 28 });
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: `+=${Math.max(steps.length * 60, 180)}%`,
            scrub: 0.6,
            pin: true,
            anticipatePin: 1,
          },
        });
        cards.forEach((card) => {
          timeline.to(card, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' });
        });
      }, trackRef);

      revert = () => {
        context.revert();
      };
    })();

    return () => {
      disposed = true;
      revert?.();
    };
  }, [steps.length]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="how-it-works-title"
      className="relative flex min-h-[70vh] items-center overflow-hidden py-20"
    >
      <div className="container-page">
        <p className="text-caption font-medium uppercase tracking-[0.18em] text-ink-muted">
          How it works
        </p>
        <h2 id="how-it-works-title" className="text-section mt-3 max-w-[20ch]">
          Three steps. No guesswork.
        </h2>
        <div ref={trackRef} className="mt-12 grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.number}
              data-step-card
              className={cn(
                'surface flex min-h-56 flex-col p-6',
                step.number === '01' && 'aurora-arc',
              )}
            >
              <span className="font-mono text-small text-ink-muted">{step.number}</span>
              <h3 className="text-h3 mt-6">{step.title}</h3>
              <p className="text-small mt-3 text-ink-muted">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
