import home from '../assets/projects/sol/home.jpg';
import works from '../assets/projects/sol/works.jpg';
import stories from '../assets/projects/sol/aqualand-18.jpg';
import catalogs from '../assets/projects/sol/aqualand-62.jpg';
import editions from '../assets/projects/sol/tardeo-top.jpg';
import adminLogin from '../assets/projects/sol/admin-login.jpg';
import mobileHome from '../assets/projects/sol/m-home.jpg';
import mobileClient from '../assets/projects/sol/m-client-20.jpg';

export const sol = {
  title: { es: 'Portfolio de Sol Fanara — Diseño gráfico con panel propio', en: 'Sol Fanara’s portfolio — Graphic design with its own CMS' },
  description: { es: 'Portfolio web para una diseñadora gráfica: casos por cliente con formatos multimedia animados y un panel privado para actualizar todo sin tocar código.', en: 'Web portfolio for a graphic designer: per-client case studies with animated media formats and a private panel to update everything without touching code.' },
  url: 'https://solfanara.com',
  detailPath: '/proyectos/sol-fanara',
  technologies: ['React 19', 'React Router', 'Vite', 'GSAP/ScrollTrigger', 'Supabase', 'PostgreSQL + RLS', 'Vercel'],
};

const desktop = { width: 2880, height: 1800, pixelRatio: 2 };
const phone = { width: 780, height: 1688, pixelRatio: 2 };
const shot = (src, title, alt, caption, size = desktop) => ({ src, title, alt, caption, ...size });

export const solCaptures = {
  home: shot(home, { es: 'Inicio de solfanara.com', en: 'solfanara.com home' }, { es: 'Inicio del portfolio de Sol Fanara: navegación bordó y la palabra Portfolio en tipografía pincel.', en: 'Home of Sol Fanara’s portfolio: burgundy navigation and the word Portfolio in a brush typeface.' }, { es: 'Portada: la tipografía espera a cargar antes de animarse para que no cambie a mitad de la entrada.', en: 'Cover: the typeface finishes loading before it animates, so it never swaps mid-entrance.' }),
  works: shot(works, { es: 'Mis trabajos', en: 'My work' }, { es: 'Sección Mis trabajos con tarjetas de clientes sobre fondo negro y contador de posición.', en: 'My work section with client cards on a black background and a position counter.' }, { es: 'En escritorio, el scroll vertical desplaza las tarjetas en horizontal.', en: 'On desktop, vertical scrolling moves the cards horizontally.' }),
  adminLogin: shot(adminLogin, { es: 'Acceso al panel', en: 'Panel sign-in' }, { es: 'Pantalla de acceso al panel de administración del portfolio, con email y contraseña.', en: 'Sign-in screen for the portfolio’s admin panel, with email and password.' }, { es: 'El acceso exige una sesión de Supabase y pertenecer a la lista de administradoras.', en: 'Access requires a Supabase session and membership in the admin list.' }),
};

export const solFormats = [
  { id: 'stories', label: 'Stories', icon: 'layers', tool: { es: 'Formato multimedia', en: 'Media format' }, title: { es: 'Stories dentro de un teléfono', en: 'Stories inside a phone' }, description: { es: 'El teléfono queda fijo y el scroll recorre la secuencia de piezas. Los videos arrancan en silencio y solo suena uno a la vez.', en: 'The phone stays pinned while scrolling walks through the sequence. Videos start muted and only one plays sound at a time.' }, capture: shot(stories, { es: 'Stories de Aqualand', en: 'Aqualand stories' }, { es: 'Story de Aqualand con una promoción de San Valentín dentro de un marco de teléfono.', en: 'Aqualand story with a Valentine’s promotion inside a phone frame.' }, { es: 'Caso Aqualand: stories presentadas dentro de un teléfono.', en: 'Aqualand case: stories shown inside a phone.' }) },
  { id: 'catalogs', label: { es: 'Catálogos', en: 'Catalogs' }, icon: 'database', tool: { es: 'Formato multimedia', en: 'Media format' }, title: { es: 'Páginas que se dan vuelta', en: 'Pages that turn' }, description: { es: 'Las páginas se superponen y simulan el paso de hojas con rotación 3D. Admite catálogos con distinta cantidad de páginas.', en: 'Pages stack up and flip with a 3D rotation. Catalogs can have different page counts.' }, capture: shot(catalogs, { es: 'Catálogos de Aqualand', en: 'Aqualand catalogs' }, { es: 'Dos catálogos de productos de Aqualand lado a lado sobre fondo negro.', en: 'Two Aqualand product catalogs side by side on a black background.' }, { es: 'Dos catálogos de distinta extensión, sincronizados con el scroll.', en: 'Two catalogs of different length, synced with scrolling.' }) },
  { id: 'editions', label: { es: 'Ediciones', en: 'Editions' }, icon: 'branch', tool: { es: 'Organización del caso', en: 'Case structure' }, title: { es: 'Un cliente, varias ediciones', en: 'One client, several editions' }, description: { es: 'Algunos clientes tienen más de una edición. Las pestañas cambian el contenido sin salir de la página.', en: 'Some clients have more than one edition. Tabs switch the content without leaving the page.' }, capture: shot(editions, { es: 'Ediciones de Tardeo', en: 'Tardeo editions' }, { es: 'Caso Tardeo con pestañas Edición 1 y Edición 2 y el título en tipografía pincel.', en: 'Tardeo case with Edition 1 and Edition 2 tabs and the title in a brush typeface.' }, { es: 'Caso Tardeo: pestañas para cada edición del evento.', en: 'Tardeo case: one tab per event edition.' }) },
  { id: 'works', label: { es: 'Recorrido', en: 'Browsing' }, icon: 'arrow', tool: { es: 'Navegación', en: 'Navigation' }, title: { es: 'Del inicio a cada cliente', en: 'From home to each client' }, description: { es: 'Las tarjetas salen de los datos: agregar un cliente en el panel suma su tarjeta y su página automáticamente. La navegación entre clientes es circular.', en: 'Cards come from the data: adding a client in the panel adds its card and page automatically. Navigation between clients loops.' }, capture: solCaptures.works },
];

export const solFlow = [
  { id: 'panel', tool: { es: 'Panel /admin', en: 'Admin panel' }, action: { es: 'Cargar', en: 'Upload' }, icon: 'code', detail: { es: 'Sol crea o edita un cliente, ordena sus secciones y arrastra los archivos, sin tocar código.', en: 'Sol creates or edits a client, orders its sections and drags in files, without touching code.' } },
  { id: 'check', tool: { es: 'Validación', en: 'Validation' }, action: { es: 'Preparar', en: 'Prepare' }, icon: 'layers', detail: { es: 'Acepta JPEG, PNG, WebP y MP4 de hasta 50 MiB. En los videos verifica H.264 y, si hace falta, reubica los metadatos para que empiecen a reproducirse rápido, sin recodificar.', en: 'Accepts JPEG, PNG, WebP and MP4 up to 50 MiB. For videos it checks H.264 and, when needed, moves the metadata so playback starts fast, without re-encoding.' } },
  { id: 'optimize', tool: { es: 'Optimización', en: 'Optimization' }, action: { es: 'Optimizar', en: 'Optimize' }, icon: 'spark', detail: { es: 'Genera variantes WebP de 720 y 1600 px en el navegador y solo las conserva si pesan menos del 90 % del original.', en: 'Generates 720 and 1600 px WebP variants in the browser and keeps them only if they weigh under 90% of the original.' } },
  { id: 'supabase', tool: 'Supabase', action: { es: 'Guardar', en: 'Store' }, icon: 'database', detail: { es: 'Storage guarda los archivos y PostgreSQL la estructura. Las políticas RLS dejan leer lo publicado y escribir solo a administradoras autorizadas.', en: 'Storage keeps the files and PostgreSQL the structure. RLS policies allow reading published content and writing only to authorized admins.' } },
  { id: 'site', tool: { es: 'Sitio público', en: 'Public site' }, action: { es: 'Mostrar', en: 'Display' }, icon: 'chart', detail: { es: 'React consulta los clientes publicados y arma cada caso con el formato que corresponde, con un catálogo local de respaldo.', en: 'React fetches the published clients and builds each case with the right format, with a local catalog as fallback.' } },
];

export const solMobile = [
  shot(mobileHome, { es: 'Inicio en celular', en: 'Home on mobile' }, { es: 'Inicio de solfanara.com en un celular.', en: 'solfanara.com home on a phone.' }, { es: 'Inicio en celular.', en: 'Home on mobile.' }, phone),
  shot(mobileClient, { es: 'Caso en celular', en: 'Case on mobile' }, { es: 'Story de Aqualand dentro del marco de teléfono, vista en un celular.', en: 'Aqualand story inside the phone frame, seen on a phone.' }, { es: 'Las stories se adaptan al recorrido vertical.', en: 'Stories adapt to vertical scrolling.' }, phone),
];
