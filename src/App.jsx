import { lazy, Suspense } from 'react';
import Header from './components/Header';
import Intro from './components/Intro';
import ProfileDetails from './components/ProfileDetails';
import ProjectGallery from './components/ProjectGallery';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import { useLanguage } from './i18n/language';
import { CLIENTS_PATH, currentPath, isClients } from './site';
import { useReturnPosition } from './smoothScroll';

const ClientsHome = lazy(() => import('./pages/ClientsHome'));
const InvitationCaseStudy = lazy(() => import('./pages/InvitationCaseStudy'));
const GlowsideCaseStudy = lazy(() => import('./pages/GlowsideCaseStudy'));
const SolCaseStudy = lazy(() => import('./pages/SolCaseStudy'));
const IvaCaseStudy = lazy(() => import('./pages/IvaCaseStudy'));
const PrettyOddCaseStudy = lazy(() => import('./pages/PrettyOddCaseStudy'));
const TicketsCaseStudy = lazy(() => import('./pages/TicketsCaseStudy'));
const NotFound = lazy(() => import('./pages/NotFound'));

function Home() {
  const { t } = useLanguage();
  useReturnPosition();
  return <><a className="skip-link" href="#contenido">{t({ es: 'Saltar al contenido', en: 'Skip to content' })}</a><Header /><main id="contenido"><Intro /><ProfileDetails /><ProjectGallery /><Certificates /><Contact /></main></>;
}

export default function App() {
  const { t } = useLanguage();
  const loading = <p className="page-width" role="status">{t({ es: 'Cargando proyecto…', en: 'Loading project…' })}</p>;
  if (currentPath === CLIENTS_PATH) return <Suspense fallback={<p className="page-width" role="status">{t({ es: 'Cargando…', en: 'Loading…' })}</p>}><ClientsHome /></Suspense>;
  // The software projects share their page between both versions; only the way back changes.
  const path = isClients ? currentPath.slice(CLIENTS_PATH.length) : currentPath;
  if (path === '/proyectos/invitacion-xv') return <Suspense fallback={loading}><InvitationCaseStudy /></Suspense>;
  if (path === '/proyectos/glowside') return <Suspense fallback={loading}><GlowsideCaseStudy /></Suspense>;
  if (path === '/proyectos/sol-fanara') return <Suspense fallback={loading}><SolCaseStudy /></Suspense>;
  if (path === '/proyectos/libros-iva') return <Suspense fallback={loading}><IvaCaseStudy /></Suspense>;
  if (path === '/proyectos/pretty-odd') return <Suspense fallback={loading}><PrettyOddCaseStudy /></Suspense>;
  if (path === '/proyectos/tickets-ti' && !isClients) return <Suspense fallback={loading}><TicketsCaseStudy /></Suspense>;
  if (path !== '') return <Suspense fallback={loading}><NotFound /></Suspense>;
  return <Home />;
}
