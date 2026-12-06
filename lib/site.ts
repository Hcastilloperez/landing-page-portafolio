/**
 * Datos públicos del sitio en un único lugar.
 * Cualquier cambio de contacto debe hacerse aquí.
 */
export const site = {
  name: 'Héctor Rafael Castillo Pérez',
  brand: 'Héctor Castillo',
  role: 'Ingeniero de Sistemas · Full Stack Developer',
  city: 'Barranquilla',
  country: 'Colombia',
  location: 'Barranquilla, Colombia',
  email: 'contacto@hectorcastillo.net',
  phone: {
    display: '+57 318 159 9454',
    tel: '+573181599454',
    whatsapp: '573181599454',
  },
  url: 'https://hectorcastillo.net',
  updated: '8 de noviembre de 2026',
} as const

export const whatsappUrl = `https://wa.me/${site.phone.whatsapp}`

/** Proyectos publicados: fuente única para el bento de Trabajo y las cifras del hero. */
export type Project = {
  index: string;
  name: string;
  category: string;
  summary: string;
  points: string[];
  stack: string[];
  href: string;
  image?: string;
};

export const projects: Project[] = [
  {
    index: '01',
    name: 'MediCitas',
    category: 'SaaS · Healthtech',
    summary:
      'Agenda médica en línea para profesionales de la salud independientes. Cada consultorio tiene su página pública y sus propios datos, aislados del resto.',
    points: [
      'Reservas 24/7 desde una página pública por consultorio',
      'Historia clínica digital, exámenes y formulaciones',
      'Recordatorios por WhatsApp solo con consentimiento del paciente',
      'Arquitectura multi-tenant con cifrado de extremo a extremo',
    ],
    stack: ['React', 'Vite', 'Express', 'PostgreSQL', 'Prisma', 'Tailwind'],
    href: 'https://medicitas.hectorcastillo.net/',
  },
  {
    index: '02',
    name: 'BarberControl',
    category: 'SaaS · Barberías',
    summary: 'Clientes, barberos, reservas y KPIs en un solo panel para el día a día del negocio.',
    points: [
      'Agenda de reservas por barbero',
      'Base de clientes e historial de visitas',
      'KPIs de la operación en tiempo real',
      'Cobros con Stripe',
    ],
    stack: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    href: 'https://barbercontrol.hectorcastillo.net/',
    image: '/barber-control.png',
  },
  {
    index: '03',
    name: 'Soter',
    category: 'Enterprise · Seguridad',
    summary: 'Análisis de riesgos empresariales con un agente de IA integrado que ayuda a interpretarlos.',
    points: [
      'Análisis y seguimiento de riesgos',
      'Agente de IA integrado al flujo de trabajo',
      'Pensada para equipos de seguridad corporativa',
    ],
    stack: ['Next.js', 'AI SDK', 'PostgreSQL', 'TypeScript'],
    href: 'https://soter.hectorcastillo.net',
    image: '/soter.png',
  },
];

export const legalLinks = [
  { href: '/privacidad', label: 'Privacidad' },
  { href: '/terminos', label: 'Términos' },
  { href: '/eliminacion-de-datos', label: 'Eliminación de datos' },
  { href: '/whatsapp', label: 'WhatsApp' },
] as const
