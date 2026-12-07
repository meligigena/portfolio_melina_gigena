import { useEffect, useRef } from 'react';
import Header from '../components/Header';
import HeroHighlight from '../components/HeroHighlight';
import Icon from '../components/Icon';
import IntegrationFlow from '../components/IntegrationFlow';
import TicketsReport from '../components/tickets/TicketsReport';
import useCaseStudyAnimation from '../animations/useCaseStudyAnimation';
import { useLanguage } from '../i18n/language';
import { findings, reportFlow, tickets } from '../content/ticketsCaseStudy';
import '../styles/project-detail.css';

export default function TicketsCaseStudy() {
  const root = useRef(null);
  const { t } = useLanguage();
  useCaseStudyAnimation(root);

  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.content;
    document.title = t({ es: 'Reporte de tickets TI — Caso de estudio | Melina Gigena', en: 'IT tickets report — Case study | Melina Gigena' });
    if (description) description.content = t(tickets.description);
    return () => {
      document.title = previousTitle;
      if (description) description.content = previousDescription;
    };
  }, [t]);

  return <>
    <a className="skip-link" href="#contenido">{t({ es: 'Saltar al contenido', en: 'Skip to content' })}</a>
    <Header anchorBase="/" />
    <main id="contenido" className="case-study tickets-case" ref={root}>
      <section className="cs-hero page-width" aria-labelledby="case-title">
        <div className="cs-hero-copy">
          <a className="text-link cs-back" href="/#proyectos"><Icon name="arrow" /> {t({ es: 'Volver al portfolio', en: 'Back to portfolio' })}</a>
          <p className="cs-availability"><span /> {t({ es: 'Análisis de datos · Reporte interactivo', en: 'Data analysis · Interactive report' })}</p>
          <h1 id="case-title">{t(tickets.title)}</h1>
          <p className="cs-lead">{t({ es: 'Cinco años de soporte técnico en una sola pantalla.', en: 'Five years of tech support on a single screen.' })}</p>
          <p className="cs-introduction">{t({ es: 'Hice este reporte en Power BI Desktop para responder cuántos tickets entran, de qué tipo son, cuánto tardan en resolverse y qué tan conformes quedan las personas.', en: 'I built this report in Power BI Desktop to answer how many tickets come in, what they are about, how long they take to solve and how satisfied people are.' })}</p>
          <p className="tickets-example"><strong>{t({ es: 'Caso práctico:', en: 'Practice case:' })}</strong> {t({ es: 'Tractchun es la empresa de ejemplo de un curso de Power BI. Los datos son del ejercicio.', en: 'Tractchun is the example company from a Power BI course. The data comes from the exercise.' })}</p>
          <div className="cs-hero-actions"><a className="button button-dark" href="#reporte">{t({ es: 'Explorar el reporte', en: 'Explore the report' })} <Icon name="down" /></a><a className="text-link" href="#proceso">{t({ es: 'Cómo está hecho', en: 'How it’s built' })} <Icon name="down" /></a></div>
        </div>
        <div className="cs-hero-visual tickets-hero-visual"><img src={tickets.cover} alt={t(tickets.coverAlt)} width="1920" height="1080" fetchPriority="high" style={{ viewTransitionName: 'cover-tickets-ti' }} /><HeroHighlight>{t({ es: <>De cinco planillas de Excel a un reporte <em>claro</em> e <em>interactivo</em>.</>, en: <>From five Excel spreadsheets to one <em>clear</em>, <em>interactive</em> report.</> })}</HeroHighlight></div>
        <div className="cs-project-facts">
          <dl><div><dt>{t({ es: 'Mi participación', en: 'My role' })}</dt><dd>{t({ es: 'Preparación de datos, modelo, medidas y diseño del reporte', en: 'Data preparation, model, measures and report design' })}</dd></div><div><dt>{t({ es: 'El desafío', en: 'The challenge' })}</dt><dd>{t({ es: 'Convertir 97.498 registros repartidos en cinco archivos en un reporte que se entienda de un vistazo', en: 'Turning 97,498 records spread across five files into a report you can read at a glance' })}</dd></div></dl>
          <ul className="project-technologies" aria-label={t({ es: 'Tecnologías del proyecto', en: 'Project technologies' })}>{tickets.technologies.map((technology) => <li key={t(technology)}>{t(technology)}</li>)}</ul>
        </div>
      </section>

      <section className="tickets-report-section" id="reporte" aria-labelledby="report-title">
        <div className="page-width"><div className="cs-section-intro"><h2 id="report-title">{t({ es: 'Usalo como', en: 'Use it like' })}<br />{t({ es: 'en Power BI.', en: 'in Power BI.' })}</h2><p>{t({ es: 'Elegí año, mes, agente o calificación. Tocá una barra, una porción o una fecha para filtrar el resto, y pasá de Light a Dark con los botones del reporte.', en: 'Pick a year, month, agent or rating. Tap a bar, a slice or a date to filter the rest, and switch between Light and Dark with the report’s buttons.' })}</p></div></div>
        <TicketsReport />
        <div className="page-width"><p className="tickets-note">{t({ es: 'El reporte original es un archivo de Power BI Desktop. Esta es su versión web, reconstruida con Claude Code para que se pueda usar sin instalar nada: mismos datos, páginas y colores.', en: 'The original report is a Power BI Desktop file. This is its web version, rebuilt with Claude Code so anyone can use it without installing anything: same data, pages and colors.' })}</p></div>
      </section>

      <section className="cs-section page-width" id="resultados" aria-labelledby="findings-title">
        <div className="cs-section-intro"><h2 id="findings-title">{t({ es: 'Qué cuentan', en: 'What the data' })}<br />{t({ es: 'los datos.', en: 'says.' })}</h2><p>{t({ es: 'Con los cinco años completos, sin filtros. Podés comprobarlo con «Ver todos los datos».', en: 'All five years, with no filters. You can check it with “Show all data”.' })}</p></div>
        <ul className="iva-features tickets-findings">{findings.map((finding) => <li key={finding.title.es} data-case-reveal><strong>{t(finding.value)}</strong><h3>{t(finding.title)}</h3><p>{t(finding.text)}</p></li>)}</ul>
      </section>

      <section className="cs-integration" id="proceso" aria-labelledby="process-title"><div className="page-width">
        <div className="cs-section-intro"><h2 id="process-title">{t({ es: 'De las planillas', en: 'From spreadsheets' })}<br />{t({ es: 'al reporte.', en: 'to the report.' })}</h2><p>{t({ es: 'Tocá cada paso para ver cómo está armado el archivo de Power BI.', en: 'Tap each step to see how the Power BI file is put together.' })}</p></div>
        <IntegrationFlow steps={reportFlow} title={{ es: 'Armado del reporte', en: 'Building the report' }} replayLabel={{ es: 'Repetir recorrido', en: 'Replay' }} groupLabel={{ es: 'Explorar el armado del reporte', en: 'Explore how the report is built' }} footnote={{ es: 'La versión web no incluye identificadores de tickets ni datos de empleados.', en: 'The web version includes no ticket identifiers or employee data.' }} />
      </div></section>

      <section className="cs-closing page-width" id="cierre" aria-labelledby="closing-title"><Icon name="asterisk" /><div><h2 id="closing-title">{t({ es: 'Del dato', en: 'From data' })}<br />{t({ es: 'a la decisión.', en: 'to decision.' })}</h2><p>{t({ es: 'Es mi primer reporte de Power BI. Me sirvió para practicar el camino completo: preparar los datos, modelarlos, medirlos y mostrarlos de forma clara.', en: 'This is my first Power BI report. It let me practice the whole path: preparing the data, modeling it, measuring it and presenting it clearly.' })}</p><div className="cs-closing-skills"><span>Power BI</span><span>Power Query</span><span>DAX</span><span>{t({ es: 'Visualización de datos', en: 'Data visualization' })}</span></div><div className="cs-closing-actions"><a className="button button-dark" href="#reporte">{t({ es: 'Volver al reporte', en: 'Back to the report' })} <Icon name="up" /></a><a className="text-link" href="/#proyectos">{t({ es: 'Volver a mis proyectos', en: 'Back to my projects' })} <Icon name="arrow" /></a></div></div></section>
    </main>
    <footer className="cs-footer page-width"><a className="wordmark" href="/#inicio" aria-label={t({ es: 'Melina Gigena, inicio', en: 'Melina Gigena, home' })}>meli<span>.</span></a><p>{t({ es: 'Diseño y desarrollo por Melina Gigena.', en: 'Design and development by Melina Gigena.' })}</p><a className="text-link" href="/#contacto">{t({ es: 'Contactame', en: 'Contact me' })} <Icon name="diagonal" /></a></footer>
  </>;
}
