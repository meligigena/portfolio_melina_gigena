import { useEffect, useRef } from 'react';
import Header from '../components/Header';
import Icon from '../components/Icon';
import AiAgentTag from '../components/AiAgentTag';
import CaseStudyFigure from '../components/CaseStudyFigure';
import ProjectLayers from '../components/ProjectLayers';
import HeroHighlight from '../components/HeroHighlight';
import CaseStudySequence from '../components/CaseStudySequence';
import SlotSimulator from '../components/glowside/SlotSimulator';
import StateMachine from '../components/glowside/StateMachine';
import DemoAccess from '../components/glowside/DemoAccess';
import useCaseStudyAnimation from '../animations/useCaseStudyAnimation';
import { useLanguage } from '../i18n/language';
import { homePath } from '../site';
import { glowside, siteCaptures, bookingSteps, adminSteps, mobileCaptures, highlights } from '../content/glowsideCaseStudy';
import '../styles/project-detail.css';
import '../styles/glowside.css';

const patientFeatures = [
  { es: 'Catálogo de tratamientos con buscador y filtros', en: 'Treatment catalog with search and filters' },
  { es: 'Reserva online en 4 pasos', en: 'Online booking in 4 steps' },
  { es: 'Pedidos de suplementos para retirar en el consultorio', en: 'Supplement orders for pickup at the clinic' },
  { es: 'Contacto por WhatsApp con mensaje precargado', en: 'WhatsApp contact with a prefilled message' },
];
const clinicFeatures = [
  { es: 'Agenda tipo calendario y lista de turnos', en: 'Calendar view and appointment list' },
  { es: 'Confirmar solicitudes, reprogramar y marcar señas', en: 'Confirm requests, reschedule and mark deposits' },
  { es: 'Horarios, feriados, bloqueos y jornadas de depilación', en: 'Hours, holidays, blocks and hair-removal days' },
  { es: 'Tratamientos, productos, novedades y textos editables', en: 'Editable treatments, products, news and copy' },
];

export default function GlowsideCaseStudy() {
  const root = useRef(null);
  const { t } = useLanguage();
  useCaseStudyAnimation(root);

  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.content;
    document.title = t({ es: 'Glowside — Caso de estudio | Melina Gigena', en: 'Glowside — Case study | Melina Gigena' });
    if (description) description.content = t(glowside.description);
    return () => {
      document.title = previousTitle;
      if (description) description.content = previousDescription;
    };
  }, [t]);

  const demoButton = <a className="button button-dark" href={glowside.demoURL} target="_blank" rel="noopener noreferrer">{t({ es: 'Ver sitio demo', en: 'View demo site' })} <Icon name="diagonal" /></a>;

  return <>
    <a className="skip-link" href="#contenido">{t({ es: 'Saltar al contenido', en: 'Skip to content' })}</a>
    <Header anchorBase={homePath} />
    <main id="contenido" className="case-study gs-case" ref={root}>
      <section className="cs-hero page-width" aria-labelledby="case-title">
        <div className="cs-hero-copy">
          <a className="text-link cs-back" href={`${homePath}#proyectos`}><Icon name="arrow" /> {t({ es: 'Volver al portfolio', en: 'Back to portfolio' })}</a>
          <p className="cs-availability"><span /> {t({ es: 'MVP · Demo disponible', en: 'MVP · Live demo' })}</p>
          <h1 id="case-title">{t(glowside.title)}</h1>
          <p className="cs-lead">{t({ es: 'Un sistema de turnos pensado para una consulta real.', en: 'A booking system designed for a real practice.' })}</p>
          <p className="cs-introduction">{t({ es: 'Diseñé y desarrollé una plataforma para una clínica de medicina estética en Córdoba: los pacientes conocen los tratamientos y reservan solos, y la doctora gestiona agenda, horarios y contenido desde su propio panel.', en: 'I designed and built a platform for an aesthetic medicine clinic in Córdoba: patients browse treatments and book on their own, and the doctor manages her calendar, hours and content from her own panel.' })}</p>
          <div className="cs-hero-actions">
            {demoButton}
            <a className="button gs-button-outline" href={glowside.adminURL} target="_blank" rel="noopener noreferrer">{t({ es: 'Abrir panel', en: 'Open panel' })} <Icon name="diagonal" /></a>
          </div>
          <a className="text-link gs-hero-access" href="#acceso">{t({ es: 'Usuario y contraseña de prueba', en: 'Demo username and password' })} <Icon name="down" /></a>
        </div>
        <div className="cs-hero-visual gs-hero-visual"><CaseStudyFigure capture={siteCaptures.home} priority transitionName="cover-glowside" hideCaption /><HeroHighlight>{t({ es: <>De turnos por WhatsApp y procesos manuales a un sistema <em>centralizado</em> y <em>automatizado</em>.</>, en: <>From WhatsApp bookings and manual work to one <em>centralized</em>, <em>automated</em> system.</> })}</HeroHighlight></div>
        <div className="cs-project-facts">
          <dl><div><dt>{t({ es: 'Mi participación', en: 'My role' })}</dt><dd>{t({ es: 'Diseño, frontend, lógica de reservas y panel de administración', en: 'Design, frontend, booking logic and admin panel' })}</dd></div><div><dt>{t({ es: 'El desafío', en: 'The challenge' })}</dt><dd>{t({ es: 'Detecté una oportunidad de negocio: pasar de turnos por WhatsApp y procesos manuales a un sistema centralizado y automatizado', en: 'I spotted a business opportunity: moving from WhatsApp bookings and manual processes to one centralized, automated system' })}</dd></div></dl>
          <ul className="project-technologies" aria-label={t({ es: 'Tecnologías del proyecto', en: 'Project technologies' })}>{glowside.technologies.map((technology) => <li key={technology}>{technology}</li>)}<AiAgentTag agent={glowside.aiAgent} /></ul>
        </div>
      </section>

      <ProjectLayers id="glowside" title={glowside.title} />

      <section className="gs-overview" aria-labelledby="overview-title">
        <div className="page-width">
          <div className="cs-section-intro"><h2 id="overview-title">{t({ es: 'Dos experiencias,', en: 'Two experiences,' })}<br />{t({ es: 'un mismo sistema.', en: 'one system.' })}</h2><p>{t({ es: 'Lo que la doctora cambia en el panel se refleja de inmediato en el sitio: horarios, precios, tratamientos, novedades y textos.', en: 'What the doctor changes in the panel shows up on the site right away: hours, prices, treatments, news and copy.' })}</p></div>
          <div className="gs-overview-grid">
            <article className="gs-side" data-case-reveal><span className="cs-tool-label"><Icon name="pin" /> {t({ es: 'Sitio público', en: 'Public site' })}</span><h3>{t({ es: 'Para pacientes', en: 'For patients' })}</h3><ul>{patientFeatures.map((item) => <li key={item.es}>{t(item)}</li>)}</ul></article>
            <article className="gs-side is-dark" data-case-reveal><span className="cs-tool-label"><Icon name="database" /> {t({ es: 'Panel /admin', en: 'Admin panel' })}</span><h3>{t({ es: 'Para el consultorio', en: 'For the clinic' })}</h3><ul>{clinicFeatures.map((item) => <li key={item.es}>{t(item)}</li>)}</ul></article>
          </div>
          <ul className="gs-highlights">{highlights.map((item) => <li key={item.value} data-case-reveal><strong>{item.value}</strong><span>{t(item.label)}</span></li>)}</ul>
        </div>
      </section>

      <nav className="cs-section-nav page-width" aria-label={t({ es: 'Contenido del caso de estudio', en: 'Case study contents' })}><a href="#sitio">{t({ es: 'El sitio', en: 'The site' })}</a><a href="#reserva">{t({ es: 'La reserva', en: 'Booking' })}</a><a href="#disponibilidad">{t({ es: 'Disponibilidad', en: 'Availability' })}</a><a href="#panel">{t({ es: 'El panel', en: 'The panel' })}</a><a href="#acceso">{t({ es: 'Probar la demo', en: 'Try the demo' })}</a></nav>

      <section className="cs-section page-width" id="sitio" aria-labelledby="site-title">
        <div className="cs-section-intro"><h2 id="site-title">{t({ es: 'Una identidad', en: 'An identity' })}<br />{t({ es: 'que se siente propia.', en: 'that feels its own.' })}</h2><p>{t({ es: 'Paleta oliva, piedra y lino tomada del Instagram de la marca, tipografía Bodoni Moda y fotos en arco. Animaciones suaves que se desactivan si el dispositivo pide reducir el movimiento.', en: 'An olive, stone and linen palette taken from the brand’s Instagram, Bodoni Moda type and arched photos. Gentle animations that switch off when the device asks for reduced motion.' })}</p></div>
        <div className="gs-site-grid">
          <div data-case-reveal><CaseStudyFigure capture={siteCaptures.treatments} /></div>
          <div data-case-reveal><CaseStudyFigure capture={siteCaptures.treatmentDetail} /></div>
        </div>
        <div className="gs-phones" data-case-reveal>
          <div className="gs-phones-copy"><span className="cs-tool-label"><Icon name="layers" /> {t({ es: 'Celular primero', en: 'Mobile first' })}</span><h3>{t({ es: 'Pensado para el teléfono', en: 'Designed for phones' })}</h3><p>{t({ es: 'La mayoría de los pacientes llega desde Instagram en el celular. Todas las páginas, incluido el panel, se adaptan al ancho del teléfono sin desplazamiento lateral.', en: 'Most patients arrive from Instagram on their phones. Every page, including the panel, fits the phone width with no sideways scrolling.' })}</p></div>
          <div className="gs-phones-row">{mobileCaptures.map((capture) => <CaseStudyFigure key={capture.title.es} capture={capture} className="cs-phone" />)}</div>
        </div>
      </section>

      <section className="gs-booking" id="reserva" aria-labelledby="booking-title"><div className="page-width">
        <div className="cs-section-intro"><h2 id="booking-title">{t({ es: 'Reservar en', en: 'Booking in' })}<br />{t({ es: 'cuatro pasos.', en: 'four steps.' })}</h2><p>{t({ es: 'Recorré el flujo real del paciente, desde elegir el tratamiento hasta recibir el código del turno.', en: 'Walk through the real patient flow, from choosing a treatment to getting a booking code.' })}</p></div>
        <CaseStudySequence label={{ es: 'Explorar los pasos de la reserva', en: 'Explore the booking steps' }} steps={bookingSteps} className="cs-sequence-many" />
        <p className="cs-demo-controls-note">{t({ es: 'Capturas reales de la demo, con datos de contacto ficticios.', en: 'Real demo screenshots, with fictional contact details.' })}</p>
      </div></section>

      <section className="cs-section page-width" id="disponibilidad" aria-labelledby="slots-title">
        <div className="cs-section-intro"><h2 id="slots-title">{t({ es: '¿Por qué se ofrece', en: 'Why is that slot' })}<br />{t({ es: 'ese horario?', en: 'on offer?' })}</h2><p>{t({ es: 'Detrás del calendario hay reglas de negocio. Probalas: cambiá la duración o desactivá una regla y mirá cómo cambian los horarios disponibles.', en: 'Business rules sit behind the calendar. Try them: change the duration or switch off a rule and watch the available slots change.' })}</p></div>
        <div data-case-reveal><SlotSimulator /></div>
        <p className="cs-demo-controls-note">{t({ es: 'Simulación simplificada de la lógica real, que también contempla feriados, días especiales, jornadas y reservas hasta 60 días hacia adelante. Toda la hora se calcula en zona horaria de Córdoba.', en: 'A simplified simulation of the real logic, which also handles holidays, special days, removal days and bookings up to 60 days ahead. All times use the Córdoba time zone.' })}</p>
      </section>

      <section className="gs-admin" id="panel" aria-labelledby="admin-title"><div className="page-width">
        <div className="cs-section-intro"><h2 id="admin-title">{t({ es: 'El consultorio,', en: 'The clinic,' })}<br />{t({ es: 'en un panel.', en: 'in one panel.' })}</h2><p>{t({ es: 'Un espacio para que la doctora y su equipo gestionen el día a día sin depender de nadie.', en: 'A space for the doctor and her team to run the day-to-day on their own.' })}</p></div>
        <CaseStudySequence label={{ es: 'Explorar las secciones del panel', en: 'Explore the panel sections' }} steps={adminSteps} numbered={false} className="cs-sequence-many" />
        <p className="cs-demo-controls-note">{t({ es: 'Pacientes, turnos, pedidos y montos de la demo son ficticios.', en: 'Patients, appointments, orders and amounts in the demo are fictional.' })}</p>
      </div></section>

      <section className="cs-section page-width" id="estados" aria-labelledby="states-title">
        <div className="cs-section-intro"><h2 id="states-title">{t({ es: 'Cada turno', en: 'Every appointment' })}<br />{t({ es: 'tiene su recorrido.', en: 'has its path.' })}</h2><p>{t({ es: 'Los estados siguen reglas claras: solo los pendientes y confirmados ocupan horario, y cancelar libera el lugar al instante para la reserva online. Probá moverlo.', en: 'Statuses follow clear rules: only pending and confirmed appointments hold a slot, and cancelling frees it instantly for online booking. Try moving one.' })}</p></div>
        <div data-case-reveal><StateMachine /></div>
      </section>

      <section className="gs-access-section" id="acceso" aria-labelledby="access-title"><div className="page-width">
        <div className="cs-section-intro"><h2 id="access-title">{t({ es: 'Probalo vos.', en: 'Try it yourself.' })}</h2><p>{t({ es: 'La demo es pública: reservá un turno en el sitio y después buscalo en el panel para confirmarlo, reprogramarlo o marcar la seña.', en: 'The demo is public: book an appointment on the site, then find it in the panel to confirm it, reschedule it or mark the deposit.' })}</p></div>
        <DemoAccess />
      </div></section>

      <section className="cs-closing page-width" id="cierre" aria-labelledby="closing-title"><Icon name="asterisk" /><div><h2 id="closing-title">{t({ es: 'De la necesidad', en: 'From need' })}<br />{t({ es: 'al producto.', en: 'to product.' })}</h2><p>{t({ es: 'Glowside reúne diseño de interfaz, reglas de negocio y pruebas automatizadas: la disponibilidad, los precios y los estados viven en una capa de dominio independiente, cubierta con Vitest, y los flujos completos se prueban con Playwright en computadora y celular. El próximo paso es sumar una base de datos central y usuarios reales.', en: 'Glowside brings together interface design, business rules and automated testing: availability, pricing and statuses live in an independent domain layer covered with Vitest, and full flows are tested with Playwright on desktop and mobile. The next step is a central database and real user accounts.' })}</p><div className="cs-closing-skills"><span>{t({ es: 'Producto', en: 'Product' })}</span><span>{t({ es: 'Reglas de negocio', en: 'Business rules' })}</span><span>{t({ es: 'Experiencia de usuario', en: 'User experience' })}</span><span>Testing</span></div><div className="cs-closing-actions">{demoButton}<a className="text-link" href={`${homePath}#proyectos`}>{t({ es: 'Volver a mis proyectos', en: 'Back to my projects' })} <Icon name="arrow" /></a></div></div></section>
    </main>
    <footer className="cs-footer page-width"><a className="wordmark" href={`${homePath}#inicio`} aria-label={t({ es: 'Melina Gigena, inicio', en: 'Melina Gigena, home' })}>meli<span>.</span></a><p>{t({ es: 'Diseño y desarrollo por Melina Gigena.', en: 'Design and development by Melina Gigena.' })}</p><a className="text-link" href={`${homePath}#contacto`}>{t({ es: 'Contactame', en: 'Contact me' })} <Icon name="diagonal" /></a></footer>
  </>;
}
