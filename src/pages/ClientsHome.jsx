import { useEffect } from 'react';
import Header from '../components/Header';
import ClientsHero from '../components/clients/ClientsHero';
import ClientsProjects from '../components/clients/ClientsProjects';
import ClientsContact from '../components/clients/ClientsContact';
import { clientsMeta } from '../content/clientsMeta';
import { useLanguage } from '../i18n/language';
import { useReturnPosition } from '../smoothScroll';
import '../styles/clients.css';

// The site for clients: software projects and contact only, with nothing about studies or work history.
export default function ClientsHome() {
  const { t } = useLanguage();
  useReturnPosition();

  useEffect(() => {
    document.title = t(clientsMeta.title);
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = t(clientsMeta.description);
  }, [t]);

  return <>
    <a className="skip-link" href="#contenido">{t({ es: 'Saltar al contenido', en: 'Skip to content' })}</a>
    <Header />
    <main id="contenido">
      <ClientsHero />
      <ClientsProjects />
      <ClientsContact />
    </main>
  </>;
}
