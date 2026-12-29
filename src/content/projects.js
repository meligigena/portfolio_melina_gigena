import glowsideCover from '../assets/covers/glowside.jpg';
import glowsideCoverTall from '../assets/covers/glowside-tall.jpg';
import ivaCover from '../assets/covers/libros-iva.jpg';
import solCover from '../assets/covers/sol-fanara.jpg';
import invitationCover from '../assets/covers/invitacion.jpg';
import prettyOddCover from '../assets/covers/pretty-odd.jpg';
import prettyOddCoverTall from '../assets/covers/pretty-odd-tall.jpg';
import { invitation } from './invitationCaseStudy';
import { glowside } from './glowsideCaseStudy';
import { iva } from './ivaCaseStudy';
import { prettyOdd } from './prettyOddCaseStudy';
import { tickets } from './ticketsCaseStudy';

export const projectCategories = [
  { id: 'all', label: { es: 'Todos', en: 'All' } },
  { id: 'software', label: { es: 'Desarrollo de software', en: 'Software development' } },
  { id: 'data', label: { es: 'Análisis de datos', en: 'Data analysis' } },
];

export const projects = [
  {
    id: 'glowside',
    categories: ['software'],
    title: { es: 'Glowside — Turnos online y panel', en: 'Glowside — Online booking and admin panel' },
    category: { es: 'Plataforma web · MVP', en: 'Web platform · MVP' },
    status: { es: 'Demo disponible', en: 'Live demo' },
    description: { es: 'Sitio para una clínica estética con reserva de turnos online, pedidos de productos y un panel para gestionar agenda, horarios y contenido.', en: 'Website for an aesthetics clinic with online booking, product orders and a panel to manage the calendar, opening hours and content.' },
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'FullCalendar', 'Playwright'],
    aiAgent: glowside.aiAgent,
    url: glowside.demoURL,
    linkLabel: { es: 'Ver demo', en: 'View demo' },
    detailURL: glowside.detailPath,
    cover: glowsideCover,
    coverTall: glowsideCoverTall,
    coverAlt: { es: 'Portada de Glowside sobre fondo oliva: «Reservá tu turno» arriba, la agenda semanal con turnos en una notebook y, delante, la reserva en un celular.', en: 'Glowside cover on an olive background: “Reservá tu turno” (book your appointment) at the top, the weekly calendar full of appointments on a laptop and the booking on a phone in front.' },
    coverLabel: { es: 'Demo + panel admin', en: 'Demo + admin panel' },
  },
  {
    id: 'libros-iva',
    categories: ['software'],
    title: iva.title,
    category: { es: 'Automatización · Sistema web', en: 'Automation · Web system' },
    status: { es: 'En producción', en: 'In production' },
    description: { es: 'Sistema web y extensión de Chrome que recorren ARCA y cargan los comprobantes en el libro de IVA de cada cliente, sin tocar su formato. El trabajo del mes pasó de 26 horas a 47 minutos.', en: 'A web system and Chrome extension that walk through ARCA and load every invoice into each client’s VAT ledger without breaking its format. A month’s work went from 26 hours to 47 minutes.' },
    technologies: iva.technologies,
    aiAgent: iva.aiAgent,
    url: iva.demoURL,
    linkLabel: { es: 'Ver demo', en: 'View demo' },
    detailURL: iva.detailPath,
    cover: ivaCover,
    coverAlt: { es: 'Ilustración de un libro de IVA Ventas con facturas ficticias ya cargadas y verificadas.', en: 'Illustration of a sales VAT ledger with fictional invoices already loaded and checked.' },
    coverLabel: { es: 'Demo + extensión', en: 'Demo + extension' },
    metric: { es: '−97 % de tiempo', en: '−97% time spent' },
  },
  {
    id: 'tickets-ti',
    categories: ['data'],
    title: tickets.title,
    category: { es: 'Análisis de datos · BI', en: 'Data analysis · BI' },
    status: { es: 'Reportes interactivos', en: 'Interactive reports' },
    description: tickets.description,
    technologies: tickets.technologies,
    detailURL: tickets.detailPath,
    coverType: 'screens',
    coverAlt: tickets.coverAlt,
    coverLabel: { es: '2 reportes conectados', en: '2 connected reports' },
  },
  {
    id: 'sol-fanara',
    categories: ['software'],
    title: { es: 'Portfolio de Sol Fanara', en: 'Sol Fanara’s portfolio' },
    category: { es: 'Desarrollo web', en: 'Web development' },
    status: { es: 'Publicado', en: 'Live' },
    description: { es: 'Un portfolio web interactivo para presentar trabajos de diseño gráfico.', en: 'An interactive web portfolio to showcase graphic design work.' },
    technologies: ['React', 'Vite', 'JavaScript', 'GSAP/ScrollTrigger', 'Supabase', 'Vercel'],
    aiAgent: 'OpenAI Codex',
    url: 'https://solfanara.com',
    detailURL: '/proyectos/sol-fanara',
    cover: solCover,
    coverAlt: { es: 'Portada de Sol Fanara: la palabra Portfolio a pincel, en blanco, sobre un collage de sus trabajos a color.', en: 'Sol Fanara cover: the word Portfolio in white brush lettering over a color collage of Sol’s work.' },
  },
  {
    id: 'invitacion',
    categories: ['software'],
    title: invitation.title,
    category: { es: 'Invitación digital', en: 'Digital invitation' },
    status: { es: 'Demo disponible', en: 'Live demo' },
    description: invitation.description,
    technologies: invitation.technologies,
    aiAgent: invitation.aiAgent,
    url: invitation.demoURL,
    linkLabel: { es: 'Ver demo', en: 'View demo' },
    detailURL: invitation.detailPath,
    cover: invitationCover,
    coverAlt: { es: 'Portada de la invitación de XV Mía Jazmín: un celular con el sobre plateado entre dos bolas de disco.', en: 'Mía Jazmín quinceañera invitation cover: a phone showing the silver envelope between two disco balls.' },
    coverLabel: { es: 'Demo interactiva', en: 'Interactive demo' },
  },
  {
    id: 'pretty-odd',
    categories: ['software'],
    title: prettyOdd.title,
    category: { es: 'Tienda online', en: 'Online store' },
    status: { es: 'Publicado', en: 'Live' },
    description: prettyOdd.description,
    technologies: prettyOdd.technologies,
    aiAgent: prettyOdd.aiAgent,
    url: prettyOdd.url,
    linkLabel: { es: 'Ver tienda', en: 'Visit store' },
    detailURL: prettyOdd.detailPath,
    cover: prettyOddCover,
    coverTall: prettyOddCoverTall,
    coverAlt: { es: 'Portada de Pretty Odd sobre una textura gris de papel: el nombre de la marca, el catálogo de anillos en una ventana y el carrito en un celular.', en: 'Pretty Odd cover on a grey paper texture: the brand name, the ring catalog in a window and the cart on a phone.' },
    coverLabel: { es: 'Tienda + panel admin', en: 'Store + admin panel' },
  },
];

// Work in progress: shown only under its category filter, never in "All".
export const upcomingProjects = [];
