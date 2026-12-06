'use client';

import { useRef, type ReactNode } from 'react';
import { gsap, useGSAP, releaseGsapPending, MOTION_OK } from '@/lib/gsap';

/**
 * Timeline de entrada del hero. El contenido llega renderizado desde el servidor;
 * aquí solo se anima. El h1 se mueve pero nunca se oculta (es el LCP).
 */
export default function HeroMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.8 } });

        // Trazas del circuito: se dibujan con stroke-dashoffset.
        q<SVGPathElement>('[data-trace]').forEach((path) => {
          const len = path.getTotalLength();
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        });

        tl.from(q('[data-hero="badge"]'), { autoAlpha: 0, y: -12, duration: 0.6 })
          .from(q('[data-hero="line"]'), { y: 28, skewY: 3, stagger: 0.08, duration: 0.9 }, '<0.05')
          .fromTo(
            q('[data-hero="accent"]'),
            { color: 'var(--ink)' },
            { color: 'var(--signal)', duration: 0.7, ease: 'power1.inOut' },
            '-=0.4',
          )
          .from(q('[data-hero="caret"]'), { scaleY: 0, transformOrigin: 'bottom', duration: 0.3 }, '<')
          .from(q('[data-hero="copy"]'), { autoAlpha: 0, y: 18 }, '-=0.6')
          .from(q('[data-hero="cta"] > *'), { autoAlpha: 0, y: 14, stagger: 0.08 }, '-=0.6')
          .addLabel('stats', '-=0.7')
          .from(
            q('[data-hero="stat"]'),
            { autoAlpha: 0, y: 30, scale: 0.96, stagger: 0.08, ease: 'back.out(1.4)' },
            'stats',
          )
          .to(q('[data-trace]'), { strokeDashoffset: 0, duration: 1.8, stagger: 0.15, ease: 'power2.inOut' }, 0.3);

        // Contadores: parten de 0 y terminan en el valor renderizado por el servidor.
        q<HTMLElement>('[data-count]').forEach((el, i) => {
          const end = Number(el.dataset.count);
          const counter = { v: 0 };
          el.textContent = '0';
          tl.to(
            counter,
            {
              v: end,
              duration: 1.2,
              ease: 'power2.out',
              snap: { v: 1 },
              onUpdate: () => {
                el.textContent = String(counter.v);
              },
            },
            `stats+=${0.1 + i * 0.08}`,
          );
        });

        releaseGsapPending();

        // Resplandor que sigue al puntero (solo con ratón).
        const glow = q('[data-hero="glow"]')[0];
        if (!glow || !window.matchMedia('(pointer: fine)').matches) return;
        const xTo = gsap.quickTo(glow, 'x', { duration: 1.2, ease: 'power3' });
        const yTo = gsap.quickTo(glow, 'y', { duration: 1.2, ease: 'power3' });
        const el = root.current!;
        const onMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          xTo((e.clientX - r.left - r.width / 2) * 0.15);
          yTo((e.clientY - r.top - r.height / 2) * 0.15);
        };
        el.addEventListener('pointermove', onMove);
        return () => el.removeEventListener('pointermove', onMove);
      });

      // Con movimiento reducido no se oculta nada, pero por si acaso:
      releaseGsapPending();
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative">
      {children}
    </div>
  );
}
