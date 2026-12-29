import { useEffect, useRef } from 'react';
import Header from '../components/Header';
import Icon from '../components/Icon';
import AiAgentTag from '../components/AiAgentTag';
import CaseStudyFigure from '../components/CaseStudyFigure';
import ProjectLayers from '../components/ProjectLayers';
import CaseStudySequence from '../components/CaseStudySequence';
import IntegrationFlow from '../components/IntegrationFlow';
import VariantPicker from '../components/sol/VariantPicker';
import useCaseStudyAnimation from '../animations/useCaseStudyAnimation';
import { useLanguage } from '../i18n/language';
import { homePath } from '../site';
import { sol, solCaptures, solFormats, solFlow, solMobile } from '../content/solCaseStudy';
import '../styles/project-detail.css';
import '../styles/glowside.css';

export default function SolCaseStudy() {
  const root = useRef(null);
  const { t } = useLanguage();
  useCaseStudyAnimation(root);

  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.content;
    document.title = t({ es: 'Sol Fanara — Caso de estudio | Melina Gigena', en: 'Sol Fanara — Case study | Melina Gigena' });
    if (description) description.content = t(sol.description);
    return () => {
      document.title = previousTitle;
      if (description) description.content = previousDescription;
    };
  }, [t]);

  const visit = <a className="button button-dark" href={sol.url} target="_blank" rel="noopener noreferrer">{t({ es: 'Visitar solfanara.com', en: 'Visit solfanara.com' })} <Icon name="diagonal" /></a>;

  return <>
    <a className="skip-link" href="#contenido">{t({ es: 'Saltar al contenido', en: 'Skip to content' })}</a>
    <Header anchorBase={homePath} />
    <main id="contenido" className="case-study gs-case sol-case" ref={root}>
      <section className="cs-hero page-width" aria-labelledby="case-title">
        <div className="cs-hero-copy">
          <a className="text-link cs-back" href={`${homePath}#proyectos`}><Icon name="arrow" /> {t({ es: 'Volver al portfolio', en: 'Back to portfolio' })}</a>
          <p className="cs-availability"><span /> {t({ es: 'Sitio publicado', en: 'Live site' })}</p>
          <h1 id="case-title">{t(sol.title)}</h1>
          <p className="cs-lead">{t({ es: 'Un portfolio que se actualiza sin pedirle nada a una desarrolladora.', en: 'A portfolio that updates itself without calling a developer.' })}</p>
          <p className="cs-introduction">{t({ es: 'Desarrollé el sitio de Sol, diseñadora gráfica, para presentar sus trabajos por cliente con formatos pensados para redes, y un panel privado para que ella misma cargue clientes, piezas y videos.', en: 'I built the site for Sol, a graphic designer, to present her work per client with formats designed for social media, plus a private panel so she can add clients, pieces and videos herself.' })}</p>
          <div className="cs-hero-actions">{visit}<a className="text-link" href="#flujo">{t({ es: 'Cómo funciona el panel', en: 'How the panel works' })} <Icon name="down" /></a></div>
        </div>
        <div className="cs-hero-visual sol-hero-visual"><CaseStudyFigure capture={solCaptures.home} priority transitionName="cover-sol-fanara" hideCaption /></div>
        <div className="cs-project-facts">
          <dl><div><dt>{t({ es: 'Mi participación', en: 'My role' })}</dt><dd>{t({ es: 'Frontend, animaciones, base de datos, panel de administración y despliegue', en: 'Frontend, animation, database, admin panel and deployment' })}</dd></div><div><dt>{t({ es: 'El desafío', en: 'The challenge' })}</dt><dd>{t({ es: 'Que imágenes y videos carguen rápido sin perder calidad: al subirlos desde el panel, se transforman a formatos y pesos livianos antes de guardarse', en: 'Making images and videos load fast without losing quality: when uploaded from the panel, they are converted to lighter formats and sizes before being stored' })}</dd></div></dl>
          <ul className="project-technologies" aria-label={t({ es: 'Tecnologías del proyecto', en: 'Project technologies' })}>{sol.technologies.map((technology) => <li key={technology}>{technology}</li>)}<AiAgentTag agent={sol.aiAgent} /></ul>
        </div>
      </section>

      <ProjectLayers id="sol-fanara" title={sol.title} />

      <section className="gs-overview" aria-labelledby="overview-title">
        <div className="page-width">
          <div className="cs-section-intro"><h2 id="overview-title">{t({ es: 'Lo que se ve', en: 'What visitors see' })}<br />{t({ es: 'y lo que lo sostiene.', en: 'and what powers it.' })}</h2><p>{t({ es: 'Una SPA en React con carga diferida para los casos y el panel, y Supabase como fuente de contenido.', en: 'A React SPA with lazy-loaded case pages and panel, and Supabase as the content source.' })}</p></div>
          <div className="gs-overview-grid">
            <article className="gs-side" data-case-reveal><span className="cs-tool-label"><Icon name="pin" /> {t({ es: 'Sitio público', en: 'Public site' })}</span><h3>{t({ es: 'Para quien visita', en: 'For visitors' })}</h3><ul>
              <li>{t({ es: 'Clientes con su caso de estudio propio', en: 'Clients, each with its own case study' })}</li>
              <li>{t({ es: 'Stories, posts, carruseles, catálogos, banners y videos', en: 'Stories, posts, carousels, catalogs, banners and videos' })}</li>
              <li>{t({ es: 'Recorrido horizontal con scroll en escritorio', en: 'Horizontal scroll-driven browsing on desktop' })}</li>
              <li>{t({ es: 'Videos que arrancan en silencio y se pausan fuera de pantalla', en: 'Videos start muted and pause off-screen' })}</li>
            </ul></article>
            <article className="gs-side is-dark" data-case-reveal><span className="cs-tool-label"><Icon name="database" /> {t({ es: 'Panel /admin', en: 'Admin panel' })}</span><h3>{t({ es: 'Para Sol', en: 'For Sol' })}</h3><ul>
              <li>{t({ es: 'Crear, editar, ordenar y eliminar clientes', en: 'Create, edit, reorder and delete clients' })}</li>
              <li>{t({ es: 'Secciones y archivos con arrastrar y soltar', en: 'Drag-and-drop sections and files' })}</li>
              <li>{t({ es: 'Editar su sección “Sobre mí”', en: 'Edit her “About me” section' })}</li>
              <li>{t({ es: 'Acceso con Supabase Auth y lista de administradoras', en: 'Supabase Auth sign-in and an admin allow-list' })}</li>
            </ul></article>
          </div>
        </div>
      </section>

      <nav className="cs-section-nav page-width" aria-label={t({ es: 'Contenido del caso de estudio', en: 'Case study contents' })}><a href="#formatos">{t({ es: 'Los formatos', en: 'Formats' })}</a><a href="#flujo">{t({ es: 'El panel', en: 'The panel' })}</a><a href="#imagenes">{t({ es: 'Las imágenes', en: 'Images' })}</a><a href="#celular">{t({ es: 'En el celular', en: 'On mobile' })}</a></nav>

      <section className="gs-booking" id="formatos" aria-labelledby="formats-title"><div className="page-width">
        <div className="cs-section-intro"><h2 id="formats-title">{t({ es: 'Cada pieza,', en: 'Every piece' })}<br />{t({ es: 'en su formato.', en: 'in its format.' })}</h2><p>{t({ es: 'Un registro compartido entre el sitio y el panel define cómo se carga y cómo se muestra cada tipo de contenido.', en: 'A registry shared by the site and the panel defines how each content type is uploaded and displayed.' })}</p></div>
        <CaseStudySequence label={{ es: 'Explorar los formatos', en: 'Explore the formats' }} steps={solFormats} numbered={false} className="cs-sequence-many" />
        <p className="cs-demo-controls-note">{t({ es: 'Capturas reales de solfanara.com. Las piezas gráficas son trabajo de Sol Fanara.', en: 'Real screenshots of solfanara.com. The graphic pieces are Sol Fanara’s work.' })}</p>
      </div></section>

      <section className="cs-integration sol-flow" id="flujo" aria-labelledby="flow-title"><div className="page-width">
        <div className="cs-section-intro"><h2 id="flow-title">{t({ es: 'Del panel', en: 'From the panel' })}<br />{t({ es: 'al sitio.', en: 'to the site.' })}</h2><p>{t({ es: 'Tocá cada paso para ver qué pasa con un archivo desde que Sol lo sube hasta que aparece publicado.', en: 'Tap each step to see what happens to a file from upload to publication.' })}</p></div>
        <IntegrationFlow steps={solFlow} title={{ es: 'Recorrido de una pieza', en: 'A piece’s journey' }} replayLabel={{ es: 'Repetir recorrido', en: 'Replay' }} groupLabel={{ es: 'Explorar el flujo del panel', en: 'Explore the panel flow' }} footnote={{ es: 'Base de datos y Storage son sistemas separados: si un guardado falla, el panel limpia los archivos recién subidos.', en: 'Database and Storage are separate systems: if a save fails, the panel cleans up freshly uploaded files.' }} />
      </div></section>

      <section className="cs-section page-width" id="imagenes" aria-labelledby="images-title">
        <div className="cs-section-intro"><h2 id="images-title">{t({ es: 'Liviano,', en: 'Light,' })}<br />{t({ es: 'sin perder calidad.', en: 'without losing quality.' })}</h2><p>{t({ es: 'Cada imagen se guarda en varias medidas y el navegador elige la justa. Probá cambiar la pantalla y la densidad.', en: 'Every image is stored in several sizes and the browser picks the right one. Try changing the screen and density.' })}</p></div>
        <div data-case-reveal><VariantPicker /></div>
        <p className="cs-demo-controls-note">{t({ es: 'Pesos ilustrativos de una pieza de ejemplo. La lógica es la de srcset y sizes que usa el sitio.', en: 'Illustrative sizes for a sample piece. The logic is the srcset and sizes logic the site uses.' })}</p>
      </section>

      <section className="cs-section page-width" id="celular" aria-labelledby="mobile-title">
        <div className="gs-phones sol-phones" data-case-reveal>
          <div className="gs-phones-copy"><span className="cs-tool-label"><Icon name="layers" /> {t({ es: 'Celular y panel', en: 'Mobile and panel' })}</span><h3 id="mobile-title">{t({ es: 'Pensado para donde se mira diseño', en: 'Built for where design is seen' })}</h3><p>{t({ es: 'En pantallas chicas las secuencias pasan a un recorrido vertical. Con “reducir movimiento” activado, se desactivan las fijaciones y animaciones.', en: 'On small screens sequences switch to vertical scrolling. With “reduce motion” on, pinning and animation are turned off.' })}</p></div>
          <div className="gs-phones-row">{solMobile.map((capture) => <CaseStudyFigure key={capture.caption.es} capture={capture} className="cs-phone" />)}<CaseStudyFigure capture={solCaptures.adminLogin} className="sol-admin-shot" /></div>
        </div>
      </section>

      <section className="cs-closing page-width" id="cierre" aria-labelledby="closing-title"><Icon name="asterisk" /><div><h2 id="closing-title">{t({ es: 'Diseño que', en: 'Design that' })}<br />{t({ es: 'se administra solo.', en: 'runs itself.' })}</h2><p>{t({ es: 'Este proyecto me permitió unir animación, manejo de medios, base de datos con seguridad por filas y una herramienta pensada para una persona no técnica. Está cubierto por más de 300 pruebas automatizadas.', en: 'This project brought together animation, media handling, a database with row-level security and a tool designed for a non-technical user. It is covered by more than 300 automated tests.' })}</p><div className="cs-closing-skills"><span>{t({ es: 'Frontend y animación', en: 'Frontend and animation' })}</span><span>Supabase + RLS</span><span>{t({ es: 'Experiencia de administración', en: 'Admin experience' })}</span></div><div className="cs-closing-actions">{visit}<a className="text-link" href={`${homePath}#proyectos`}>{t({ es: 'Volver a mis proyectos', en: 'Back to my projects' })} <Icon name="arrow" /></a></div></div></section>
    </main>
    <footer className="cs-footer page-width"><a className="wordmark" href={`${homePath}#inicio`} aria-label={t({ es: 'Melina Gigena, inicio', en: 'Melina Gigena, home' })}>meli<span>.</span></a><p>{t({ es: 'Diseño y desarrollo por Melina Gigena.', en: 'Design and development by Melina Gigena.' })}</p><a className="text-link" href={`${homePath}#contacto`}>{t({ es: 'Contactame', en: 'Contact me' })} <Icon name="diagonal" /></a></footer>
  </>;
}
