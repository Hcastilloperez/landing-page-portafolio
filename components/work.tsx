'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { ArrowUpRight, Plus, X } from 'lucide-react';
import SectionHeader from '@/components/section-header';
import { projects, type Project } from '@/lib/site';
import { gsap, ScrollTrigger, useGSAP, releaseGsapPending, MOTION_OK } from '@/lib/gsap';

const host = (href: string) => href.replace(/^https?:\/\//, '').replace(/\/$/, '');

function Screen({ project, featured }: { project: Project; featured: boolean }) {
  return (
    <div className="relative h-full min-h-40 overflow-hidden rounded-t-lg border border-b-0 border-ink/10 bg-paper">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-ink/10">
        <span className="flex gap-1" aria-hidden="true">
          <i className="w-2 h-2 rounded-full bg-ink/15" />
          <i className="w-2 h-2 rounded-full bg-ink/15" />
          <i className="w-2 h-2 rounded-full bg-ink/15" />
        </span>
        <span className="truncate font-mono text-[10px] text-soft" aria-hidden="true">
          {host(project.href)}
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-0 top-[33px] overflow-hidden">
        <div data-parallax className="absolute inset-0 scale-[1.08]">
        {project.image ? (
          <Image
            src={project.image}
            alt={`Captura de ${project.name}`}
            fill
            sizes={featured ? '(min-width: 1024px) 720px, 100vw' : '(min-width: 1024px) 380px, 100vw'}
            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <MediCitasScreen />
        )}
        </div>
      </div>
    </div>
  );
}

/** Interfaz de MediCitas dibujada en código: no hay captura real aún. */
function MediCitasScreen() {
  const hours = ['08:00', '09:00', '10:00', '11:00'];
  const appts = [
    { row: 0, top: 6, h: 38, label: 'Consulta general', who: 'Paciente A', hot: true },
    { row: 0, top: 54, h: 30, label: 'Control', who: 'Paciente B', hot: false },
    { row: 1, top: 22, h: 52, label: 'Primera vez', who: 'Paciente C', hot: false },
    { row: 2, top: 4, h: 34, label: 'Seguimiento', who: 'Paciente D', hot: false },
  ];
  return (
    <div
      className="absolute inset-0 grid grid-cols-[26%_1fr] text-ink text-[11px]"
      role="img"
      aria-label="Vista de la agenda de MediCitas"
    >
      <div className="border-r border-ink/10 p-3 md:p-4 flex flex-col gap-1.5">
        <p className="font-mono text-[10px] text-soft uppercase mb-1">Consultorio</p>
        {['Agenda', 'Pacientes', 'Historias', 'Recordatorios', 'Ajustes'].map((item, i) => (
          <div key={item} className={`rounded px-2.5 py-1.5 truncate ${i === 0 ? 'bg-signal/15 text-signal' : 'text-soft'}`}>
            {item}
          </div>
        ))}
      </div>

      <div className="p-3 md:p-4 flex flex-col gap-3 min-w-0">
        <div className="flex items-end justify-between">
          <p className="text-sm font-medium">Martes 4</p>
          <div className="flex gap-1.5 font-mono text-[10px] text-soft">
            <span className="border border-ink/15 rounded px-1.5 py-0.5">Día</span>
            <span className="border border-ink/15 rounded px-1.5 py-0.5 text-ink bg-ink/[0.06]">Semana</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[
            ['Hoy', '8'],
            ['Libres', '3'],
            ['Nuevos', '+2'],
          ].map(([k, v]) => (
            <div key={k} className="rounded border border-ink/10 px-2.5 py-1.5">
              <p className="font-mono text-[9px] text-soft uppercase">{k}</p>
              <p className="text-base font-semibold leading-tight">{v}</p>
            </div>
          ))}
        </div>

        <div className="relative flex-1 min-h-0 border-t border-ink/10">
          {hours.map((h, i) => (
            <div key={h} className="absolute inset-x-0 flex items-start" style={{ top: `${i * 25}%`, height: '25%' }}>
              <span className="font-mono text-[9px] text-soft w-9 shrink-0 -mt-1.5">{h}</span>
              <div className="flex-1 border-t border-ink/10 h-full relative">
                {appts
                  .filter((a) => a.row === i)
                  .map((a) => (
                    <div
                      key={a.who}
                      className={`absolute left-1 right-[8%] rounded px-2 py-1 overflow-hidden border ${
                        a.hot ? 'bg-signal/20 border-signal/50' : 'bg-ink/[0.05] border-ink/15'
                      }`}
                      style={{ top: `${a.top}%`, height: `${a.h}%` }}
                    >
                      <p className="truncate leading-tight">{a.label}</p>
                      <p className="truncate text-soft text-[10px]">{a.who}</p>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function trackPointer(e: PointerEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

const TILT = 4; // grados máximos de inclinación

export default function Work() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(sectionRef);
        const cards = q<HTMLElement>('[data-bento]');

        // Entrada: las tarjetas que entran juntas al viewport se animan en cascada.
        gsap.set(cards, { autoAlpha: 0, y: 48, scale: 0.97 });
        ScrollTrigger.batch(cards, {
          start: 'top 88%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.9,
              ease: 'power3.out',
              stagger: 0.12,
              overwrite: 'auto',
            }),
        });

        // Parallax de la captura dentro de su marco mientras se hace scroll.
        q<HTMLElement>('[data-parallax]').forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -4 },
            {
              yPercent: 4,
              ease: 'none',
              scrollTrigger: { trigger: el.closest('[data-bento]'), start: 'top bottom', end: 'bottom top', scrub: 0.6 },
            },
          );
        });

        releaseGsapPending();

        // Inclinación 3D siguiendo el puntero (solo con ratón).
        if (!window.matchMedia('(pointer: fine)').matches) return;
        const cleanups = cards.map((card) => {
          gsap.set(card, { transformPerspective: 1000 });
          const rotX = gsap.quickTo(card, 'rotationX', { duration: 0.5, ease: 'power3' });
          const rotY = gsap.quickTo(card, 'rotationY', { duration: 0.5, ease: 'power3' });
          const onMove = (e: globalThis.PointerEvent) => {
            const r = card.getBoundingClientRect();
            rotY(((e.clientX - r.left) / r.width - 0.5) * TILT * 2);
            rotX(-((e.clientY - r.top) / r.height - 0.5) * TILT * 2);
          };
          const onLeave = () => {
            rotX(0);
            rotY(0);
          };
          card.addEventListener('pointermove', onMove);
          card.addEventListener('pointerleave', onLeave);
          return () => {
            card.removeEventListener('pointermove', onMove);
            card.removeEventListener('pointerleave', onLeave);
          };
        });
        return () => cleanups.forEach((fn) => fn());
      });

      releaseGsapPending();
      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Project | null>(null);

  const triggerRef = useRef<HTMLElement | null>(null);

  // Se abre tras renderizar el contenido para que el foco caiga en el botón Cerrar.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (selected && dialog && !dialog.open) dialog.showModal();
  }, [selected]);

  const openDetail = (project: Project, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setSelected(project);
  };

  return (
    <section ref={sectionRef} id="work" className="py-16 md:py-20" aria-labelledby="work-title">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeader
          id="work-title"
          index="01"
          label="Trabajo"
          title="Tres productos, todos en línea ahora mismo."
          intro="Los diseñé, los construí y los opero yo. Puedes abrirlos y probarlos."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[minmax(19rem,auto)] gap-4">
          {projects.map((project, i) => {
            const featured = i === 0;
            return (
              <article
                key={project.name}
                onPointerMove={trackPointer}
                data-gsap
                data-bento
                data-tilt
                className={`group card spotlight flex flex-col overflow-hidden ${
                  featured ? 'md:col-span-2 lg:row-span-2' : ''
                }`}
                aria-labelledby={`project-${project.index}`}
              >
                <div className={`p-5 ${featured ? 'md:p-7' : ''}`}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-soft mb-2">
                        <span className="text-signal">{project.index}</span> / {project.category}
                      </p>
                      <h3
                        id={`project-${project.index}`}
                        className={`font-semibold tracking-[-0.035em] ${featured ? 'text-3xl md:text-4xl' : 'text-2xl'}`}
                      >
                        {project.name}
                      </h3>
                    </div>
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 grid place-items-center w-9 h-9 rounded-full border border-ink/15 text-soft hover:text-paper hover:bg-signal hover:border-signal transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                      aria-label={`Abrir ${project.name} (se abre en nueva pestaña)`}
                    >
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>

                  <p className={`mt-3 text-soft leading-relaxed ${featured ? 'max-w-xl' : 'text-sm'}`}>
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-1.5">
                    {(featured ? project.stack : project.stack.slice(0, 3)).map((tech) => (
                      <span key={tech} className="chip">
                        {tech}
                      </span>
                    ))}
                    <button
                      type="button"
                      onClick={(e) => openDetail(project, e.currentTarget)}
                      aria-label={`Ver detalles de ${project.name}`}
                      className="chip !py-1 !text-ink hover:!border-signal hover:!text-signal transition-colors gap-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                      aria-haspopup="dialog"
                    >
                      <Plus className="w-3 h-3" aria-hidden="true" />
                      Detalles
                    </button>
                  </div>
                </div>

                <div
                  className={`mt-auto px-5 ${featured ? 'md:px-7 h-56 sm:h-72 lg:h-auto lg:flex-1' : 'h-44 lg:h-auto lg:flex-1 lg:min-h-36'}`}
                >
                  <Screen project={project} featured={featured} />
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="sheet"
        aria-labelledby="project-dialog-title"
        onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
        onClose={() => {
          setSelected(null);
          triggerRef.current?.focus();
        }}
      >
        {selected && (
          <div className="p-6 md:p-8">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="font-mono text-[11px] text-soft mb-2">
                  <span className="text-signal">{selected.index}</span> / {selected.category}
                </p>
                <h3 id="project-dialog-title" className="text-3xl font-semibold tracking-[-0.035em]">
                  {selected.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                autoFocus
                className="grid place-items-center w-9 h-9 rounded-full border border-ink/15 hover:bg-ink/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                aria-label="Cerrar"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <p className="text-soft leading-relaxed mb-5">{selected.summary}</p>

            <ul className="space-y-2.5 mb-6 text-sm">
              {selected.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-[0.6em] w-3 h-px bg-signal shrink-0" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <ul className="flex flex-wrap gap-1.5 mb-7" aria-label={`Tecnologías de ${selected.name}`}>
              {selected.stack.map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>

            <a
              href={selected.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-editorial btn-editorial-accent !rounded-full"
            >
              Abrir {selected.name}
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        )}
      </dialog>
    </section>
  );
}
