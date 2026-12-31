'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type ReactNode, useRef } from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function GsapPageMotion({ children }: { children: ReactNode }) {
  const scopeRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const heroItems = gsap.utils.toArray<HTMLElement>('[data-hero]');
        if (heroItems.length > 0) {
          gsap.from(heroItems, {
            y: 18,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          });
        }

        const revealCards = gsap.utils.toArray<HTMLElement>('[data-reveal]');
        if (revealCards.length > 0) {
          ScrollTrigger.batch(revealCards, {
            interval: 0.08,
            batchMax: 4,
            start: 'top 92%',
            once: true,
            onEnter: (batch) => {
              gsap.fromTo(
                batch,
                { y: 16, opacity: 0.25 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.45,
                  stagger: 0.06,
                  ease: 'power2.out',
                  overwrite: true,
                  clearProps: 'transform,opacity',
                },
              );
            },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: scopeRef },
  );

  return <div ref={scopeRef}>{children}</div>;
}
