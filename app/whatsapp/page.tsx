import type { Metadata } from 'next';
import LegalPage from '@/components/legal-page';
import { site, whatsappUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Recordatorios por WhatsApp',
  description:
    'Cómo MediCitas y BarberControl usan WhatsApp Business: solo recordatorios de citas, con consentimiento previo y baja inmediata respondiendo BAJA.',
  alternates: { canonical: '/whatsapp' },
  openGraph: {
    title: 'Recordatorios por WhatsApp | Héctor Castillo',
    description: 'Consentimiento previo, solo mensajes de citas y baja inmediata.',
    url: `${site.url}/whatsapp`,
  },
  robots: { index: true, follow: true },
};

export default function WhatsAppPage() {
  return (
    <LegalPage
      title="Recordatorios por WhatsApp, con permiso"
      subtitle="MediCitas y BarberControl usan la plataforma de WhatsApp Business para recordar y confirmar citas. Solo escribo a clientes que dieron su consentimiento, y cualquiera puede salir de la lista cuando quiera."
    >
      <h2>1. Consentimiento previo</h2>
      <p>
        El cliente autoriza el contacto por WhatsApp al agendar su cita. Sin esa autorización no se
        envía ningún mensaje.
      </p>

      <h2>2. Solo mensajes de citas</h2>
      <p>
        Recordatorios, confirmaciones, reprogramaciones y cancelaciones. Sin publicidad, sin
        promociones y sin mensajes masivos.
      </p>

      <h2>3. Baja inmediata</h2>
      <p>
        Responde <strong>BAJA</strong> (o STOP) y los envíos se detienen de inmediato. La baja se
        aplica al número desde el que escribes, queda registrada y se respeta en todos los envíos
        posteriores. No hay formularios ni llamadas. También puedes escribir a{' '}
        <a href={`mailto:${site.email}?subject=Baja%20de%20mensajes%20WhatsApp`}>{site.email}</a> o
        directamente al <a href={whatsappUrl}>WhatsApp {site.phone.display}</a>.
      </p>

      <h2 lang="en">For Meta App Review</h2>
      <ol lang="en">
        <li>
          We use the WhatsApp Business Platform only to send appointment reminders and confirmations
          to clients who gave prior opt-in consent when booking.
        </li>
        <li>
          Clients can opt out at any time by replying BAJA or STOP; we record the request and send no
          further messages to that number.
        </li>
      </ol>

      <p>
        Más detalle en la <a href="/privacidad">política de privacidad</a> y en la página de{' '}
        <a href="/eliminacion-de-datos">eliminación de datos</a>.
      </p>
    </LegalPage>
  );
}
