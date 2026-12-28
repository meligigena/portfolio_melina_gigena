import { useEffect } from 'react';
import Header from '../components/Header';
import Icon from '../components/Icon';
import { useLanguage } from '../i18n/language';
import { homePath } from '../site';

export default function NotFound() {
  const { t } = useLanguage();
  useEffect(() => {
    const previousTitle = document.title;
    document.title = t({ es: 'Página no encontrada | Melina Gigena', en: 'Page not found | Melina Gigena' });
    return () => { document.title = previousTitle; };
  }, [t]);

  return <>
    <a className="skip-link" href="#contenido">{t({ es: 'Saltar al contenido', en: 'Skip to content' })}</a>
    <Header anchorBase={homePath} />
    <main id="contenido" className="not-found page-width">
      <p className="not-found-code" aria-hidden="true">4<Icon name="spark" />4</p>
      <h1>{t({ es: 'Esta página no existe.', en: 'This page doesn’t exist.' })}</h1>
      <p className="not-found-text">{t({ es: 'Puede que el enlace haya cambiado o tenga un error de tipeo. Desde el inicio podés recorrer todo el portfolio.', en: 'The link may have changed or contain a typo. You can explore the whole portfolio from the home page.' })}</p>
      <div className="not-found-actions">
        <a className="button button-dark" href={homePath}>{t({ es: 'Volver al inicio', en: 'Back to home' })} <Icon name="arrow" /></a>
        <a className="text-link" href={`${homePath}#proyectos`}>{t({ es: 'Ver proyectos', en: 'See projects' })} <Icon name="arrow" /></a>
      </div>
    </main>
  </>;
}
