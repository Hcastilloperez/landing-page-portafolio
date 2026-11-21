'use client';

import { ArrowRight, ArrowUpRight, Clock, Mail, MapPin, MessageCircle } from 'lucide-react';
import { useState, useCallback, type FormEvent } from 'react';
import { site, whatsappUrl } from '@/lib/site';
import SectionHeader from '@/components/section-header';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }, []);

  const handleSubmit = useCallback(
    async (e: FormEvent) => {
      e.preventDefault();
      setStatus('sending');
      setError('');

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || 'No se pudo enviar el mensaje.');
        }

        setStatus('sent');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 4000);
      } catch (err) {
        setStatus('error');
        setError(err instanceof Error ? err.message : 'Error al enviar. Intenta de nuevo.');
      }
    },
    [formData],
  );

  const inputClass =
    'w-full rounded-lg border border-ink/40 hover:border-ink/55 bg-paper px-3.5 py-2.5 text-ink placeholder-soft focus:outline-none focus:border-signal focus:ring-2 focus:ring-signal/25 transition-colors';
  const labelClass = 'block font-mono text-[11px] text-soft mb-1.5';

  const channels = [
    { icon: Mail, label: 'Correo', value: site.email, href: `mailto:${site.email}` },
    { icon: MessageCircle, label: 'WhatsApp', value: site.phone.display, href: whatsappUrl, external: true },
    { icon: MapPin, label: 'Ubicación', value: site.location },
    { icon: Clock, label: 'Respuesta', value: 'Menos de 24 h · LATAM / USA / EU' },
  ];

  return (
    <section id="contact" className="py-16 md:py-20 border-t border-ink/10" aria-labelledby="contact-title">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeader
          id="contact-title"
          index="04"
          label="Contacto"
          title={
            <>
              Hablemos<span className="text-signal">.</span>
            </>
          }
          intro="Cuéntame qué quieres construir y te respondo con una propuesta concreta."
        />

        <div className="grid lg:grid-cols-12 gap-4">
          <ul className="reveal lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-3 content-start">
            {channels.map((c) => {
              const Icon = c.icon;
              const body = (
                <>
                  <span
                    className="grid place-items-center w-10 h-10 shrink-0 rounded-lg border border-ink/10 bg-paper text-soft group-hover:text-signal transition-colors"
                    aria-hidden="true"
                  >
                    <Icon className="w-[18px] h-[18px]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[11px] text-soft">{c.label}</span>
                    <span className="block truncate">{c.value}</span>
                  </span>
                  {c.href && (
                    <ArrowUpRight
                      className="ml-auto w-4 h-4 shrink-0 text-soft group-hover:text-signal transition-colors"
                      aria-hidden="true"
                    />
                  )}
                </>
              );
              return (
                <li key={c.label}>
                  {c.href ? (
                    <a
                      href={c.href}
                      {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="group card flex items-center gap-4 p-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="group card flex items-center gap-4 p-4">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>

          <form
            onSubmit={handleSubmit}
            className="reveal lg:col-span-7 card p-6 md:p-7 space-y-5"
            aria-label="Formulario de contacto"
          >
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className={labelClass}>
                  Nombre
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Tu nombre"
                  required
                  autoComplete="name"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="email" className={labelClass}>
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="tu@email.com"
                  required
                  autoComplete="email"
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label htmlFor="message" className={labelClass}>
                Mensaje
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Cuéntame sobre tu proyecto..."
                required
                rows={5}
                className={`${inputClass} resize-none`}
              />
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="min-h-4">
                {status === 'error' && (
                  <p className="font-mono text-[11px] text-red-400" role="alert">
                    {error}
                  </p>
                )}
                {status === 'sent' && (
                  <p className="font-mono text-[11px] text-[#4ade80]" role="status">
                    ✓ ¡Mensaje enviado!
                  </p>
                )}
                {status !== 'sent' && status !== 'error' && (
                  <p className="font-mono text-[11px] text-soft">
                    Datos solo para responderte, según la{' '}
                    <a href="/privacidad" className="underline underline-offset-2 hover:text-signal">
                      política de privacidad
                    </a>
                    .
                  </p>
                )}
              </div>
              <button
                type="submit"
                disabled={status === 'sending' || status === 'sent'}
                className="btn-editorial btn-editorial-accent !rounded-full shrink-0 disabled:opacity-60 disabled:pointer-events-none"
              >
                {status === 'sending' ? 'Enviando...' : status === 'sent' ? '✓ Enviado' : 'Enviar mensaje'}
                {status !== 'sending' && status !== 'sent' && <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
