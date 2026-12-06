import type { ReactNode } from 'react';

type SectionHeaderProps = {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
};

/** Encabezado compacto: etiqueta + título a la izquierda, intro (o acciones) a la derecha. */
export default function SectionHeader({ id, index, label, title, intro, children }: SectionHeaderProps) {
  return (
    <div className="reveal flex flex-col md:flex-row md:items-end md:justify-between gap-4 md:gap-10 mb-8 md:mb-10">
      <div className="max-w-2xl">
        <p className="flex items-center gap-2 font-mono text-xs text-soft mb-3">
          <span className="text-signal">{index}</span>
          <span className="uppercase tracking-[0.08em]">{label}</span>
        </p>
        <h2 id={id} className="text-3xl md:text-[2.75rem] font-semibold tracking-[-0.035em] leading-[1.05]">
          {title}
        </h2>
      </div>
      {intro && <p className="md:max-w-sm text-soft leading-relaxed md:text-right">{intro}</p>}
      {children}
    </div>
  );
}
