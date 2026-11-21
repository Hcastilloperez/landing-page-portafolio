'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const navItems = [
  { label: 'Trabajo', id: 'work' },
  { label: 'Servicios', id: 'services' },
  { label: 'Sobre mí', id: 'about' },
  { label: 'Contacto', id: 'contact' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  // Scroll-spy: marca la sección que ocupa la franja central del viewport.
  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => observer.observe(s));

    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      if (window.scrollY < 200) setActive(null);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const close = () => setIsOpen(false);

  return (
    <header
      className="fixed top-3 md:top-4 inset-x-0 z-50 px-3"
      onKeyDown={(e) => e.key === 'Escape' && close()}
    >
      <nav
        aria-label="Navegación principal"
        className={`mx-auto max-w-3xl flex items-center justify-between gap-3 rounded-full border pl-2 pr-1.5 py-1.5 backdrop-blur-md transition-colors duration-300 ${
          scrolled || isOpen ? 'bg-panel/85 border-ink/15 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.8)]' : 'bg-paper/40 border-ink/10'
        }`}
      >
        <a
          href="#"
          className="flex items-center gap-2.5 font-mono text-sm rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-signal"
          aria-label="Héctor Castillo — Inicio"
        >
          <span className="grid place-items-center w-8 h-8 rounded-full bg-signal text-paper text-xs font-medium" aria-hidden="true">
            hc
          </span>
          <span className="hidden lg:inline text-soft">hector.castillo</span>
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`block rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-signal ${
                    isActive ? 'bg-ink/10 text-ink' : 'text-soft hover:text-ink'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1">
          <a href="#contact" className="btn-editorial btn-editorial-accent !rounded-full !py-2 !px-4 !text-xs">
            Hablemos
          </a>
          <button
            onClick={() => setIsOpen((v) => !v)}
            className="md:hidden grid place-items-center w-9 h-9 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-signal"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {isOpen && (
        <div
          id="mobile-menu"
          className="rise md:hidden mx-auto max-w-3xl mt-2 rounded-2xl border border-ink/15 bg-panel/95 backdrop-blur-md p-2"
        >
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={close}
                  className="block rounded-xl px-4 py-3 text-lg hover:bg-ink/5 hover:text-signal transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
