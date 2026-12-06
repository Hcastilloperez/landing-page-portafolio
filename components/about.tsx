import SectionHeader from '@/components/section-header';

/** Solo tecnologías que aparecen en los proyectos publicados. */
const stack = [
  { group: 'Frontend', items: ['React', 'Next.js', 'Vite', 'TypeScript', 'Tailwind'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'REST'] },
  { group: 'Datos', items: ['PostgreSQL', 'Prisma'] },
  { group: 'IA y pagos', items: ['AI SDK', 'Stripe', 'WhatsApp Business'] },
  { group: 'Infra', items: ['Proxmox', 'PM2', 'Cloudflare', 'Vercel'] },
];

const chain = [
  { name: 'Cloudflare', note: 'DNS · TLS' },
  { name: 'Nginx', note: 'proxy' },
  { name: 'PM2', note: 'procesos' },
  { name: 'Next.js', note: 'standalone' },
];

const specs = [
  ['Host', 'Proxmox VE · LXC'],
  ['Recursos', '1 vCPU · 512 MiB'],
  ['Runtime', 'Node.js 20 · pnpm'],
];

const deploySteps = [
  ['build', 'pnpm build local (standalone)'],
  ['pack', '.next/standalone + static + public'],
  ['scp', 'sube el paquete (~50 MB)'],
  ['pm2', 'reinicia y verifica'],
];

export default function About() {
  return (
    <section id="about" className="py-16 md:py-20 border-t border-ink/10" aria-labelledby="about-title">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeader
          id="about-title"
          index="03"
          label="Sobre mí"
          title="Ingeniero de sistemas. Del código al servidor."
        />

        <div className="grid lg:grid-cols-2 gap-4">
          <div className="reveal card p-6 md:p-7 flex flex-col">
            <div className="space-y-4 text-soft leading-relaxed">
              <p>
                Empecé en seguridad electrónica y consultoría, pero siempre me llamó el desarrollo de
                software. Hoy combino ambas cosas: plataformas que funcionan, que son seguras y que se
                ven bien.
              </p>
              <p>
                Trabajo de punta a punta: modelo los datos, escribo la API y la interfaz, y despliego y
                monitoreo en mi propia infraestructura. Así decido con información real cuando el
                producto crece.
              </p>
            </div>
            <p className="mt-6 border-l-2 border-signal pl-4 text-lg leading-snug tracking-tight text-ink">
              La buena arquitectura se siente. La mala se paga después.
            </p>

            <dl className="mt-auto pt-7 space-y-3">
              {stack.map((row) => (
                <div key={row.group} className="grid grid-cols-[5.5rem_1fr] gap-3 items-baseline">
                  <dt className="font-mono text-[11px] text-signal">{row.group}</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {row.items.map((item) => (
                      <span key={item} className="chip !text-ink/90">
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <section id="homelab" className="reveal card p-6 md:p-7 flex flex-col" aria-labelledby="homelab-title">
            <p className="font-mono text-[11px] text-soft mb-2">
              <span className="text-signal">homelab</span> / infraestructura propia
            </p>
            <h3 id="homelab-title" className="text-2xl font-semibold tracking-[-0.03em]">
              Esta página corre en mi propio servidor.
            </h3>
            <p className="mt-2 text-sm text-soft leading-relaxed">
              Un contenedor pequeño a propósito: me obliga a que el despliegue y el código sean eficientes.
            </p>

            <ol className="mt-5 flex flex-wrap items-center gap-1.5" aria-label="Ruta de una petición">
              {chain.map((node, i) => (
                <li key={node.name} className="flex items-center gap-1.5">
                  <span className="rounded-lg border border-ink/10 bg-paper px-3 py-1.5">
                    <span className="block text-sm font-medium leading-tight">{node.name}</span>
                    <span className="block font-mono text-[10px] text-soft">{node.note}</span>
                  </span>
                  {i < chain.length - 1 && (
                    <span className="text-signal font-mono text-xs" aria-hidden="true">
                      →
                    </span>
                  )}
                </li>
              ))}
            </ol>

            <dl className="mt-4 grid grid-cols-3 gap-2">
              {specs.map(([k, v]) => (
                <div key={k} className="rounded-lg border border-ink/10 px-3 py-2">
                  <dt className="font-mono text-[10px] text-soft uppercase">{k}</dt>
                  <dd className="text-xs mt-0.5">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 rounded-lg border border-ink/10 bg-paper overflow-hidden flex-1">
              <div className="px-4 py-2 border-b border-ink/10 font-mono text-[11px] text-soft">deploy.ps1</div>
              <div className="p-4 font-mono text-xs leading-relaxed">
                <p className="text-soft mb-2">
                  <span className="text-signal">$</span> .\deploy.ps1
                </p>
                <ul className="space-y-1.5">
                  {deploySteps.map(([step, text]) => (
                    <li key={step} className="flex gap-3">
                      <span className="text-signal w-9 shrink-0">{step}</span>
                      <span className="text-ink/90">{text}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[#4ade80]">✓ listo en ~15 s · antes ~10 min compilando en el servidor</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
