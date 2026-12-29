import { useEffect, useRef } from 'react';
import Header from '../components/Header';
import Icon from '../components/Icon';
import AiAgentTag from '../components/AiAgentTag';
import CaseStudyFigure from '../components/CaseStudyFigure';
import ProjectLayers from '../components/ProjectLayers';
import CaseStudySequence from '../components/CaseStudySequence';
import IntegrationFlow from '../components/IntegrationFlow';
import useCaseStudyAnimation from '../animations/useCaseStudyAnimation';
import { useLanguage } from '../i18n/language';
import { homePath } from '../site';
import { prettyOdd, prettyOddAdmin, prettyOddCatalog, prettyOddFlow, prettyOddHome, prettyOddMobile } from '../content/prettyOddCaseStudy';
import '../styles/project-detail.css';
import '../styles/glowside.css';

export default function PrettyOddCaseStudy() {
  const root = useRef(null);
  const { t } = useLanguage();
  useCaseStudyAnimation(root);

  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.content;
    document.title = t({ es: 'Pretty Odd — Caso de estudio | Melina Gigena', en: 'Pretty Odd — Case study | Melina Gigena' });
    if (description) description.content = t(prettyOdd.description);
    return () => {
      document.title = previousTitle;
      if (description) description.content = previousDescription;
    };
  }, [t]);

  const visit = <a className="button button-dark" href={prettyOdd.url} target="_blank" rel="noopener noreferrer">{t({ es: 'Visitar la tienda', en: 'Visit the store' })} <Icon name="diagonal" /></a>;

  return <>
    <a className="skip-link" href="#contenido">{t({ es: 'Saltar al contenido', en: 'Skip to content' })}</a>
    <Header anchorBase={homePath} />
    <main id="contenido" className="case-study gs-case po-case" ref={root}>
      <section className="cs-hero page-width" aria-labelledby="case-title">
        <div className="cs-hero-copy">
          <a className="text-link cs-back" href={`${homePath}#proyectos`}><Icon name="arrow" /> {t({ es: 'Volver al portfolio', en: 'Back to portfolio' })}</a>
          <p className="cs-availability"><span /> {t({ es: 'Tienda publicada', en: 'Live store' })}</p>
          <h1 id="case-title">{t(prettyOdd.title)}</h1>
          <p className="cs-lead">{t(prettyOdd.description)}</p>
          <p className="cs-introduction">{t({ es: 'Desarrollé una tienda a medida con 67 artículos. El pedido se arma en el carrito y llega por WhatsApp ya escrito, para coordinar ahí el pago y la entrega.', en: 'I built a custom store with 67 items. The order is put together in the cart and arrives on WhatsApp already written, so payment and delivery are arranged there.' })}</p>
          <div className="cs-hero-actions">{visit}<a className="text-link" href="#pedido">{t({ es: 'Cómo llega un pedido', en: 'How an order arrives' })} <Icon name="down" /></a></div>
        </div>
        <div className="cs-hero-visual"><CaseStudyFigure capture={prettyOddHome} priority transitionName="cover-pretty-odd" hideCaption /></div>
        <div className="cs-project-facts">
          <dl><div><dt>{t({ es: 'La solución', en: 'The solution' })}</dt><dd>{t({ es: 'Tienda a medida, carrito, pedidos por WhatsApp y panel de administración', en: 'Custom store, cart, WhatsApp orders and admin panel' })}</dd></div><div><dt>{t({ es: 'El desafío', en: 'The challenge' })}</dt><dd>{t({ es: 'Pasar de tomar pedidos a mano a tener un catálogo donde cada persona arma su pedido sola, sin perder el trato directo por WhatsApp', en: 'Moving from taking orders by hand to a catalog where customers build their own order, without losing the personal contact on WhatsApp' })}</dd></div></dl>
          <ul className="project-technologies" aria-label={t({ es: 'Tecnologías del proyecto', en: 'Project technologies' })}>{prettyOdd.technologies.map((technology) => <li key={technology}>{technology}</li>)}<AiAgentTag agent={prettyOdd.aiAgent} /></ul>
        </div>
      </section>

      <ProjectLayers id="pretty-odd" title={prettyOdd.title} />

      <section className="gs-overview" aria-labelledby="overview-title">
        <div className="page-width">
          <div className="cs-section-intro"><h2 id="overview-title">{t({ es: 'Una tienda para comprar,', en: 'A store to buy from,' })}<br />{t({ es: 'un panel para manejarla.', en: 'a panel to run it.' })}</h2><p>{t({ es: 'Quien compra arma su pedido sin esperar respuesta. Quien vende tiene todo en un solo lugar.', en: 'Buyers put their order together without waiting for a reply. The seller has everything in one place.' })}</p></div>
          <div className="gs-overview-grid">
            <article className="gs-side" data-case-reveal><span className="cs-tool-label"><Icon name="cart" /> {t({ es: 'Tienda', en: 'Store' })}</span><h3>{t({ es: 'Para quien compra', en: 'For customers' })}</h3><ul>
              <li>{t({ es: 'Filtros por categoría y por varios materiales a la vez', en: 'Filters by category and by several materials at once' })}</li>
              <li>{t({ es: 'Orden por precio o por más reciente', en: 'Sorting by price or newest' })}</li>
              <li>{t({ es: 'Links que conservan los filtros elegidos, para compartir', en: 'Links that keep the chosen filters, ready to share' })}</li>
              <li>{t({ es: 'Elección de color en los artículos que lo requieren', en: 'Color choice on the items that need it' })}</li>
            </ul></article>
            <article className="gs-side is-dark" data-case-reveal><span className="cs-tool-label"><Icon name="database" /> {t({ es: 'Panel privado', en: 'Private panel' })}</span><h3>{t({ es: 'Para quien vende', en: 'For the seller' })}</h3><ul>
              <li>{t({ es: 'Artículos del catálogo', en: 'Catalog items' })}</li>
              <li>{t({ es: 'Precios', en: 'Prices' })}</li>
              <li>{t({ es: 'Promociones', en: 'Offers' })}</li>
              <li>{t({ es: 'Pedidos', en: 'Orders' })}</li>
            </ul></article>
          </div>
        </div>
      </section>

      <nav className="cs-section-nav page-width" aria-label={t({ es: 'Contenido del caso de estudio', en: 'Case study contents' })}><a href="#catalogo">{t({ es: 'La tienda', en: 'The store' })}</a><a href="#pedido">{t({ es: 'El pedido', en: 'The order' })}</a><a href="#panel">{t({ es: 'El panel', en: 'The panel' })}</a><a href="#celular">{t({ es: 'En el celular', en: 'On mobile' })}</a></nav>

      <section className="gs-booking" id="catalogo" aria-labelledby="catalog-title"><div className="page-width">
        <div className="cs-section-intro"><h2 id="catalog-title">{t({ es: 'Del catálogo', en: 'From the catalog' })}<br />{t({ es: 'al carrito.', en: 'to the cart.' })}</h2><p>{t({ es: 'Tres momentos de una compra, en la tienda publicada.', en: 'Three moments of a purchase, in the live store.' })}</p></div>
        <CaseStudySequence label={{ es: 'Explorar la tienda', en: 'Explore the store' }} steps={prettyOddCatalog} />
        <p className="cs-demo-controls-note">{t({ es: 'Capturas reales de prettyoddaccesorios.com, tomadas en diciembre de 2026. Artículos y precios pueden cambiar.', en: 'Real screenshots of prettyoddaccesorios.com, taken in December 2026. Items and prices may change.' })}</p>
      </div></section>

      <section className="cs-integration po-flow" id="pedido" aria-labelledby="flow-title"><div className="page-width">
        <div className="cs-section-intro"><h2 id="flow-title">{t({ es: 'Un pedido completo,', en: 'A complete order,' })}<br />{t({ es: 'sin idas y vueltas.', en: 'with no back and forth.' })}</h2><p>{t({ es: 'Tocá cada paso para ver qué pasa desde que alguien entra a la tienda hasta que el pedido queda en el panel.', en: 'Tap each step to see what happens from the first visit to the order reaching the panel.' })}</p></div>
        <IntegrationFlow steps={prettyOddFlow} title={{ es: 'Recorrido de un pedido', en: 'An order’s journey' }} replayLabel={{ es: 'Repetir recorrido', en: 'Replay' }} groupLabel={{ es: 'Explorar el recorrido de un pedido', en: 'Explore an order’s journey' }} footnote="" />
      </div></section>

      <section className="gs-admin" id="panel" aria-labelledby="admin-title"><div className="page-width">
        <div className="cs-section-intro"><h2 id="admin-title">{t({ es: 'La tienda se maneja', en: 'The store is run' })}<br />{t({ es: 'desde su propio panel.', en: 'from its own panel.' })}</h2><p>{t({ es: 'Artículos, precios, promociones y pedidos se actualizan sin tocar código.', en: 'Items, prices, offers and orders are updated without touching code.' })}</p></div>
        <CaseStudySequence label={{ es: 'Explorar las secciones del panel', en: 'Explore the panel sections' }} steps={prettyOddAdmin} numbered={false} className="cs-sequence-many" />
        <p className="cs-demo-controls-note">{t({ es: 'Capturas reales del panel, que es privado. No muestran datos de clientes.', en: 'Real screenshots of the panel, which is private. They show no customer data.' })}</p>
      </div></section>

      <section className="cs-section page-width" id="celular" aria-labelledby="mobile-title">
        <div className="gs-phones po-phones" data-case-reveal>
          <div className="gs-phones-copy"><span className="cs-tool-label"><Icon name="cart" /> {t({ es: 'En el celular', en: 'On mobile' })}</span><h3 id="mobile-title">{t({ es: 'De la foto al pedido, en la misma pantalla', en: 'From photo to order, on the same screen' })}</h3><p>{t({ es: 'El catálogo pasa a dos columnas y el carrito, a una sola. Como el pedido termina en WhatsApp, todo se resuelve desde el teléfono.', en: 'The catalog switches to two columns and the cart to a single one. Since the order ends on WhatsApp, everything happens on the phone.' })}</p></div>
          <div className="gs-phones-row">{prettyOddMobile.map((capture) => <CaseStudyFigure key={capture.caption.es} capture={capture} className="cs-phone" />)}</div>
        </div>
      </section>

      <section className="cs-closing page-width" id="cierre" aria-labelledby="closing-title"><Icon name="asterisk" /><div><h2 id="closing-title">{t({ es: 'Vender online,', en: 'Selling online,' })}<br />{t({ es: 'con trato directo.', en: 'with a personal touch.' })}</h2><p>{t({ es: 'La tienda ordena el pedido y WhatsApp mantiene la conversación. Tanto la tienda como el panel tienen pruebas automáticas.', en: 'The store organizes the order and WhatsApp keeps the conversation going. Both the store and the panel have automated tests.' })}</p><div className="cs-closing-skills"><span>{t({ es: 'Tienda a medida', en: 'Custom store' })}</span><span>{t({ es: 'Panel de administración', en: 'Admin panel' })}</span><span>{t({ es: 'Pruebas automáticas', en: 'Automated tests' })}</span></div><div className="cs-closing-actions">{visit}<a className="text-link" href={`${homePath}#proyectos`}>{t({ es: 'Volver a mis proyectos', en: 'Back to my projects' })} <Icon name="arrow" /></a></div></div></section>
    </main>
    <footer className="cs-footer page-width"><a className="wordmark" href={`${homePath}#inicio`} aria-label={t({ es: 'Melina Gigena, inicio', en: 'Melina Gigena, home' })}>meli<span>.</span></a><p>{t({ es: 'Diseño y desarrollo por Melina Gigena.', en: 'Design and development by Melina Gigena.' })}</p><a className="text-link" href={`${homePath}#contacto`}>{t({ es: 'Contactame', en: 'Contact me' })} <Icon name="diagonal" /></a></footer>
  </>;
}
