import { useEffect, useRef } from 'react';
import Header from '../components/Header';
import Icon from '../components/Icon';
import CaseStudyFigure from '../components/CaseStudyFigure';
import CaseStudySequence from '../components/CaseStudySequence';
import SlotSimulator from '../components/glowside/SlotSimulator';
import StateMachine from '../components/glowside/StateMachine';
import DemoAccess from '../components/glowside/DemoAccess';
import useCaseStudyAnimation from '../animations/useCaseStudyAnimation';
import { glowside, siteCaptures, bookingSteps, adminSteps, mobileCaptures, highlights } from '../content/glowsideCaseStudy';
import '../styles/project-detail.css';
import '../styles/glowside.css';

export default function GlowsideCaseStudy() {
  const root = useRef(null);
  useCaseStudyAnimation(root);

  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.content;
    document.title = 'Glowside — Caso de estudio | Melina Gigena';
    if (description) description.content = glowside.description;
    return () => {
      document.title = previousTitle;
      if (description) description.content = previousDescription;
    };
  }, []);

  return <>
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <Header anchorBase="/" />
    <main id="contenido" className="case-study gs-case" ref={root}>
      <section className="cs-hero page-width" aria-labelledby="case-title">
        <div className="cs-hero-copy">
          <a className="text-link cs-back" href="/#proyectos"><Icon name="arrow" /> Volver al portfolio</a>
          <p className="cs-availability"><span /> MVP · Demo disponible</p>
          <h1 id="case-title">{glowside.title}</h1>
          <p className="cs-lead">Un sistema de turnos pensado para una consulta real.</p>
          <p className="cs-introduction">Diseñé y desarrollé una plataforma para una clínica de medicina estética en Córdoba: los pacientes conocen los tratamientos y reservan solos, y la doctora gestiona agenda, horarios y contenido desde su propio panel.</p>
          <div className="cs-hero-actions">
            <a className="button button-dark" href={glowside.demoURL} target="_blank" rel="noopener noreferrer">Ver sitio demo <Icon name="diagonal" /></a>
            <a className="button gs-button-outline" href={glowside.adminURL} target="_blank" rel="noopener noreferrer">Abrir panel <Icon name="diagonal" /></a>
          </div>
          <a className="text-link gs-hero-access" href="#acceso">Usuario y contraseña de prueba <Icon name="down" /></a>
        </div>
        <div className="cs-hero-visual gs-hero-visual"><CaseStudyFigure capture={siteCaptures.home} priority transitionName="cover-glowside" /><span className="cs-visual-note"><Icon name="spark" /> Sitio + reservas + panel</span></div>
        <div className="cs-project-facts">
          <dl><div><dt>Mi participación</dt><dd>Diseño, frontend, lógica de reservas y panel de administración</dd></div><div><dt>El desafío</dt><dd>Que reservar sea simple para el paciente sin perder el control de la agenda</dd></div></dl>
          <ul className="project-technologies" aria-label="Tecnologías del proyecto">{glowside.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
        </div>
      </section>

      <section className="gs-overview" aria-labelledby="overview-title">
        <div className="page-width">
          <div className="cs-section-intro"><h2 id="overview-title">Dos experiencias,<br />un mismo sistema.</h2><p>Lo que la doctora cambia en el panel se refleja de inmediato en el sitio: horarios, precios, tratamientos, novedades y textos.</p></div>
          <div className="gs-overview-grid">
            <article className="gs-side" data-case-reveal><span className="cs-tool-label"><Icon name="pin" /> Sitio público</span><h3>Para pacientes</h3><ul><li>Catálogo de tratamientos con buscador y filtros</li><li>Reserva online en 4 pasos</li><li>Pedidos de suplementos para retirar en el consultorio</li><li>Contacto por WhatsApp con mensaje precargado</li></ul></article>
            <article className="gs-side is-dark" data-case-reveal><span className="cs-tool-label"><Icon name="database" /> Panel /admin</span><h3>Para el consultorio</h3><ul><li>Agenda tipo calendario y lista de turnos</li><li>Confirmar solicitudes, reprogramar y marcar señas</li><li>Horarios, feriados, bloqueos y jornadas de depilación</li><li>Tratamientos, productos, novedades y textos editables</li></ul></article>
          </div>
          <ul className="gs-highlights">{highlights.map((item) => <li key={item.label} data-case-reveal><strong>{item.value}</strong><span>{item.label}</span></li>)}</ul>
        </div>
      </section>

      <nav className="cs-section-nav page-width" aria-label="Contenido del caso de estudio"><a href="#sitio">El sitio</a><a href="#reserva">La reserva</a><a href="#disponibilidad">Disponibilidad</a><a href="#panel">El panel</a><a href="#acceso">Probar la demo</a></nav>

      <section className="cs-section page-width" id="sitio" aria-labelledby="site-title">
        <div className="cs-section-intro"><h2 id="site-title">Una identidad<br />que se siente propia.</h2><p>Paleta oliva, piedra y lino tomada del Instagram de la marca, tipografía Bodoni Moda y fotos en arco. Animaciones suaves que se desactivan si el dispositivo pide reducir el movimiento.</p></div>
        <div className="gs-site-grid">
          <div data-case-reveal><CaseStudyFigure capture={siteCaptures.treatments} /></div>
          <div data-case-reveal><CaseStudyFigure capture={siteCaptures.treatmentDetail} /></div>
        </div>
        <div className="gs-phones" data-case-reveal>
          <div className="gs-phones-copy"><span className="cs-tool-label"><Icon name="layers" /> Celular primero</span><h3>Pensado para el teléfono</h3><p>La mayoría de los pacientes llega desde Instagram en el celular. Todas las páginas, incluido el panel, se adaptan al ancho del teléfono sin desplazamiento lateral.</p></div>
          <div className="gs-phones-row">{mobileCaptures.map((capture) => <CaseStudyFigure key={capture.title} capture={capture} className="cs-phone" />)}</div>
        </div>
      </section>

      <section className="gs-booking" id="reserva" aria-labelledby="booking-title"><div className="page-width">
        <div className="cs-section-intro"><h2 id="booking-title">Reservar en<br />cuatro pasos.</h2><p>Recorré el flujo real del paciente, desde elegir el tratamiento hasta recibir el código del turno.</p></div>
        <CaseStudySequence label="Explorar los pasos de la reserva" steps={bookingSteps} className="cs-sequence-many" />
        <p className="cs-demo-controls-note">Capturas reales de la demo, con datos de contacto ficticios.</p>
      </div></section>

      <section className="cs-section page-width" id="disponibilidad" aria-labelledby="slots-title">
        <div className="cs-section-intro"><h2 id="slots-title">¿Por qué se ofrece<br />ese horario?</h2><p>Detrás del calendario hay reglas de negocio. Probalas: cambiá la duración o desactivá una regla y mirá cómo cambian los horarios disponibles.</p></div>
        <div data-case-reveal><SlotSimulator /></div>
        <p className="cs-demo-controls-note">Simulación simplificada de la lógica real, que también contempla feriados, días especiales, jornadas y reservas hasta 60 días hacia adelante. Toda la hora se calcula en zona horaria de Córdoba.</p>
      </section>

      <section className="gs-admin" id="panel" aria-labelledby="admin-title"><div className="page-width">
        <div className="cs-section-intro"><h2 id="admin-title">El consultorio,<br />en un panel.</h2><p>Un espacio para que la doctora y su equipo gestionen el día a día sin depender de nadie.</p></div>
        <CaseStudySequence label="Explorar las secciones del panel" steps={adminSteps} numbered={false} className="cs-sequence-many" />
        <p className="cs-demo-controls-note">Pacientes, turnos, pedidos y montos de la demo son ficticios.</p>
      </div></section>

      <section className="cs-section page-width" id="estados" aria-labelledby="states-title">
        <div className="cs-section-intro"><h2 id="states-title">Cada turno<br />tiene su recorrido.</h2><p>Los estados siguen reglas claras: solo los pendientes y confirmados ocupan horario, y cancelar libera el lugar al instante para la reserva online. Probá moverlo.</p></div>
        <div data-case-reveal><StateMachine /></div>
      </section>

      <section className="gs-access-section" id="acceso" aria-labelledby="access-title"><div className="page-width">
        <div className="cs-section-intro"><h2 id="access-title">Probalo vos.</h2><p>La demo es pública: reservá un turno en el sitio y después buscalo en el panel para confirmarlo, reprogramarlo o marcar la seña.</p></div>
        <DemoAccess />
      </div></section>

      <section className="cs-closing page-width" id="cierre" aria-labelledby="closing-title"><Icon name="asterisk" /><div><h2 id="closing-title">De la necesidad<br />al producto.</h2><p>Glowside reúne diseño de interfaz, reglas de negocio y pruebas automatizadas: la disponibilidad, los precios y los estados viven en una capa de dominio independiente, cubierta con Vitest, y los flujos completos se prueban con Playwright en computadora y celular. El próximo paso es sumar una base de datos central y usuarios reales.</p><div className="cs-closing-skills"><span>Producto</span><span>Reglas de negocio</span><span>Experiencia de usuario</span><span>Testing</span></div><div className="cs-closing-actions"><a className="button button-dark" href={glowside.demoURL} target="_blank" rel="noopener noreferrer">Ver sitio demo <Icon name="diagonal" /></a><a className="text-link" href="/#proyectos">Volver a mis proyectos <Icon name="arrow" /></a></div></div></section>
    </main>
    <footer className="cs-footer page-width"><a className="wordmark" href="/#inicio" aria-label="Melina Gigena, inicio">meli<span>.</span></a><p>Diseño y desarrollo por Melina Gigena.</p><a className="text-link" href="/#contacto">Contactame <Icon name="diagonal" /></a></footer>
  </>;
}
