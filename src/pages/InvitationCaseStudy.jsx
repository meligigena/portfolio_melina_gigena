import { useEffect, useRef } from 'react';
import Header from '../components/Header';
import Icon from '../components/Icon';
import AiAgentTag from '../components/AiAgentTag';
import CaseStudyFigure from '../components/CaseStudyFigure';
import ProjectLayers from '../components/ProjectLayers';
import HeroHighlight from '../components/HeroHighlight';
import IntegrationFlow from '../components/IntegrationFlow';
import CaseStudySequence from '../components/CaseStudySequence';
import useCaseStudyAnimation from '../animations/useCaseStudyAnimation';
import { invitation, demoCaptures, workspaceCaptures, formFeatures, messageSteps, guestActions } from '../content/invitationCaseStudy';
import { useLanguage } from '../i18n/language';
import { homePath } from '../site';
import '../styles/project-detail.css';

function DemoLink() {
  const { t } = useLanguage();
  return <a className="button button-dark" href={invitation.demoURL} target="_blank" rel="noopener noreferrer">{t({ es: 'Ver demo', en: 'View demo' })} <Icon name="diagonal" /></a>;
}

const fieldTags = [
  { es: 'Grupos', en: 'Groups' }, { es: 'Generales y cortesías', en: 'Paid and complimentary' }, { es: 'Estados de pago', en: 'Payment status' },
  { es: 'Precios', en: 'Prices' }, { es: 'Bajas', en: 'Cancellations' }, { es: 'Alimentación', en: 'Dietary needs' }, { es: 'Canciones', en: 'Songs' },
];

export default function InvitationCaseStudy() {
  const root = useRef(null);
  const { t } = useLanguage();
  useCaseStudyAnimation(root);

  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.content;
    document.title = t({ es: 'XV Mía Jazmín — Caso de estudio | Melina Gigena', en: 'Mía Jazmín quinceañera — Case study | Melina Gigena' });
    if (description) description.content = t(invitation.description);
    return () => {
      document.title = previousTitle;
      if (description) description.content = previousDescription;
    };
  }, [t]);

  return <>
    <a className="skip-link" href="#contenido">{t({ es: 'Saltar al contenido', en: 'Skip to content' })}</a>
    <Header anchorBase={homePath} />
    <main id="contenido" className="case-study" ref={root}>
      <section className="cs-hero page-width" aria-labelledby="case-title">
        <div className="cs-hero-copy">
          <a className="text-link cs-back" href={`${homePath}#proyectos`}><Icon name="arrow" /> {t({ es: 'Volver al portfolio', en: 'Back to portfolio' })}</a>
          <p className="cs-availability"><span /> {t({ es: 'Demo disponible', en: 'Live demo' })}</p>
          <h1 id="case-title">{t(invitation.title)}</h1>
          <p className="cs-lead">{t({ es: 'Una invitación que conecta diseño, personas y datos.', en: 'An invitation that connects design, people and data.' })}</p>
          <p className="cs-introduction">{t({ es: 'Desarrollé una experiencia web a medida y conecté las confirmaciones con herramientas para organizar invitados y transformar sus mensajes en una presentación.', en: 'I built a custom web experience and connected the RSVPs to tools that organize guests and turn their messages into a slideshow.' })}</p>
          <div className="cs-hero-actions"><DemoLink /><a className="text-link" href="#integracion">{t({ es: 'Explorar la integración', en: 'Explore the integration' })} <Icon name="down" /></a></div>
          <p className="cs-demo-note">{t({ es: 'Demostración pública del proyecto. Los datos e importes de la demo son ilustrativos.', en: 'Public demo of the project. Data and amounts in the demo are illustrative.' })}</p>
        </div>
        <div className="cs-hero-visual"><CaseStudyFigure capture={demoCaptures.desktop} priority transitionName="cover-invitacion" hideCaption /><HeroHighlight>{t({ es: <><em>Automatizar</em> lo repetitivo, <em>facilitar</em> la gestión e <em>integrar</em> la web con Google.</>, en: <><em>Automate</em> the repetitive, <em>simplify</em> planning and <em>integrate</em> the site with Google.</> })}</HeroHighlight></div>
        <div className="cs-project-facts">
          <dl><div><dt>{t({ es: 'Mi participación', en: 'My role' })}</dt><dd>{t({ es: 'Diseño visual, frontend e integraciones', en: 'Visual design, frontend and integrations' })}</dd></div><div><dt>{t({ es: 'El desafío', en: 'The challenge' })}</dt><dd>{t({ es: 'Facilitar la organización del evento integrando la web con Google: los invitados se cargan solos y las presentaciones se generan automáticamente', en: 'Making event planning easier by integrating the site with Google: guests are added on their own and slideshows are generated automatically' })}</dd></div></dl>
          <ul className="project-technologies" aria-label={t({ es: 'Tecnologías del proyecto', en: 'Project technologies' })}>{invitation.technologies.map((technology) => <li key={technology}>{technology}</li>)}<AiAgentTag agent={invitation.aiAgent} /></ul>
        </div>
      </section>

      <ProjectLayers id="invitacion" title={invitation.title} />

      <section className="cs-integration" id="integracion" aria-labelledby="integration-title">
        <div className="page-width"><div className="cs-section-intro"><h2 id="integration-title">{t({ es: 'Una respuesta.', en: 'One reply.' })}<br />{t({ es: 'Todo un recorrido.', en: 'A whole journey.' })}</h2><p>{t({ es: 'El frontend es el punto de entrada. Apps Script conecta la información con la gestión y con un resultado listo para compartir.', en: 'The frontend is the entry point. Apps Script connects the data with management tools and a ready-to-share result.' })}</p></div>
          <IntegrationFlow title={{ es: 'Del formulario al evento', en: 'From form to event' }} replayLabel={{ es: 'Repetir recorrido', en: 'Replay' }} groupLabel={{ es: 'Explorar el flujo de integración', en: 'Explore the integration flow' }} footnote={{ es: 'El registro se automatiza. La selección de los mensajes y la generación se inician desde la planilla.', en: 'Recording is automatic. Choosing messages and generating slides start from the spreadsheet.' }} /></div>
      </section>

      <nav className="cs-section-nav page-width" aria-label={t({ es: 'Contenido del caso de estudio', en: 'Case study contents' })}><a href="#experiencia">{t({ es: 'La experiencia', en: 'The experience' })}</a><a href="#confirmacion">{t({ es: 'El formulario', en: 'The form' })}</a><a href="#gestion">{t({ es: 'Los datos', en: 'The data' })}</a><a href="#mensajes">{t({ es: 'La automatización', en: 'The automation' })}</a></nav>

      <section className="cs-experience page-width cs-section" id="experiencia" aria-labelledby="experience-title">
        <div className="cs-section-intro"><h2 id="experience-title">{t({ es: 'El diseño también', en: 'Design tells' })}<br />{t({ es: 'cuenta una historia.', en: 'a story too.' })}</h2><p>{t({ es: 'Negro, plata, brillos y tipografía expresiva: una identidad construida alrededor de la estética solicitada por la clienta.', en: 'Black, silver, glitter and expressive type: an identity built around the look the client asked for.' })}</p></div>
        <div className="cs-experience-layout">
          <div className="cs-experience-main" data-case-reveal><CaseStudyFigure capture={demoCaptures.music} /><div className="cs-experience-notes"><div><Icon name="spark" /><h3>{t({ es: 'Una entrada con intención', en: 'An entrance with intent' })}</h3><p>{t({ es: 'El sobre se abre al tocarlo y da paso al recorrido de la invitación.', en: 'The envelope opens on tap and leads into the invitation.' })}</p></div><div><Icon name="layers" /><h3>{t({ es: 'Interacción y movimiento', en: 'Interaction and motion' })}</h3><p>{t({ es: 'Un vinilo para reproducir música, brillos animados y elementos que aparecen durante la navegación.', en: 'A vinyl record that plays music, animated glitter and elements that appear as you scroll.' })}</p></div></div></div>
          <div className="cs-mobile-pair" data-case-reveal><CaseStudyFigure capture={demoCaptures.mobile} className="cs-phone" /><CaseStudyFigure capture={demoCaptures.calendar} className="cs-phone cs-phone-offset" /><p>{t({ es: 'La composición se adapta al teléfono y conserva un recorrido vertical.', en: 'The layout adapts to phones and keeps a vertical flow.' })}</p></div>
        </div>
      </section>

      <section className="cs-form-section" id="confirmacion" aria-labelledby="form-title"><div className="page-width cs-form-layout">
        <div className="cs-form-copy"><p className="section-kicker">{t({ es: 'Lógica detrás de la experiencia', en: 'The logic behind the experience' })}</p><h2 id="form-title">{t({ es: 'Confirmar también', en: 'RSVPing is also' })}<br />{t({ es: 'es organizar.', en: 'organizing.' })}</h2><p className="cs-section-summary">{t({ es: 'Un formulario dinámico reúne lo que hace falta para preparar el evento.', en: 'A dynamic form gathers everything needed to prepare the event.' })}</p><ul className="cs-form-features">{formFeatures.map((feature) => <li key={feature.title.es}><Icon name={feature.icon} /><div><h3>{t(feature.title)}</h3><p>{t(feature.text)}</p></div></li>)}</ul><p className="cs-validation-note"><Icon name="code" /> {t({ es: 'Campos obligatorios y validaciones antes del envío.', en: 'Required fields and validation before submitting.' })}</p></div>
        <div className="cs-form-image" data-case-reveal><CaseStudyFigure capture={demoCaptures.form} /></div>
      </div></section>

      <section className="cs-management page-width cs-section" id="gestion" aria-labelledby="management-title">
        <div className="cs-section-intro"><h2 id="management-title">{t({ es: 'Los datos,', en: 'Data,' })}<br />{t({ es: 'en su lugar.', en: 'in its place.' })}</h2><p>{t({ es: 'Google Apps Script recibe las confirmaciones de la web y las registra en Google Sheets para facilitar la administración.', en: 'Google Apps Script receives the RSVPs from the site and records them in Google Sheets to simplify management.' })}</p></div>
        <p className="cs-workspace-note">{t({ es: 'Capturas de una demostración con datos ficticios.', en: 'Screenshots from a demo with fictional data.' })}</p>
        <div className="cs-management-grid">
          <article className="cs-management-block" data-case-reveal>
            <div className="cs-management-copy">
              <div><span className="cs-tool-label"><Icon name="database" /> Google Sheets</span><h3>{t({ es: 'Registro centralizado', en: 'Centralized records' })}</h3></div>
              <div className="cs-management-details"><p>{t({ es: 'Invitados y grupos en una misma planilla, con la información necesaria para dar seguimiento a cada confirmación.', en: 'Guests and groups in one spreadsheet, with everything needed to follow up on each RSVP.' })}</p><ul className="cs-field-tags">{fieldTags.map((tag) => <li key={tag.es}>{t(tag)}</li>)}</ul></div>
            </div>
            <CaseStudyFigure capture={workspaceCaptures.confirmations} />
          </article>
          <article className="cs-guest-management" aria-labelledby="guest-management-title" data-case-reveal>
            <div className="cs-guest-heading"><div><span className="cs-tool-label"><Icon name="branch" /> Google Sheets + Apps Script</span><h3 id="guest-management-title">{t({ es: 'Gestión de invitados', en: 'Guest management' })}</h3></div><p>{t({ es: 'Además del registro automático, desarrollé herramientas para administrar invitados, controlar estados y mantener la información organizada desde la planilla.', en: 'Besides automatic recording, I built tools to manage guests, track statuses and keep the data organized from the spreadsheet.' })}</p></div>
            <CaseStudySequence label={{ es: 'Explorar la gestión de invitados', en: 'Explore guest management' }} steps={guestActions} numbered={false} />
            <p className="cs-sequence-note">{t({ es: '“Restablecer orden por grupo” permite volver a organizar la lista. Estas acciones se realizan desde el menú de la planilla.', en: '“Reset order by group” reorganizes the list. These actions run from the spreadsheet menu.' })}</p>
          </article>
          <article className="cs-management-block" data-case-reveal>
            <div className="cs-management-copy">
              <div><span className="cs-tool-label"><Icon name="chart" /> {t({ es: 'Resumen de la información', en: 'Data summary' })}</span><h3>{t({ es: 'Una lectura del conjunto', en: 'The big picture' })}</h3></div>
              <div className="cs-management-details"><p>{t({ es: 'Un panel reúne los totales y distribuciones para consultar el estado de la organización.', en: 'A dashboard brings together totals and breakdowns to check how planning is going.' })}</p><ul className="cs-indicator-list"><li><Icon name="layers" /><span>{t({ es: 'Confirmaciones y asistentes', en: 'RSVPs and attendees' })}</span></li><li><Icon name="chart" /><span>{t({ es: 'Pagos y tipos de invitación', en: 'Payments and invitation types' })}</span></li><li><Icon name="database" /><span>{t({ es: 'Requerimientos alimentarios', en: 'Dietary requirements' })}</span></li></ul></div>
            </div>
            <CaseStudyFigure capture={workspaceCaptures.statistics} />
          </article>
        </div>
      </section>

      <section className="cs-messages" id="mensajes" aria-labelledby="messages-title"><div className="page-width">
        <div className="cs-section-intro"><h2 id="messages-title">{t({ es: 'De los mensajes', en: 'From messages' })}<br />{t({ es: 'a las diapositivas.', en: 'to slides.' })}</h2><p>{t({ es: 'Lo que los invitados escriben en la web puede convertirse en una presentación para proyectar durante el evento.', en: 'What guests write on the site can become a slideshow to project during the event.' })}</p></div>
        <CaseStudySequence label={{ es: 'Explorar la generación de la presentación', en: 'Explore slideshow generation' }} steps={messageSteps} />
        <p className="cs-demo-controls-note">{t({ es: 'Recorrido demostrativo del proceso: selección en Sheets, automatización con Apps Script y resultado en Slides.', en: 'A walkthrough of the process: selection in Sheets, automation with Apps Script and the result in Slides.' })}</p>
      </div></section>

      <section className="cs-closing page-width" id="cierre" aria-labelledby="closing-title"><Icon name="asterisk" /><div><h2 id="closing-title">{t({ es: 'Diseño que se conecta', en: 'Design connected' })}<br />{t({ es: 'con una solución.', en: 'to a solution.' })}</h2><p>{t({ es: 'Este proyecto me permitió integrar frontend, lógica de negocio, manejo de datos y automatización: una experiencia para los invitados y herramientas prácticas para organizar el evento.', en: 'This project let me combine frontend, business logic, data handling and automation: an experience for guests and practical tools to organize the event.' })}</p><div className="cs-closing-skills"><span>{t({ es: 'Experiencia de usuario', en: 'User experience' })}</span><span>{t({ es: 'Lógica funcional', en: 'Business logic' })}</span><span>{t({ es: 'Integración de herramientas', en: 'Tool integration' })}</span></div><div className="cs-closing-actions"><DemoLink /><a className="text-link" href={`${homePath}#proyectos`}>{t({ es: 'Volver a mis proyectos', en: 'Back to my projects' })} <Icon name="arrow" /></a></div></div></section>
    </main>
    <footer className="cs-footer page-width"><a className="wordmark" href={`${homePath}#inicio`} aria-label={t({ es: 'Melina Gigena, inicio', en: 'Melina Gigena, home' })}>meli<span>.</span></a><p>{t({ es: 'Diseño y desarrollo por Melina Gigena.', en: 'Design and development by Melina Gigena.' })}</p><a className="text-link" href={`${homePath}#contacto`}>{t({ es: 'Contactame', en: 'Contact me' })} <Icon name="diagonal" /></a></footer>
  </>;
}
