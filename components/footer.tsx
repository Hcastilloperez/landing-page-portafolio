import Link from 'next/link';
import { GitBranch, Mail } from 'lucide-react';
import { legalLinks, site } from '@/lib/site';

const socials = [
  { icon: GitBranch, href: 'https://github.com/Hcastilloperez', label: 'GitHub', external: true },
  { icon: Mail, href: `mailto:${site.email}`, label: 'Email', external: false },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-ink/10" role="contentinfo">
      <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-5">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="grid place-items-center w-8 h-8 rounded-full bg-signal text-paper font-mono text-xs font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-signal"
            aria-label={`${site.brand} — Inicio`}
          >
            hc
          </Link>
          <p className="font-mono text-[11px] text-soft">
            © {currentYear} {site.name}
          </p>
        </div>

        <nav aria-label="Legal" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
          {legalLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-block py-1 font-mono text-[11px] text-soft hover:text-signal transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-signal rounded-sm"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <ul className="flex gap-2" aria-label="Redes y contacto">
          {socials.map((social) => {
            const Icon = social.icon;
            return (
              <li key={social.label}>
                <a
                  href={social.href}
                  {...(social.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="grid place-items-center w-9 h-9 rounded-full border border-ink/15 text-soft hover:text-ink hover:border-ink/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                  aria-label={social.label}
                  title={social.label}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </footer>
  );
}
