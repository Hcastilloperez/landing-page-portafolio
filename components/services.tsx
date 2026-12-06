'use client';

import { useState, type KeyboardEvent } from 'react';
import { Bot, Code2, Layers, Rocket, ShieldCheck, Workflow } from 'lucide-react';
import SectionHeader from '@/components/section-header';

const services = [
  { icon: Code2, title: 'Software a medida', description: 'Apps web, plataformas internas y APIs que se puedan mantener dentro de tres años.' },
  { icon: Layers, title: 'SaaS multi-tenant', description: 'Varios clientes sobre una misma base: aislamiento de datos, planes y cobros.' },
  { icon: Bot, title: 'Agentes de IA', description: 'Chatbots y agentes conectados a tu negocio para atender, consultar y automatizar.' },
  { icon: Workflow, title: 'Automatización', description: 'Flujos que reemplazan el trabajo repetitivo en ventas, operación y soporte.' },
  { icon: Rocket, title: 'Sitios y e-commerce', description: 'Landings y tiendas rápidas, indexables y orientadas a convertir.' },
  { icon: ShieldCheck, title: 'Seguridad', description: 'Auditorías, hardening y políticas para proteger tu plataforma y tus datos.' },
];

const phases = [
  { title: 'Discovery', description: 'Entiendo tu negocio y definimos qué se mide desde el día uno.' },
  { title: 'Diseño', description: 'Arquitectura y UX para escalar. Prototipos antes del código.' },
  { title: 'Ingeniería', description: 'Ciclos cortos con revisión de código, pruebas y despliegue continuo.' },
  { title: 'Lanzamiento', description: 'Deploy con monitoreo, logs y acompañamiento las primeras 24 h.' },
  { title: 'Iteración', description: 'Medimos contra los objetivos y mejoramos en ciclos cortos.' },
];

const tabs = [
  { id: 'what', label: 'Qué hago' },
  { id: 'how', label: 'Cómo trabajo' },
] as const;

type TabId = (typeof tabs)[number]['id'];

export default function Services() {
  const [tab, setTab] = useState<TabId>('what');

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = tabs.findIndex((t) => t.id === tab);
    const map: Record<string, number> = {
      ArrowRight: (i + 1) % tabs.length,
      ArrowLeft: (i - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!(e.key in map)) return;
    e.preventDefault();
    const next = tabs[map[e.key]].id;
    setTab(next);
    document.getElementById(`tab-${next}`)?.focus();
  };

  return (
    <section id="services" className="py-16 md:py-20 border-t border-ink/10" aria-labelledby="services-title">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeader id="services-title" index="02" label="Servicios" title="Qué puedo construir contigo.">
          <div
            role="tablist"
            aria-label="Servicios y proceso"
            onKeyDown={onKeyDown}
            className="inline-flex self-start md:self-auto rounded-full border border-ink/15 bg-panel p-1"
          >
            {tabs.map((t) => {
              const selected = tab === t.id;
              return (
                <button
                  key={t.id}
                  id={`tab-${t.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`panel-${t.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setTab(t.id)}
                  className={`rounded-full px-4 py-2 font-mono text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-signal ${
                    selected ? 'bg-ink text-paper' : 'text-soft hover:text-ink'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </SectionHeader>

        <div id="panel-what" role="tabpanel" tabIndex={0} aria-labelledby="tab-what" hidden={tab !== 'what'} className="rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-signal">
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <li key={service.title} className="rise group card p-5 flex gap-4">
                  <span
                    className="grid place-items-center w-10 h-10 shrink-0 rounded-lg border border-ink/10 bg-paper text-soft group-hover:text-signal group-hover:border-signal/40 transition-colors"
                    aria-hidden="true"
                  >
                    <Icon className="w-[18px] h-[18px]" />
                  </span>
                  <div>
                    <h3 className="font-medium tracking-tight">{service.title}</h3>
                    <p className="mt-1 text-sm text-soft leading-relaxed">{service.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div id="panel-how" role="tabpanel" tabIndex={0} aria-labelledby="tab-how" hidden={tab !== 'how'} className="rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-signal">
          <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {phases.map((phase, i) => (
              <li key={phase.title} className="rise card p-5" style={{ '--d': `${i * 0.05}s` } as React.CSSProperties}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs text-signal">{String(i + 1).padStart(2, '0')}</span>
                  <span className="flex-1 h-px bg-gradient-to-r from-signal/60 to-transparent" aria-hidden="true" />
                </div>
                <h3 className="font-medium tracking-tight">{phase.title}</h3>
                <p className="mt-1 text-sm text-soft leading-relaxed">{phase.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
