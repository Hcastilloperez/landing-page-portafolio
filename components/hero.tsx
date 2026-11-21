import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { projects, site } from '@/lib/site';
import HeroMotion from '@/components/hero-motion';

const stats = [
  { prefix: '', value: projects.length, unit: 'SaaS', label: 'en producción ahora mismo' },
  { prefix: '', value: 15, unit: 's', label: 'despliegue completo a mi servidor' },
  { prefix: '', value: 512, unit: 'MiB', label: 'de RAM sirven esta página' },
  { prefix: '<', value: 24, unit: 'h', label: 'para responder tu mensaje' },
];

function CircuitTrace() {
  return (
    <svg
      className="absolute right-0 top-0 h-full w-[60%] pointer-events-none hidden md:block opacity-40 [mask-image:linear-gradient(to_right,transparent,#000_45%)]"
      viewBox="0 0 800 600"
      fill="none"
      preserveAspectRatio="xMaxYMin slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="trace-fade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ff5b1f" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ff5b1f" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ff5b1f" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <g stroke="url(#trace-fade)" strokeWidth="1.25" strokeLinecap="square">
        <path data-trace d="M0 120 H260 L320 180 H560 L620 120 H800" />
        <path d="M120 260 H340 L400 320 H640 L700 260 H800" className="trace-run" />
        <path data-trace d="M0 420 H200 L260 360 H480 L540 420 H800" />
        <path data-trace d="M300 0 V70 L360 130 V240" />
        <path d="M600 600 V500 L660 440 V330" className="trace-run" />
      </g>
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-title">
      <HeroMotion>
        <div data-hero="glow" className="hero-glow absolute -inset-20 pointer-events-none" aria-hidden="true" />
        <div className="grid-bg absolute inset-0 pointer-events-none" aria-hidden="true" />
        <CircuitTrace />

        <div className="relative max-w-6xl mx-auto px-4 pt-28 md:pt-36 pb-14 md:pb-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-end">
            <div className="lg:col-span-7">
              <p
                data-gsap
                data-hero="badge"
                className="inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-panel/60 px-3 py-1 font-mono text-[11px] text-soft mb-6"
              >
                <span className="relative flex w-2 h-2" aria-hidden="true">
                  <span className="absolute inset-0 rounded-full bg-[#4ade80] opacity-60 motion-safe:animate-ping" />
                  <span className="relative w-2 h-2 rounded-full bg-[#4ade80]" />
                </span>
                Disponible para proyectos · {site.location}
              </p>

              {/* El h1 se anima solo con transform: siempre visible, es el LCP. */}
              <h1
                id="hero-title"
                className="text-[clamp(2.5rem,6vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
              >
                <span data-hero="line" className="inline-block">
                  Software que se queda
                </span>
                <br />
                <span data-hero="line" className="inline-block">
                  en{' '}
                  <span data-hero="accent" className="text-signal">
                    producción
                  </span>
                  <span data-hero="caret" className="caret ml-1" aria-hidden="true" />
                </span>
              </h1>

              <p data-gsap data-hero="copy" className="mt-6 max-w-xl text-lg text-soft leading-relaxed">
                Soy Héctor, ingeniero de sistemas y desarrollador full stack. Diseño, programo y opero mis
                propios SaaS —y construyo los tuyos— con el mismo cuidado.
              </p>

              <div data-hero="cta" className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a data-gsap href="#work" className="btn-editorial btn-editorial-accent !rounded-full">
                  Ver lo que he construido
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a data-gsap href="#contact" className="btn-editorial-text">
                  Cuéntame tu proyecto
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <dl className="lg:col-span-5 grid grid-cols-2 gap-3" aria-label="En cifras">
              {stats.map((s) => (
                <div key={s.label} data-gsap data-hero="stat" className="card p-4 md:p-5">
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="sr-only">
                      {s.prefix}
                      {s.value} {s.unit}
                    </span>
                    <p className="text-3xl md:text-4xl font-semibold tracking-[-0.04em] tabular-nums" aria-hidden="true">
                      {s.prefix}
                      <span data-count={s.value}>{s.value}</span>
                      <span className="text-signal text-lg md:text-xl ml-1 font-medium">{s.unit}</span>
                    </p>
                    <p className="mt-1.5 font-mono text-[11px] leading-snug text-soft" aria-hidden="true">
                      {s.label}
                    </p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </HeroMotion>
    </section>
  );
}
