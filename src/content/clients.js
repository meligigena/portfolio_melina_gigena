import { CLIENTS_PATH } from '../site';
import { projects } from './projects';

export const clientsHero = {
  name: 'Melina Gigena',
  title: { es: 'Webs y sistemas a tu medida', en: 'Websites and systems built for you' },
  description: {
    es: 'Diseño y desarrollo sitios web, turnos online y automatizaciones que te ahorran trabajo manual.',
    en: 'I design and build websites, online booking and automations that save you manual work.',
  },
};

export const whatsappMessage = {
  es: 'Hola Melina, vi tu portfolio y quiero consultarte por un proyecto.',
  en: 'Hi Melina, I saw your portfolio and would like to ask you about a project.',
};

// What each project does for the person who uses it. Everything else comes from content/projects.js.
const clientCopy = {
  glowside: {
    title: { es: 'Turnos online para una clínica estética', en: 'Online booking for an aesthetics clinic' },
    description: { es: 'Los pacientes reservan solos, a cualquier hora, y la clínica maneja la agenda, los horarios y el contenido desde su propio panel.', en: 'Patients book on their own at any time, and the clinic runs its calendar, opening hours and content from its own panel.' },
  },
  'libros-iva': {
    title: { es: 'Libros de IVA automáticos', en: 'Automated VAT ledgers' },
    result: { before: '26 h', after: '47 min', fromMinutes: 1560, toMinutes: 47 },
    resultLabel: { es: 'de trabajo por mes, en un estudio contable.', en: 'of work a month, at an accounting firm.' },
    resultSpoken: { es: 'De 26 horas a 47 minutos', en: 'From 26 hours to 47 minutes' },
    description: { es: 'Una extensión trae los comprobantes desde ARCA y el sistema los carga en el libro de cada cliente, sin tocar su formato.', en: 'An extension brings the invoices from ARCA and the system loads them into each client’s ledger without breaking its format.' },
  },
  'sol-fanara': {
    title: { es: 'Portfolio de una diseñadora', en: 'A designer’s portfolio' },
    description: { es: 'Un sitio con animaciones para mostrar sus trabajos de diseño gráfico, que Sol actualiza desde un panel privado sin tocar código.', en: 'An animated site to show graphic design work, which Sol updates from a private panel without touching code.' },
  },
  invitacion: {
    title: { es: 'Invitación digital para un XV', en: 'Digital invitation for a quinceañera' },
    description: { es: 'Los invitados confirman asistencia desde el celular y los datos llegan ordenados a una planilla, listos para organizar la fiesta.', en: 'Guests RSVP from their phones and the details land neatly in a spreadsheet, ready to plan the party.' },
  },
  'pretty-odd': {
    title: { es: 'Tienda online de accesorios', en: 'Online accessories store' },
    description: { es: 'Cada persona arma su pedido sola en el carrito y llega por WhatsApp ya escrito. Artículos, precios y promociones se manejan desde un panel propio.', en: 'Customers build their own order in the cart and it arrives on WhatsApp already written. Items, prices and offers are managed from a private panel.' },
  },
};

export const clientProjects = projects
  .filter((project) => project.categories.includes('software'))
  .map((project) => ({ ...project, ...clientCopy[project.id], detailURL: `${CLIENTS_PATH}${project.detailURL}` }));
