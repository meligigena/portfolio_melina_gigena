import { lazy, Suspense } from 'react';
import Header from './components/Header';
import Intro from './components/Intro';
import ProfileDetails from './components/ProfileDetails';
import ProjectGallery from './components/ProjectGallery';
import Certificates from './components/Certificates';
import Contact from './components/Contact';

const InvitationCaseStudy = lazy(() => import('./pages/InvitationCaseStudy'));
const GlowsideCaseStudy = lazy(() => import('./pages/GlowsideCaseStudy'));
const SolCaseStudy = lazy(() => import('./pages/SolCaseStudy'));
const loading = <p className="page-width" role="status">Cargando proyecto…</p>;

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '');
  if (path === '/proyectos/invitacion-xv') return <Suspense fallback={loading}><InvitationCaseStudy /></Suspense>;
  if (path === '/proyectos/glowside') return <Suspense fallback={loading}><GlowsideCaseStudy /></Suspense>;
  if (path === '/proyectos/sol-fanara') return <Suspense fallback={loading}><SolCaseStudy /></Suspense>;
  return <><a className="skip-link" href="#contenido">Saltar al contenido</a><Header /><main id="contenido"><Intro /><ProfileDetails /><ProjectGallery /><Certificates /><Contact /></main></>;
}
