import { useEffect, useRef } from 'react';
import Header from '../components/Header';
import Icon from '../components/Icon';
import AiAgentTag from '../components/AiAgentTag';
import CaseStudyFigure from '../components/CaseStudyFigure';
import ProjectLayers from '../components/ProjectLayers';
import CaseStudySequence from '../components/CaseStudySequence';
import HeroHighlight from '../components/HeroHighlight';
import IntegrationFlow from '../components/IntegrationFlow';
import IvaMetrics from '../components/IvaMetrics';
import useCaseStudyAnimation from '../animations/useCaseStudyAnimation';
import { useLanguage } from '../i18n/language';
import { homePath } from '../site';
import { iva, ivaCaptures, extensionSteps, processingFlow, ivaFeatures } from '../content/ivaCaseStudy';
import '../styles/project-detail.css';
import '../styles/glowside.css';

export default function IvaCaseStudy() {
  const root = useRef(null);
  const { t } = useLanguage();
  useCaseStudyAnimation(root);

  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.content;
    document.title = t({ es: 'Libros de IVA — Caso de estudio | Melina Gigena', en: 'VAT ledgers — Case study | Melina Gigena' });
    if (description) description.content = t(iva.description);
    return () => {
      document.title = previousTitle;
      if (description) description.content = previousDescription;
    };
  }, [t]);

  const demo = <a className="button button-dark" href={iva.demoURL} target="_blank" rel="noopener noreferrer">{t({ es: 'Probar la demo', en: 'Try the demo' })} <Icon name="diagonal" /></a>;

  return <>
    <a className="skip-link" href="#contenido">{t({ es: 'Saltar al contenido', en: 'Skip to content' })}</a>
    <Header anchorBase={homePath} />
    <main id="contenido" className="case-study gs-case iva-case" ref={root}>
      <section className="cs-hero page-width" aria-labelledby="case-title">
        <div className="cs-hero-copy">
          <a className="text-link cs-back" href={`${homePath}#proyectos`}><Icon name="arrow" /> {t({ es: 'Volver al portfolio', en: 'Back to portfolio' })}</a>
          <p className="cs-availability"><span /> {t({ es: 'En producción · Demo pública', en: 'In production · Public demo' })}</p>
          <h1 id="case-title">{t(iva.title)}</h1>
          <p className="cs-lead">{t({ es: '26 horas de trabajo manual por mes, convertidas en 47 minutos.', en: '26 hours of manual work a month, turned into 47 minutes.' })}</p>
          <p className="cs-introduction">{t({ es: 'Desarrollé una extensión de Chrome que recorre ARCA y un sistema web que carga los comprobantes en el libro de IVA de cada cliente, respetando su formato. El estudio lo usa todos los meses.', en: 'I built a Chrome extension that walks through ARCA, Argentina’s tax agency site, and a web system that loads every invoice into each client’s VAT ledger while keeping its format. The firm uses it every month.' })}</p>
          <div className="cs-hero-actions">{demo}<a className="text-link" href="#recorrido">{t({ es: 'Ver el recorrido', en: 'See the walkthrough' })} <Icon name="down" /></a></div>
        </div>
        <div className="cs-hero-visual iva-hero-visual"><CaseStudyFigure capture={ivaCaptures.sales} priority transitionName="cover-libros-iva" hideCaption /><HeroHighlight>{t({ es: <>La extensión <em>recorre ARCA</em>, el sistema <em>carga el libro</em> y la persona solo <em>revisa</em>.</>, en: <>The extension <em>walks through ARCA</em>, the system <em>fills in the ledger</em> and the user only <em>reviews</em>.</> })}</HeroHighlight></div>
        <div className="cs-project-facts">
          <dl><div><dt>{t({ es: 'Mi participación', en: 'My role' })}</dt><dd>{t({ es: 'Relevamiento del proceso, extensión de Chrome, sistema web y pruebas', en: 'Process analysis, Chrome extension, web system and testing' })}</dd></div><div><dt>{t({ es: 'El desafío', en: 'The challenge' })}</dt><dd>{t({ es: 'Automatizar una tarea manual, repetitiva y con margen de error, respetando el libro de cada cliente con su formato propio', en: 'Automating a manual, repetitive and error-prone task while respecting each client’s ledger and its own format' })}</dd></div></dl>
          <ul className="project-technologies" aria-label={t({ es: 'Tecnologías del proyecto', en: 'Project technologies' })}>{iva.fullTechnologies.map((technology) => <li key={technology}>{technology}</li>)}<AiAgentTag agent={iva.aiAgent} /></ul>
        </div>
      </section>

      <ProjectLayers id="libros-iva" title={iva.title} />

      <section className="gs-overview" aria-labelledby="overview-title">
        <div className="page-width">
          <div className="cs-section-intro"><h2 id="overview-title">{t({ es: 'De copiar y pegar', en: 'From copy and paste' })}<br />{t({ es: 'a revisar.', en: 'to review.' })}</h2><p>{t({ es: 'Cada mes, el estudio arma los libros de IVA Ventas y Compras de cada cliente.', en: 'Every month, the firm prepares each client’s sales and purchases VAT ledgers.' })}</p></div>
          <div className="gs-overview-grid">
            <article className="gs-side" data-case-reveal><span className="cs-tool-label"><Icon name="pin" /> {t({ es: 'Antes', en: 'Before' })}</span><h3>{t({ es: 'Todo a mano', en: 'All by hand' })}</h3><ul>
              <li>{t({ es: 'Descargar de ARCA los comprobantes emitidos y recibidos', en: 'Download issued and received invoices from ARCA' })}</li>
              <li>{t({ es: 'Buscar las percepciones de IVA en Mis Retenciones', en: 'Look up VAT perceptions in Mis Retenciones' })}</li>
              <li>{t({ es: 'Buscar las de Ingresos Brutos en SIFERE (SIRCAR)', en: 'Look up gross-income tax ones in SIFERE (SIRCAR)' })}</li>
              <li>{t({ es: 'Pasarlos uno por uno a libros con formatos distintos', en: 'Copy them one by one into ledgers with different formats' })}</li>
            </ul></article>
            <article className="gs-side is-dark" data-case-reveal><span className="cs-tool-label"><Icon name="spark" /> {t({ es: 'Ahora', en: 'Now' })}</span><h3>{t({ es: 'Automatizado', en: 'Automated' })}</h3><ul>
              <li>{t({ es: 'La extensión hace el recorrido por ARCA y descarga todo', en: 'The extension walks through ARCA and downloads everything' })}</li>
              <li>{t({ es: 'El sistema carga cada comprobante en el libro del cliente', en: 'The system loads each invoice into the client’s ledger' })}</li>
              <li>{t({ es: 'Aplica las reglas contables y marca lo que hay que revisar', en: 'It applies the accounting rules and flags what needs review' })}</li>
              <li>{t({ es: 'La persona revisa y descarga el libro actualizado', en: 'The user reviews and downloads the updated ledger' })}</li>
            </ul></article>
          </div>
        </div>
      </section>

      <nav className="cs-section-nav page-width" aria-label={t({ es: 'Contenido del caso de estudio', en: 'Case study contents' })}><a href="#tiempo">{t({ es: 'El tiempo', en: 'Time saved' })}</a><a href="#recorrido">{t({ es: 'La extensión', en: 'The extension' })}</a><a href="#sistema">{t({ es: 'El sistema', en: 'The system' })}</a><a href="#reglas">{t({ es: 'Reglas y controles', en: 'Rules and checks' })}</a><a href="#demo">{t({ es: 'Probar la demo', en: 'Try the demo' })}</a></nav>

      <IvaMetrics />

      <section className="gs-booking" id="recorrido" aria-labelledby="route-title"><div className="page-width">
        <div className="cs-section-intro"><h2 id="route-title">{t({ es: 'La extensión', en: 'The extension' })}<br />{t({ es: 'hace el recorrido.', en: 'does the walking.' })}</h2><p>{t({ es: 'Después de que la persona ingresa con su clave fiscal, la extensión de Chrome recorre ARCA sola. Este es el camino del Libro de Compras.', en: 'Once the user signs in with their tax password, the Chrome extension walks through ARCA on its own. This is the route for the purchases ledger.' })}</p></div>
        <CaseStudySequence label={{ es: 'Explorar el recorrido de la extensión', en: 'Explore the extension’s route' }} steps={extensionSteps} className="cs-sequence-many" />
        <p className="cs-demo-controls-note">{t({ es: 'Capturas reales de la demo pública, que imita ARCA, Mis Retenciones y SIFERE con empresas y comprobantes ficticios. Corre el mismo código de la extensión, sin instalarla.', en: 'Real screenshots of the public demo, which imitates ARCA, Mis Retenciones and SIFERE with fictional companies and invoices. It runs the extension’s own code, without installing it.' })}</p>
      </div></section>

      <section className="cs-integration" id="sistema" aria-labelledby="system-title"><div className="page-width">
        <div className="cs-section-intro"><h2 id="system-title">{t({ es: 'Del archivo', en: 'From the file' })}<br />{t({ es: 'al libro.', en: 'to the ledger.' })}</h2><p>{t({ es: 'Tocá cada paso para ver qué hace el sistema con el libro del cliente y lo que trajo la extensión.', en: 'Tap each step to see what the system does with the client’s ledger and what the extension brought.' })}</p></div>
        <IntegrationFlow steps={processingFlow} title={{ es: 'Procesamiento de un libro', en: 'Processing a ledger' }} replayLabel={{ es: 'Repetir recorrido', en: 'Replay' }} groupLabel={{ es: 'Explorar el procesamiento', en: 'Explore the processing' }} footnote={{ es: 'Trabaja con .xlsx y .xls heredados. No tiene base de datos: todo se procesa en el momento y se devuelve.', en: 'Works with .xlsx and legacy .xls files. There is no database: everything is processed on the spot and returned.' }} />
      </div></section>

      <section className="cs-section page-width" id="reglas" aria-labelledby="rules-title">
        <div className="cs-section-intro"><h2 id="rules-title">{t({ es: 'Pensado para', en: 'Built for' })}<br />{t({ es: 'el día a día contable.', en: 'day-to-day accounting.' })}</h2><p>{t({ es: 'Lo difícil no era leer un Excel: era respetar cómo trabaja el estudio con cada cliente.', en: 'The hard part wasn’t reading an Excel file: it was respecting how the firm works with each client.' })}</p></div>
        <ul className="iva-features">{ivaFeatures.map((feature) => <li key={feature.title.es} data-case-reveal><Icon name={feature.icon} /><h3>{t(feature.title)}</h3><p>{t(feature.text)}</p></li>)}</ul>
      </section>

      <section className="gs-access-section" id="demo" aria-labelledby="demo-title"><div className="page-width">
        <div className="cs-section-intro"><h2 id="demo-title">{t({ es: 'Probalo vos.', en: 'Try it yourself.' })}</h2><p>{t({ es: 'La demo es pública y no guarda nada. Elegí una empresa ficticia, tocá «Traer de ARCA» y mirá cómo la extensión recorre el ARCA simulado; después usá el libro de ejemplo y procesalo.', en: 'The demo is public and stores nothing. Pick a fictional company, press «Traer de ARCA» and watch the extension walk through the simulated ARCA; then use the sample ledger and process it.' })}</p></div>
        <div className="iva-demo-actions" data-case-reveal>{demo}<p>{t({ es: 'Si el navegador bloquea la pestaña nueva de ARCA, permití las ventanas emergentes del sitio de la demo.', en: 'If the browser blocks the new ARCA tab, allow pop-ups for the demo site.' })}</p></div>
      </div></section>

      <section className="cs-closing page-width" id="cierre" aria-labelledby="closing-title"><Icon name="asterisk" /><div><h2 id="closing-title">{t({ es: 'Automatizar', en: 'Automating' })}<br />{t({ es: 'lo que pesa.', en: 'what weighs.' })}</h2><p>{t({ es: 'El sistema se usa en producción con los clientes del estudio: la carga mensual de cada libro pasó de un proceso manual de horas a unos minutos de revisión. Lo pruebo con pytest y con Playwright de punta a punta, incluido el recorrido de la extensión.', en: 'The system runs in production with the firm’s clients: each ledger’s monthly load went from hours of manual work to a few minutes of review. It’s tested with pytest and end to end with Playwright, including the extension’s route.' })}</p><div className="cs-closing-skills"><span>{t({ es: 'Automatización', en: 'Automation' })}</span><span>Python</span><span>{t({ es: 'Extensión de Chrome', en: 'Chrome extension' })}</span><span>{t({ es: 'Procesos contables', en: 'Accounting processes' })}</span></div><div className="cs-closing-actions">{demo}<a className="text-link" href={`${homePath}#proyectos`}>{t({ es: 'Volver a mis proyectos', en: 'Back to my projects' })} <Icon name="arrow" /></a></div></div></section>
    </main>
    <footer className="cs-footer page-width"><a className="wordmark" href={`${homePath}#inicio`} aria-label={t({ es: 'Melina Gigena, inicio', en: 'Melina Gigena, home' })}>meli<span>.</span></a><p>{t({ es: 'Diseño y desarrollo por Melina Gigena.', en: 'Design and development by Melina Gigena.' })}</p><a className="text-link" href={`${homePath}#contacto`}>{t({ es: 'Contactame', en: 'Contact me' })} <Icon name="diagonal" /></a></footer>
  </>;
}
