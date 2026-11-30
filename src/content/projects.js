import solCover from '../assets/sol-fanara.webp';
import { invitation } from './invitationCaseStudy';
import { glowside } from './glowsideCaseStudy';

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
    url: glowside.demoURL,
    linkLabel: { es: 'Ver demo', en: 'View demo' },
    detailURL: glowside.detailPath,
    cover: glowside.cover,
    coverAlt: { es: 'Captura real de la demo de Glowside: fondo oliva, frase principal en tipografía serif y foto de la doctora en un marco de arco.', en: 'Real screenshot of the Glowside demo: olive background, serif headline and the doctor’s photo in an arched frame.' },
    coverLabel: { es: 'Demo + panel admin', en: 'Demo + admin panel' },
    coverClass: 'glowside-demo-cover',
    coverWidth: 2880,
    coverHeight: 1800,
  },
  {
    id: 'sol-fanara',
    categories: ['software'],
    title: { es: 'Portfolio de Sol Fanara', en: 'Sol Fanara’s portfolio' },
    category: { es: 'Desarrollo web', en: 'Web development' },
    status: { es: 'Publicado', en: 'Live' },
    description: { es: 'Un portfolio web interactivo para presentar trabajos de diseño gráfico.', en: 'An interactive web portfolio to showcase graphic design work.' },
    contribution: { es: 'Frontend responsive y panel de administración con Supabase Database, Auth y Storage, operaciones CRUD y políticas RLS. Despliegue en Vercel.', en: 'Responsive frontend and admin panel with Supabase Database, Auth and Storage, CRUD operations and RLS policies. Deployed on Vercel.' },
    technologies: ['React', 'Vite', 'JavaScript', 'GSAP/ScrollTrigger', 'Supabase', 'Vercel'],
    url: 'https://solfanara.com',
    detailURL: '/proyectos/sol-fanara',
    cover: solCover,
    coverAlt: { es: 'Captura real del inicio de Sol Fanara: título Portfolio sobre fondo blanco.', en: 'Real screenshot of Sol Fanara’s home page: the word Portfolio on a white background.' },
  },
  {
    id: 'invitacion',
    categories: ['software'],
    title: invitation.title,
    category: { es: 'Invitación digital', en: 'Digital invitation' },
    status: { es: 'Demo disponible', en: 'Live demo' },
    description: invitation.description,
    technologies: invitation.technologies,
    url: invitation.demoURL,
    linkLabel: { es: 'Ver demo', en: 'View demo' },
    detailURL: invitation.detailPath,
    cover: invitation.cover,
    coverAlt: { es: 'Captura real de la demo de XV Mía Jazmín: sobre plateado y esferas de disco sobre fondo negro.', en: 'Real screenshot of the Mía Jazmín quinceañera demo: silver envelope and disco balls on a black background.' },
    coverLabel: { es: 'Demo interactiva', en: 'Interactive demo' },
    coverClass: 'invitation-demo-cover',
    coverWidth: 1440,
    coverHeight: 900,
  },
  {
    id: 'academicos',
    categories: ['software'],
    title: { es: 'Sistemas académicos con C# y SQL Server', en: 'Academic systems with C# and SQL Server' },
    category: { es: 'Proyecto académico · UTN', en: 'Academic project · UTN' },
    status: { es: 'Académico', en: 'Academic' },
    description: { es: 'Aplicaciones conectadas a bases de datos relacionales, desarrolladas durante la carrera.', en: 'Applications connected to relational databases, built during my degree.' },
    contribution: { es: 'Programación orientada a objetos, principios SOLID, arquitectura en capas y operaciones CRUD sobre SQL Server.', en: 'Object-oriented programming, SOLID principles, layered architecture and CRUD operations on SQL Server.' },
    technologies: ['C#', 'SQL Server', { es: 'POO', en: 'OOP' }, 'SOLID', { es: 'Arquitectura en capas', en: 'Layered architecture' }],
    coverType: 'code',
    coverLabel: { es: 'Arquitectura en capas', en: 'Layered architecture' },
    note: { es: 'Código de uso académico, sin demo pública.', en: 'Academic code, no public demo.' },
  },
];

// Work in progress: shown only under its category filter, never in "All".
export const upcomingProjects = [
  {
    id: 'power-bi',
    categories: ['data'],
    upcoming: true,
    title: { es: 'Dashboard en Power BI', en: 'Power BI dashboard' },
    category: { es: 'Análisis de datos · BI', en: 'Data analysis · BI' },
    status: { es: 'En proceso', en: 'In progress' },
    description: { es: 'Mi primer tablero de Power BI, mientras completo el curso de Power BI Desktop: modelado de datos, Power Query, medidas en DAX y visualizaciones para la toma de decisiones.', en: 'My first Power BI dashboard, built while I finish the Power BI Desktop course: data modeling, Power Query, DAX measures and visuals that support decisions.' },
    technologies: ['Power BI', 'Power Query', 'DAX', 'ETL', 'Excel'],
    coverType: 'chart',
    coverLabel: { es: 'Próximamente', en: 'Coming soon' },
    note: { es: 'Lo voy a publicar acá cuando esté terminado.', en: 'I’ll publish it here once it’s finished.' },
  },
];
