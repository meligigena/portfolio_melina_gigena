import { useEffect, useRef, useState } from 'react';
import { Escenario } from './escenario.js';
import { datos3d, interfaz3d, FUENTES } from './datos3d.js';
import './proyectos3d.css';

// three.js se descarga recién cuando la sección está cerca, para no demorar la portada
const cargar = () => Promise.all([import('./kit.js'), import('./maquinas.js'), ...FUENTES.map(f => document.fonts.load(f).catch(() => {}))]);

function Proyecto({ p, indice, idioma, Enlace }) {
  const sec = useRef(null), lienzo = useRef(null), maquina = useRef(null), [listo, setListo] = useState(false);
  const extra = datos3d[p.id][idioma], ui = interfaz3d[idioma];

  useEffect(() => {
    let vivo = true, m = null; const esc = new Escenario(sec.current, indice);
    let bajada = null, idle = 0, espera = 0; const bajar = () => (bajada ??= Promise.all([cargar(), import('./kit.js').then(kit => kit.cargarFotos(p.id))]).then(([modulos]) => modulos));
    const armar = () => bajar().then(async ([kit, { maquinas }]) => {
      await kit.calentar(); if (!vivo) return; kit.fijarIdioma(idioma); m = maquinas[p.id](lienzo.current); maquina.current = m;
      return m.e.preparar().then(() => { if (vivo) { esc.conectar(m.e); setListo(true); } });
    }).catch(err => { console.error('No se pudo cargar el 3D', err); if (vivo) esc.conectar(null); });
    // Se descarga con tiempo, pero el primer objeto se arma recién al entrar en pantalla: así no frena la portada.
    // Los demás se arman antes de llegar, cuando el navegador está libre, salvo que solo se los haya pasado de largo.
    const cerca = new IntersectionObserver(([e]) => { if (e.isIntersecting) { cerca.disconnect(); bajar().catch(() => {}); } }, { rootMargin: '1200px' });
    const ojo = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) { window.cancelIdleCallback?.(idle); clearTimeout(espera); return; }
      const ya = () => { ojo.disconnect(); armar(); };
      if (indice && window.requestIdleCallback) espera = setTimeout(() => { idle = requestIdleCallback(ya, { timeout: 1000 }); }, 200); else ya();
    }, { rootMargin: indice ? '700px 0px' : '0px' });
    // Primero termina de cargar la portada
    const mirar = () => { if (vivo) { cerca.observe(sec.current); ojo.observe(sec.current); } };
    if (document.readyState === 'complete') mirar(); else window.addEventListener('load', mirar, { once: true });
    return () => { vivo = false; window.removeEventListener('load', mirar); cerca.disconnect(); ojo.disconnect(); window.cancelIdleCallback?.(idle); clearTimeout(espera); esc.destruir(); m?.e.cerrar(); maquina.current = null; };
  }, [p.id, indice, idioma]);

  return (
    <article ref={sec} className="p3d-proyecto" data-project={p.id} aria-labelledby={`p3d-${p.id}`}>
      {/* Los enlaces directos llegan al recuadro ya armado, no al comienzo de la animación */}
      <span className="p3d-llegada" tabIndex={-1} id={`proyecto-${p.id}`} />
      <div className="p3d-fijo">
        <div className="p3d-fondo" />
        <div className="p3d-objeto"><canvas ref={lienzo} role="img" aria-label={ui.maquina(p.titulo)} /></div>
        <div className="p3d-info">
          <p className="p3d-categoria">{p.categoria}</p>
          <h3 className="p3d-titulo" id={`p3d-${p.id}`}>{p.titulo}</h3>
          {p.resultado && <div><p className="p3d-numero"><span aria-hidden="true">{p.resultado.valor}</span><span className="sr-only">{p.resultado.hablado}</span></p><p>{p.resultado.detalle}</p></div>}
          <p className="p3d-descripcion">{p.descripcion}</p>
          <div className="p3d-acciones">
            {p.demo && <a className="p3d-boton" href={p.demo.href} target="_blank" rel="noopener noreferrer">{p.demo.texto}<span className="sr-only">: {p.titulo}</span> <span aria-hidden="true">↗</span></a>}
            <Enlace className={p.demo ? 'p3d-enlace' : 'p3d-boton'} href={p.detalle.href}>{p.detalle.texto}<span className="sr-only">: {p.titulo}</span> <span aria-hidden="true">→</span></Enlace>
          </div>
          <ul className="p3d-tecnologias" aria-label={ui.tec}>{p.tecnologias.map(t => <li key={t}>{t}</li>)}{p.ia && <li className="p3d-ia">{p.ia}</li>}</ul>
        </div>
        <button type="button" className="p3d-chico p3d-accion" style={{ visibility: listo ? 'visible' : 'hidden' }} onClick={() => maquina.current?.accionar()}>{extra.accion}</button>
        {indice === 0 && <p className="p3d-pista">{ui.bajar} <span aria-hidden="true">↓</span></p>}
      </div>
    </article>
  );
}

/**
 * proyectos: [{ id, categoria, titulo, descripcion, resultado?: { valor, hablado, detalle }, demo?: { texto, href }, detalle: { texto, href }, tecnologias: [], ia? }]
 * idioma: 'es' | 'en'
 * Enlace: componente de navegación interna del sitio (recibe className, href y children). Por defecto, un <a>.
 */
export default function SeccionProyectos3D({ proyectos, idioma = 'es', Enlace = 'a' }) {
  // El key con el idioma rearma cada proyecto al cambiarlo: el título está partido en renglones y el 3D tiene textos dibujados
  return <div className="p3d-lista">{proyectos.map((p, i) => <Proyecto key={`${p.id}-${idioma}`} p={p} indice={i} idioma={idioma} Enlace={Enlace} />)}</div>;
}

export function BotonPausa({ idioma = 'es', className = 'p3d-chico' }) {
  const [pausa, setPausa] = useState(() => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches), ui = interfaz3d[idioma];
  return <button type="button" className={className} onClick={() => { const v = !pausa; setPausa(v); import('./kit.js').then(k => k.pausar(v)); }}>{pausa ? ui.reproducir : ui.pausar}</button>;
}
