/* ---------- Reportes de soporte TI: cinco planillas entran en la máquina y sale el reporte de Power BI en relieve ---------- */
import { T, Escena, estado, reducido, caja, cil, metal, pieza, cartel, lamina, grano, rr, txt, mezcla, lim, suave, rebote, SYNE } from './kit.js';
import { anillo, VIOLETAS } from './piezas.js';

const VERDE = '#1d7044', PLATA = '#d9d5e2', tramo = (k, a, b) => lim((k - a) / (b - a));

// El reporte real, con sus partes separadas. Las medidas son píxeles de la captura (1280 x 720); armar(k) las saca de la pantalla.
function reporte(W) {
  const s = W / 1280, g = new T.Group(), X = p => (p - 640) * s, Y = p => (360 - p) * s, recorte = (a, b, c, d) => lamina('tickets-ti-capa', (c - a) * s, (d - b) * s, { region: [a / 1280, b / 800, (c - a) / 1280, (d - b) / 800] });
  g.add(recorte(0, 0, 1280, 720));
  const placa = ([a, b, c, d], alto) => { const o = new T.Group(), l = recorte(a, b, c, d); l.position.z = alto / 2 + 0.003; o.add(caja((c - a) * s, (d - b) * s, alto, 0.03, '#fff', 0, 0, 0, 0.6), l); o.position.set(X((a + c) / 2), Y((b + d) / 2), 0); g.add(o); return o; };
  const lado = placa([0, 0, 136, 720], 0.08), tarjetas = [[426, 538], [549, 634], [645, 770], [781, 939], [950, 1094]].map(([a, c]) => placa([a, 64, c, 141], 0.08));
  const paneles = [[194, 179, 694, 447], [742, 179, 1208, 447], [194, 466, 694, 690], [742, 466, 1208, 690]].map(r => placa(r, 0.06));
  const barras = [[283, [655, 561, 470, 376]], [814, [1172, 1089, 1053, 958]]].flatMap(([x0, fin]) => fin.map((x1, i) => { const l = (x1 - x0) * s, o = new T.Group(); o.add(caja(l, 19 * s, 0.42, 0.025, VIOLETAS[i], l / 2, 0, 0.21, 0.4)); o.position.set(X(x0), Y([534, 569, 603, 638][i]), 0); g.add(o); return o; }));
  const ani = anillo(s); ani.position.set(X(921), Y(331), 0); g.add(ani);
  // Tickets por día: crece todos los años, con un salto en 2020
  const f = new T.Shape(); let r = 7; const azar = () => (r = r * 16807 % 2147483647) / 2147483647 - 0.5; f.moveTo(0, 0); for (let i = 0; i <= 88; i++) { const y = Math.min(4, i / 17.6 | 0); f.lineTo(i * 5 * s, ([36, 41, 50, 57, 80][y] + azar() * (y > 3 ? 26 : 15)) * 1.28 * s); } f.lineTo(440 * s, 0);
  const area = pieza(new T.ExtrudeGeometry(f, { depth: 0.32, bevelEnabled: false }), [new T.MeshStandardMaterial({ color: '#b9a6e6', roughness: 0.5 }), new T.MeshStandardMaterial({ color: '#6f4fc0', roughness: 0.5 })], X(233), Y(411), 0); g.add(area);
  g.userData.armar = k => {
    const base = suave(tramo(k, 0, 0.35)), z = 0.2 * base; lado.position.z = 0.16 * base - 0.03; paneles.forEach(p => { p.position.z = z - 0.025; });
    tarjetas.forEach((o, i) => { o.position.z = 0.5 * rebote(tramo(k, 0.08 * i, 0.42 + 0.08 * i)) - 0.035; });
    barras.forEach((o, i) => { const q = tramo(k, 0.32 + i % 4 * 0.07, 0.75 + i % 4 * 0.07); o.visible = q > 0; o.position.z = z; o.scale.set(Math.max(0.001, rebote(q)), 1, Math.max(0.001, suave(q))); });
    const q = tramo(k, 0.32, 0.85); ani.visible = area.visible = q > 0; ani.position.z = area.position.z = z + 0.02; ani.scale.z = Math.max(0.001, rebote(q)); area.scale.set(1, Math.max(0.001, suave(q)), Math.max(0.001, suave(q)));
  };
  return g;
}

export function reportes(canvas) {
  const e = new Escena(canvas, { ancho: 13.9, alto: 9, centro: [0, 2.75, 0.2], az: 0.34, el: 0.36 }), g = e.raiz, MX = -2.35, PISO = 0.34, REP = [3.15, 2.72, 0.95];
  e.piso(); g.add(caja(13.2, 0.34, 4.9, 0.14, '#f1ecf7', 0, 0.17, 0, 0.75));
  // La máquina: ranura arriba para las planillas, el modelo de datos en la pantalla y una luz por paso
  const maq = new T.Group(); maq.position.set(MX, PISO, -0.7); g.add(maq); const cuerpo = new T.MeshPhysicalMaterial({ color: VIOLETAS[0], roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.35, bumpMap: grano(4), bumpScale: 0.15 }), acero = metal('#f1eff6', 0.24, 1);
  maq.add(pieza(caja(4.2, 3.7, 2.7, 0.26, '#fff').geometry, cuerpo, 0, 1.97, 0), pieza(caja(2.7, 0.26, 1.4, 0.1, '#fff').geometry, acero, 0, 3.9, 0), caja(2.25, 0.05, 0.62, 0.02, '#0e0b12', 0, 4.02, 0, 0.9), pieza(caja(0.1, 3.05, 0.86, 0.04, '#fff').geometry, acero, 2.08, 1.95, 0.35), caja(0.12, 2.8, 0.5, 0.02, '#0e0b12', 2.085, 1.95, 0.35, 0.9), pieza(caja(3.74, 2.02, 0.08, 0.04, '#fff').geometry, acero, 0, 2.48, 1.33));
  for (const x of [-1.6, 1.6]) for (const z of [-0.9, 0.9]) maq.add(cil(0.22, 0.26, 0.14, '#1b151f', x, 0.07, z, 0.7));
  const TABLAS = [[-1.18, 0.6, 'Agentes'], [1.18, 0.6, 'Calendario'], [-1.18, -0.6, 'Empleados'], [1.18, -0.6, 'Satisfacción']]; let paso = 0;
  const pant = cartel(3.6, 1.88, (x, w, h) => {
    rr(x, 0, 0, w, h, 12, '#1c1230'); const c = [w / 2, h / 2], n = Math.min(4, paso); x.lineWidth = 3;
    TABLAS.forEach(([a, b], i) => { x.strokeStyle = i < n ? '#d9c9ff' : '#54408a'; x.beginPath(); x.moveTo(...c); x.lineTo(c[0] + a * 100, c[1] - b * 100); x.stroke(); });
    TABLAS.forEach(([a, b, s], i) => { rr(x, c[0] + a * 100 - 53, c[1] - b * 100 - 19, 106, 38, 8, i < n ? '#d9c9ff' : '#7f6bb5'); txt(x, s, c[0] + a * 100, c[1] - b * 100 + 5.5, 15.5, '#1c1230', 'center'); });
    rr(x, c[0] - 58, c[1] - 23, 116, 46, 9, '#fff'); txt(x, 'Tickets', c[0], c[1] + 7, 20, VIOLETAS[0], 'center');
  }, { luz: true }); pant.position.set(0, 2.48, 1.375); maq.add(pant);
  const luces = ['Limpiar', 'Unir', 'Calcular'].map((s, i) => { const x = (i - 1) * 1.22, m = new T.MeshStandardMaterial({ roughness: 0.3, emissiveIntensity: 0.55 }), aro = pieza(new T.TorusGeometry(0.17, 0.035, 12, 40), acero, x, 1.06, 1.36), l = pieza(new T.SphereGeometry(0.15, 24, 16), m, x, 1.06, 1.34), t = cartel(1.2, 0.34, (c, w) => txt(c, s, w / 2, 24, 22, '#fff', 'center')); l.scale.z = 0.5; t.position.set(x, 0.68, 1.356); maq.add(aro, l, t); return m; });
  const prender = n => luces.forEach((m, i) => { m.color.set(i < n ? '#ffd257' : '#6d58a8'); m.emissive.set(i < n ? '#f7b500' : '#000'); });
  // Una planilla por año
  const libros = [2016, 2017, 2018, 2019, 2020].map((n, i) => {
    const o = new T.Group(), hoja = cartel(1.42, 1.82, (x, w) => { rr(x, 0, 0, w, 50, 8, '#fff'); txt(x, String(n), w / 2, 38, 35, VERDE, 'center', SYNE, 700); for (let f = 0; f < 5; f++) for (let c = 0; c < 3; c++) rr(x, 2 + c * 47, 62 + f * 24, 42, 19, 2, f ? '#e3f3ea' : '#93cfae'); });
    o.add(caja(1.58, 1.98, 0.2, 0.05, VERDE, 0, 0, 0, 0.5), caja(1.5, 1.9, 0.06, 0.02, '#fbfaf5', 0.05, 0, -0.1, 0.9)); hoja.position.z = 0.104; o.add(hoja); g.add(o); return { o, x: -5.95 + i * 0.22, z: -1.5 + i * 0.62 };
  });
  const quieta = ({ o, x, z }, sube = 1) => { o.visible = sube > 0; o.scale.setScalar(Math.max(0.001, sube)); o.position.set(x, PISO + 0.99 * sube, z); o.rotation.set(-0.06, 0.32, 0); };
  const entrar = ({ o, x, z }, t) => { const v = suave(tramo(t, 0.14, 0.62)), sube = suave(tramo(t, 0, 0.42)), cae = tramo(t, 0.6, 1) ** 2, arco = Math.sin(tramo(t, 0, 0.62) * Math.PI); o.visible = t < 1; o.position.set(mezcla(x, MX, v), mezcla(PISO + 0.99, 5.4, sube) + arco * 0.25 - cae * 2.5, mezcla(z, -0.7, v)); o.rotation.set(-0.06 * (1 - v), 0.32 * (1 - v), arco * -0.14); };
  // El reporte sale por el costado, crece y se apoya en su pie
  const rep = new T.Group(), hoja = reporte(5.9), marco = caja(6.08, 3.5, 0.16, 0.07, '#1b181c', 0, 0, -0.1, 0.35), pie = new T.Group(); rep.add(marco, hoja); g.add(rep, pie);
  pie.add(pieza(caja(2.1, 0.1, 1.3, 0.045, '#fff').geometry, acero, 0, 0.05, 0), pieza(caja(0.5, 1.3, 0.14, 0.05, '#fff').geometry, acero, 0, 0.66, -0.12)); pie.position.set(REP[0], PISO, REP[2] - 0.2);
  const salir = k => { const s = suave(k), giro = tramo(k, 0.35, 1); rep.visible = k > 0; rep.position.set(mezcla(MX + 0.1, REP[0], s), mezcla(PISO + 1.95, REP[1], suave(giro)), mezcla(-0.35, REP[2], suave(giro))); rep.scale.setScalar(mezcla(0.62, 1, suave(giro))); pie.visible = k > 0.4; pie.scale.setScalar(Math.max(0.001, suave(tramo(k, 0.4, 0.95)))); };
  let armado = false, ocup = false, prox = 1;
  const inicio = () => { libros.forEach(l => quieta(l)); salir(0); hoja.userData.armar(0); prender(0); paso = 0; pant.redibujar(); armado = false; };
  const terminar = () => { hoja.userData.armar(1); salir(1); prender(3); paso = 4; pant.redibujar(); libros.forEach(l => quieta(l)); armado = true; ocup = false; prox = 5; };
  const procesar = () => {
    ocup = true; if (reducido) { terminar(); return; }
    const D = 0.95, SEP = 0.34; libros.forEach((l, i) => e.anim(D, t => entrar(l, t), () => {
      paso = i + 1; pant.redibujar(); prender([0, 1, 1, 2, 2][i]); e.anim(0.28, t => maq.scale.set(1 + Math.sin(t * Math.PI) * 0.018, 1 - Math.sin(t * Math.PI) * 0.022, 1));
      if (i < 4) return; e.luego(0.3, () => { prender(3); e.anim(1.15, salir, () => { e.anim(1.5, t => hoja.userData.armar(t), terminar); libros.forEach((q, k) => e.anim(0.5, t => quieta(q, rebote(t)), null, 0.3 + k * 0.1)); }); });
    }, i * SEP));
  };
  const volver = fin => { ocup = true; e.anim(0.45, t => hoja.userData.armar(1 - suave(t))); e.anim(0.6, t => salir(1 - t), () => { inicio(); ocup = false; prox = 0.8; fin?.(); }, reducido ? 0 : 0.35); };
  const accionar = () => { if (ocup) return; if (!armado) procesar(); else volver(reducido ? null : procesar); };
  maq.userData.toque = rep.userData.toque = accionar; libros.forEach(l => { l.o.userData.toque = accionar; });
  // Con "reducir movimiento" se muestra el reporte ya armado
  inicio(); if (reducido) terminar();
  e.cuadro = dt => { if (!estado.pausa && !ocup && (prox -= dt) < 0) accionar(); };
  return { e, accionar };
}
