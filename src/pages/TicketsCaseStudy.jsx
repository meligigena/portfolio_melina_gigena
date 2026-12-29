import { useEffect, useRef } from 'react';
import Header from '../components/Header';
import HeroHighlight from '../components/HeroHighlight';
import Icon from '../components/Icon';
import IntegrationFlow from '../components/IntegrationFlow';
import ProjectLayers from '../components/ProjectLayers';
import ReportScreens from '../components/ReportScreens';
import TicketsReport from '../components/tickets/TicketsReport';
import useCaseStudyAnimation from '../animations/useCaseStudyAnimation';
import { useLanguage } from '../i18n/language';
import { rankingFindings, reportFlow, ticketFindings, tickets } from '../content/ticketsCaseStudy';
import '../styles/project-detail.css';

const Findings = ({ items }) => {
  const { t } = useLanguage();
  return <ul className="iva-features tickets-findings">{items.map((finding) => <li key={finding.title.es} data-case-reveal><strong>{t(finding.value)}</strong><h4>{t(finding.title)}</h4><p>{t(finding.text)}</p></li>)}</ul>;
};

export default function TicketsCaseStudy() {
  const root = useRef(null);
  const { t } = useLanguage();
  useCaseStudyAnimation(root);

  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.content;
    document.title = t({ es: 'Reportes de soporte TI — Caso de estudio | Melina Gigena', en: 'IT support reports — Case study | Melina Gigena' });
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
          <p className="cs-availability"><span /> {t({ es: 'Análisis de datos · Reportes interactivos', en: 'Data analysis · Interactive reports' })}</p>
          <h1 id="case-title">{t(tickets.title)}</h1>
          <p className="cs-lead">{t({ es: 'Cinco años de soporte técnico en dos reportes conectados.', en: 'Five years of tech support in two connected reports.' })}</p>
          <p className="cs-introduction">{t({ es: 'Los hice en Power BI Desktop. El primero responde cuántos tickets entran, de qué tipo son, cuánto tardan en resolverse y qué tan conformes quedan las personas. El segundo compara a los 50 agentes y arma el ranking de cada mes.', en: 'I built them in Power BI Desktop. The first answers how many tickets come in, what they are about, how long they take to solve and how satisfied people are. The second compares the 50 agents and ranks them month by month.' })}</p>
          <p className="tickets-example"><strong>{t({ es: 'Caso práctico:', en: 'Practice case:' })}</strong> {t({ es: 'Tractchun es la empresa de ejemplo de un curso de Power BI. Los datos, nombres y fotos son del ejercicio.', en: 'Tractchun is the example company from a Power BI course. The data, names and photos come from the exercise.' })}</p>
          <div className="cs-hero-actions"><a className="button button-dark" href="#reporte">{t({ es: 'Explorar los reportes', en: 'Explore the reports' })} <Icon name="down" /></a><a className="text-link" href="#proceso">{t({ es: 'Cómo están hechos', en: 'How they’re built' })} <Icon name="down" /></a></div>
        </div>
        <div className="cs-hero-visual tickets-hero-visual"><div className="tickets-hero-cover"><ReportScreens label={t(tickets.coverAlt)} /></div><HeroHighlight>{t({ es: <>De cinco planillas de Excel a dos reportes <em>claros</em> y <em>conectados</em>.</>, en: <>From five Excel spreadsheets to two <em>clear</em>, <em>connected</em> reports.</> })}</HeroHighlight></div>
        <div className="cs-project-facts">
          <dl><div><dt>{t({ es: 'Mi participación', en: 'My role' })}</dt><dd>{t({ es: 'Preparación de datos, modelo, medidas y diseño de los reportes', en: 'Data preparation, model, measures and report design' })}</dd></div><div><dt>{t({ es: 'El desafío', en: 'The challenge' })}</dt><dd>{t({ es: 'Convertir 97.498 registros repartidos en cinco archivos en reportes que se entiendan de un vistazo', en: 'Turning 97,498 records spread across five files into reports you can read at a glance' })}</dd></div></dl>
          <ul className="project-technologies" aria-label={t({ es: 'Tecnologías del proyecto', en: 'Project technologies' })}>{tickets.technologies.map((technology) => <li key={t(technology)}>{t(technology)}</li>)}</ul>
        </div>
      </section>

      <ProjectLayers id="tickets-ti" title={tickets.title} />

      <section className="tickets-report-section" id="reporte" aria-labelledby="report-title">
        <div className="page-width"><div className="cs-section-intro"><h2 id="report-title">{t({ es: 'Usalo como', en: 'Use it like' })}<br />{t({ es: 'en Power BI.', en: 'in Power BI.' })}</h2><p>{t({ es: 'En el histórico, filtrá o tocá un gráfico para cambiar el resto. Con «Ranking Agentes» pasás al otro reporte: elegí un mes, mirá los primeros o los últimos lugares y elegí a una persona de la tabla para ver su detalle.', en: 'In the ticket history, use the slicers or tap a chart to change the rest. “Agent Ranking” takes you to the other report: pick a month, see the first or last places, and choose someone in the table to see their details.' })}</p></div></div>
        <TicketsReport />
        <div className="page-width"><p className="tickets-note">{t({ es: 'Los reportes originales se hicieron en Power BI Desktop. Esta es su versión web, reconstruida con Claude Code para que se pueda usar sin instalar nada: mismos datos, cálculos y colores.', en: 'The original reports were made in Power BI Desktop. This is their web version, rebuilt with Claude Code so anyone can use it without installing anything: same data, calculations and colors.' })}</p></div>
      </section>

      <section className="cs-section page-width" id="resultados" aria-labelledby="findings-title">
        <div className="cs-section-intro"><h2 id="findings-title">{t({ es: 'Qué cuentan', en: 'What the data' })}<br />{t({ es: 'los datos.', en: 'says.' })}</h2><p>{t({ es: 'Un reporte muestra cómo creció el soporte; el otro, quiénes lo sostuvieron mes a mes.', en: 'One report shows how support grew; the other, who kept it going month after month.' })}</p></div>
        <h3 className="tickets-findings-title">{t({ es: 'Histórico de tickets', en: 'Ticket history' })}</h3>
        <Findings items={ticketFindings} />
        <h3 className="tickets-findings-title">{t({ es: 'Ranking de agentes', en: 'Agent ranking' })}</h3>
        <Findings items={rankingFindings} />
      </section>

      <section className="cs-integration" id="proceso" aria-labelledby="process-title"><div className="page-width">
        <div className="cs-section-intro"><h2 id="process-title">{t({ es: 'De las planillas', en: 'From spreadsheets' })}<br />{t({ es: 'a los reportes.', en: 'to the reports.' })}</h2><p>{t({ es: 'Tocá cada paso para ver cómo está armado el archivo de Power BI.', en: 'Tap each step to see how the Power BI file is put together.' })}</p></div>
        <IntegrationFlow steps={reportFlow} title={{ es: 'Armado de los reportes', en: 'Building the reports' }} replayLabel={{ es: 'Repetir recorrido', en: 'Replay' }} groupLabel={{ es: 'Explorar el armado de los reportes', en: 'Explore how the reports are built' }} footnote={{ es: 'La versión web no incluye identificadores de tickets ni datos de los empleados que pidieron soporte.', en: 'The web version includes no ticket identifiers or data about the employees who asked for support.' }} />
      </div></section>

      <section className="cs-closing page-width" id="cierre" aria-labelledby="closing-title"><Icon name="asterisk" /><div><h2 id="closing-title">{t({ es: 'Del dato', en: 'From data' })}<br />{t({ es: 'a la decisión.', en: 'to decision.' })}</h2><p>{t({ es: 'Son mis primeros reportes de Power BI. Me sirvieron para practicar el camino completo: preparar los datos, modelarlos, medirlos, compararlos y mostrarlos de forma clara.', en: 'These are my first Power BI reports. They let me practice the whole path: preparing the data, modeling it, measuring it, comparing it and presenting it clearly.' })}</p><div className="cs-closing-skills"><span>Power BI</span><span>Power Query</span><span>DAX</span><span>{t({ es: 'Visualización de datos', en: 'Data visualization' })}</span></div><div className="cs-closing-actions"><a className="button button-dark" href="#reporte">{t({ es: 'Volver a los reportes', en: 'Back to the reports' })} <Icon name="up" /></a><a className="text-link" href="/#proyectos">{t({ es: 'Volver a mis proyectos', en: 'Back to my projects' })} <Icon name="arrow" /></a></div></div></section>
    </main>
    <footer className="cs-footer page-width"><a className="wordmark" href="/#inicio" aria-label={t({ es: 'Melina Gigena, inicio', en: 'Melina Gigena, home' })}>meli<span>.</span></a><p>{t({ es: 'Diseño y desarrollo por Melina Gigena.', en: 'Design and development by Melina Gigena.' })}</p><a className="text-link" href="/#contacto">{t({ es: 'Contactame', en: 'Contact me' })} <Icon name="diagonal" /></a></footer>
  </>;
}
