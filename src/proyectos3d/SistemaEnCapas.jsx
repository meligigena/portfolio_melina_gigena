import { useEffect, useRef, useState } from 'react';
import { datos3d, interfaz3d, FUENTES } from './datos3d.js';
import './proyectos3d.css';

const PANTALLAS = import.meta.glob('./texturas/*-capa.webp', { eager: true, query: '?url', import: 'default' });

function Sistema({ id, titulo, idioma }) {
  const caja = useRef(null), lienzo = useRef(null), capas = useRef(null), pedido = useRef(0);
  const [abierto, setAbierto] = useState(0), [foco, setFoco] = useState(-1), [falla, setFalla] = useState(false), [listo, setListo] = useState(false);
  const d = datos3d[id], t = d[idioma], ui = interfaz3d[idioma];
  const elegir = i => { setFoco(f => (f === i ? -1 : i)); setAbierto(a => (a < 70 ? 100 : a)); };

  useEffect(() => {
    let vivo = true, reloj = 0, idle = 0, armado = null, aLaVista = false, lista = false;
    // Se abre cuando la persona llega a verlo
    const abrirSolo = () => { if (lista && aLaVista && !reloj) reloj = setTimeout(() => setAbierto(a => a || 100), 150); };
    const armar = () => (armado ??= Promise.all([import('./kit.js').then(kit => kit.cargarFotos(id, id === 'sol-fanara' ? '' : 'capa').then(() => kit)), import('./capas.js'), ...FUENTES.map(f => document.fonts.load(f).catch(() => {}))]).then(async ([kit, { montarCapas }]) => {
      await kit.calentar(); if (!vivo) return;
      kit.fijarIdioma(idioma); const c = capas.current = montarCapas(lienzo.current, { id, chips: d.chips, fuentes: d.fuentes }, { alElegir: elegir });
      await c.e.preparar(); if (!vivo) return;
      c.abrir(pedido.current / 100); lista = true; setListo(true); abrirSolo();
    }).catch(err => { console.error('No se pudo cargar el 3D', err); if (vivo) setFalla(true); }));
    // Se prepara de antemano, apenas termina de cargar el comienzo de la página
    const adelantar = () => { idle = window.requestIdleCallback ? requestIdleCallback(armar, { timeout: 1000 }) : setTimeout(armar, 200); };
    if (document.readyState === 'complete') adelantar(); else window.addEventListener('load', adelantar, { once: true });
    const ojo = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; ojo.disconnect(); aLaVista = true; armar(); abrirSolo(); }, { threshold: 0.35 });
    ojo.observe(caja.current);
    return () => { vivo = false; clearTimeout(reloj); window.removeEventListener('load', adelantar); (window.cancelIdleCallback || clearTimeout)(idle); ojo.disconnect(); capas.current?.e.cerrar(); capas.current = null; };
  }, [id, idioma, d]);
  useEffect(() => { pedido.current = abierto; capas.current?.abrir(abierto / 100); }, [abierto]);
  useEffect(() => { capas.current?.foco(foco); }, [foco]);

  return (
    <div className="p3d-sistema">
      <div ref={caja} className="p3d-vista" style={falla ? { display: 'none' } : undefined}>
        <div className={`p3d-marco ${listo ? 'p3d-listo' : ''}`}>
          {/* La misma pantalla con la que empieza el 3D, para que se vea algo desde el primer momento */}
          <img className={`p3d-espera p3d-espera-${id}`} src={PANTALLAS[`./texturas/${id}-capa.webp`]} alt="" />
          <canvas ref={lienzo} role="img" aria-label={ui.sistema(titulo, t.viaja, t.capas.map(([nombre]) => nombre.toLowerCase()))} />
        </div>
        <label className="p3d-abrir"><span>{ui.abrir}</span><input type="range" min="0" max="100" value={abierto} onChange={e => { const v = +e.target.value; if (v < 70) setFoco(-1); setAbierto(v); }} /></label>
      </div>
      <div className="p3d-capas" role="group" aria-label={ui.capas}>
        {t.capas.map(([nombre, texto], i) => <button type="button" key={nombre} aria-pressed={foco === i} onClick={() => elegir(i)}><b>{nombre}</b><span>{texto}</span></button>)}
      </div>
    </div>
  );
}

/** El sistema que se abre en interfaz, lógica y datos. id: el del proyecto en content/projects.js */
export default function SistemaEnCapas({ id, titulo, idioma = 'es' }) {
  // El key rearma la escena al cambiar de idioma, porque tiene textos dibujados
  return <Sistema key={`${id}-${idioma}`} id={id} titulo={titulo} idioma={idioma} />;
}
