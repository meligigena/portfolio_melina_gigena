// El sistema en capas: interfaz arriba, lógica en el medio y datos abajo. Se abre, se gira y cada capa se puede aislar.
import { tr, T, C, Escena, caja, cil, metal, pieza, cartel, lamina, rr, txt, SYNE, mezcla, lim, suave, reducido } from './kit.js';
import { bolaDeEspejos } from './maquinas.js';
import { lilith, espiral, pulsera, anillo, VIOLETAS } from './piezas.js';

const W = 7.4, D = 4.9;
const acostar = (m, x, y, z) => { m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.renderOrder = 1; return m; };
const VERDE = '#1d7044', AZUL = '#1f5fae', LINO = '#e4e0dd', TINTA = '#3b3632', OLIVA = '#5b6b38', ARENA = '#8d7a59';
const PW = 7.1, PH = 4.44;
// Levanta una parte de la captura: [x, y, ancho, alto] en fracciones de la imagen
const relieve = (g, id, [x, y, w, h], alto, color, r = 0.04) => { const X = (x + w / 2 - 0.5) * PW, Z = (y + h / 2 - 0.5) * PH; g.add(caja(w * PW, alto, h * PH, r, color, X, 0.15 + alto / 2, Z, 0.45)); const m = 0.006, l = lamina(id + '-capa', (w - m) * PW, (h - m) * PH, { region: [x + m / 2, y + m / 2, w - m, h - m] }); g.add(acostar(l, X, 0.153 + alto, Z)); };
const relieves = {
  glowside: [[[0.588, 0.33, 0.224, 0.55], 0.26, '#3b4122'], [[0.114, 0.795, 0.124, 0.062], 0.3, '#f6f3ea', 0.13], [[0.244, 0.795, 0.136, 0.062], 0.2, '#454b28', 0.13]],
  'libros-iva': [[[0.11, 0.45, 0.78, 0.54], 0.1, '#fff'], [[0.124, 0.655, 0.368, 0.044], 0.26, AZUL], [[0.124, 0.965, 0.062, 0.034], 0.26, AZUL], [[0.508, 0.86, 0.368, 0.044], 0.2, '#dfe5ee']],
  'sol-fanara': [[[0.0745, 0.325, 0.26, 0.416], 0.34, '#27b9c4', 0.1], [[0.4345, 0.325, 0.26, 0.416], 0.46, '#f63227', 0.1], [[0.795, 0.325, 0.2, 0.416], 0.34, '#c4a067', 0.1]],
  invitacion: [[[0.212, 0.39, 0.576, 0.5], 0.28, '#c9cad2']],
  'pretty-odd': [[[0.038, 0.77, 0.128, 0.06], 0.26, TINTA]],
  'tickets-ti': [...[[426, 538], [549, 634], [645, 770], [781, 939], [950, 1094]].map(([a, b]) => [[a / 1280, 0.08, (b - a) / 1280, 0.096], 0.26, '#fff', 0.05]), ...[655, 561, 470, 376].map((b, i) => [[283 / 1280, (526 + i * 34.7) / 800, (b - 283) / 1280, 0.02], 0.24, VIOLETAS[1], 0.02]), ...[1172, 1089, 1053, 958].map((b, i) => [[814 / 1280, (526 + i * 34.7) / 800, (b - 814) / 1280, 0.02], 0.24, VIOLETAS[1], 0.02])],
};
function pantalla(g, id) {
  g.add(acostar(lamina(id + '-capa', PW, PH), 0, 0.155, 0)); relieves[id].forEach(r => relieve(g, id, ...r));
  if (id === 'invitacion') for (const [x, z, r] of [[-2.86, -1.62, 0.44], [2.98, 1.3, 0.36]]) { const b = bolaDeEspejos(r); b.position.set(x, 0.2 + r, z); g.add(b); }
  if (id === 'pretty-odd') [[lilith, 1.5], [espiral, 2.25], [pulsera, 3.0]].forEach(([f, x]) => { const o = f(); o.scale.setScalar(0.5); o.position.set(x, 0.16, 1.85); o.rotation.y = 0.5; g.add(o); });
  if (id === 'tickets-ti') { const s = PW / 1280, o = anillo(s); o.rotation.x = -Math.PI / 2; o.position.set((921 - 640) * s, 0.156, (331 - 400) * s); g.add(o); }
}

function placa(g, nombres) { // capa de lógica: una plaqueta con un chip por pieza
  const n = nombres.length, col = n > 3 ? 2 : n, w = n > 3 || n === 2 ? 2.7 : 1.95, xs = i => (i % col - (col - 1) / 2) * (w + 0.35), zs = i => n > 3 ? (i < 2 ? -1.15 : 1.15) : 0;
  g.add(acostar(cartel(7.1, 4.6, (x, W2, H2) => { x.lineWidth = 5; x.lineCap = 'round'; x.lineJoin = 'round';
    nombres.forEach((_, i) => { const cx = W2 / 2 + xs(i) * 100, cy = H2 / 2 + zs(i) * 100; for (let k = -2; k <= 2; k++) for (const s of [-1, 1]) { const a = cx + k * 34, y1 = cy + s * 50, y2 = cy + s * (90 + Math.abs(k) * 12), b = a + k * 13; x.strokeStyle = k % 2 ? '#7a3c57' : C.rosaFuerte; x.beginPath(); x.moveTo(a, y1); x.lineTo(a, y2 - 12); x.lineTo(b, y2); x.stroke(); x.fillStyle = x.strokeStyle; x.beginPath(); x.arc(b, y2, 7, 0, 7); x.fill(); } });
    x.strokeStyle = C.rosaFuerte; for (let i = 0; i + 1 < n; i++) { if (n > 3 && i === 1) continue; x.beginPath(); x.moveTo(W2 / 2 + xs(i) * 100, H2 / 2 + zs(i) * 100); x.lineTo(W2 / 2 + xs(i + 1) * 100, H2 / 2 + zs(i + 1) * 100); x.stroke(); } }), 0, 0.16, 0));
  nombres.forEach((s, i) => { g.add(caja(w, 0.4, 1.05, 0.12, i % 2 ? C.blanco : C.rosaFuerte, xs(i), 0.36, zs(i), 0.42)); g.add(acostar(cartel(w - 0.1, 0.9, (x, a, h) => { let p = 34; x.font = `700 ${p}px Syne`; while (x.measureText(tr(s)).width > a - 24) { p--; x.font = `700 ${p}px Syne`; } txt(x, s, a / 2, h / 2 + p * 0.35, p, C.negro, 'center', SYNE, 700); }), xs(i), 0.565, zs(i))); });
}

const objetos = {
  hoja: (g, x) => [0, 1, 2, 3].forEach(i => { const p = caja(1.3, 0.09, 1.5, 0.03, i % 2 ? '#f3f0e8' : '#fff', x + (i % 2) * 0.07, 0.22 + i * 0.11, -0.55 + (i % 3) * 0.05); p.rotation.y = (i - 1.5) * 0.09; g.add(p); }),
  excel: (g, x) => { g.add(caja(1.5, 0.42, 1.75, 0.06, VERDE, x, 0.38, -0.5)); g.add(acostar(cartel(1.3, 1.5, (c, w, h) => { rr(c, 0, 0, w, h, 8, '#fff'); for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) rr(c, 8 + j * 40, 10 + i * 28, 34, 21, 3, i ? '#e3f3ea' : VERDE); }), x, 0.6, -0.5)); },
  base: (g, x, c = '#e9e6ea') => [0, 1, 2].forEach(i => { g.add(cil(0.78, 0.78, 0.34, c, x, 0.36 + i * 0.4, -0.5, 0.4, 0, 56), pieza(new T.CylinderGeometry(0.8, 0.8, 0.05, 56), metal('#ffffff', 0.25, 1), x, 0.2 + i * 0.4, -0.5)); }),
  fotos: (g, x) => ['aqualand', 'eltori', 'catalogo1', 'tardeo'].forEach((n, i) => { const X = x + (i % 2 - 0.5) * 0.98, Z = -0.98 + (i >> 1) * 0.98; g.add(caja(0.86, 0.22, 0.86, 0.04, ['#27b9c4', '#f63227', '#14789f', '#c4a067'][i], X, 0.27, Z, 0.4), acostar(lamina('sol-fanara-' + n, 0.82, 0.82), X, 0.384, Z)); }),
  bloques: (g, x, c) => [0, 1, 2].forEach(i => g.add(caja(1.5 - i * 0.18, 0.26, 1.4 - i * 0.18, 0.09, i === 1 ? '#faf8f1' : c, x, 0.32 + i * 0.29, -0.5, 0.42))),
  slide: (g, x) => { const p = caja(2.0, 1.3, 0.14, 0.08, C.blanco, x, 0.95, -0.7); p.rotation.x = -0.2; g.add(p); const t = cartel(1.8, 1.1, (c, w, h) => { rr(c, 0, 0, w, h, 8, '#050506'); txt(c, 'Para vos', w / 2, 48, 30, '#fff', 'center', SYNE, 700); rr(c, 34, 68, w - 68, 8, 4, '#b9b9c2'); rr(c, 54, 84, w - 108, 8, 4, '#b9b9c2'); }); t.position.z = 0.08; p.add(t); },
};
objetos.planillas = (g, x) => [2016, 2017, 2018, 2019, 2020].forEach((n, i) => { const p = caja(1.5, 0.14, 1.75, 0.04, VERDE, x + (i % 2) * 0.05, 0.24 + i * 0.17, -0.5 + (i % 3) * 0.03); p.rotation.y = (i - 2) * 0.05; g.add(p); if (i === 4) { const t = cartel(1.35, 1.6, (c, w) => { rr(c, 0, 0, w, 40, 7, '#fff'); txt(c, '2016–2020', w / 2, 28, 22, VERDE, 'center', SYNE, 700); for (let f = 0; f < 4; f++) for (let k = 0; k < 3; k++) rr(c, 2 + k * 45, 52 + f * 27, 40, 20, 3, f ? '#e3f3ea' : '#93cfae'); }); p.add(acostar(t, 0, 0.073, 0)); } });
// Etiquetas colgantes con el precio
objetos.etiquetas = (g, x) => ['$9.000', '$8.500', '$6.000'].forEach((s, i) => { const o = new T.Group(); o.add(caja(1.45, 0.05, 0.62, 0.02, LINO, 0, 0, 0, 0.9), acostar(cartel(1.4, 0.58, (c, w, h) => { c.fillStyle = TINTA; c.beginPath(); c.arc(14, h / 2, 5, 0, 7); c.fill(); txt(c, s, w / 2 + 8, 39, 28, TINTA, 'center'); }), 0, 0.03, 0)); o.position.set(x, 0.24 + i * 0.13, -1.05 + i * 0.5); o.rotation.y = (i - 1) * 0.14; g.add(o); });
objetos.joyas = (g, x) => { g.add(caja(1.6, 0.5, 1.5, 0.06, TINTA, x, 0.4, -0.5, 0.85), caja(1.44, 0.06, 1.34, 0.02, '#efeae5', x, 0.64, -0.5, 1)); [lilith, espiral].forEach((f, i) => { const o = f(); o.scale.setScalar(0.6); o.position.set(x + (i - 0.5) * 0.7, 0.66, -0.45); o.rotation.y = 0.5; g.add(o); }); };
const datos = { glowside: [['bloques', OLIVA], ['bloques', ARENA], ['bloques', '#3d5a4a']], 'libros-iva': [['hoja'], ['hoja'], ['excel']], 'sol-fanara': [['base'], ['fotos']], invitacion: [['excel'], ['slide']], 'pretty-odd': [['joyas'], ['etiquetas'], ['base', LINO]], 'tickets-ti': [['planillas'], ['excel'], ['excel']] };
const viajeros = {
  glowside: i => caja(0.42, 0.3, 0.42, 0.08, i % 2 ? ARENA : OLIVA), 'libros-iva': () => caja(0.42, 0.05, 0.54, 0.02, '#f6f4ee', 0, 0, 0, 0.9),
  'sol-fanara': i => { const [n, c] = [['aqualand', '#27b9c4'], ['eltori', '#f63227'], ['tardeo', '#c4a067']][i % 3], o = new T.Group(), l = lamina('sol-fanara-' + n, 0.46, 0.46); l.position.z = 0.052; o.add(caja(0.5, 0.5, 0.1, 0.04, c), l); return o; },
  invitacion: i => (i % 2 ? pieza(caja(0.56, 0.36, 0.06, 0.02, '#fff').geometry, metal('#ffffff', 0.35, 1)) : bolaDeEspejos(0.22)), 'pretty-odd': i => { const o = [lilith, espiral, pulsera][i % 3](), g = new T.Group(); o.scale.setScalar(0.42); o.position.y = -0.3; g.add(o); return g; },
  'tickets-ti': i => caja(0.42, 0.5, 0.1, 0.03, [VERDE, VIOLETAS[1], VIOLETAS[3]][i % 3]),
};

export function montarCapas(canvas, p, { alElegir }) {
  const e = new Escena(canvas, { ancho: 9.6, alto: 7, az: 0.62, el: 0.56, arrastre: 1.1 }), g = e.raiz;
  const caps = [0, 1, 2].map(i => { const o = new T.Group(); o.add(caja(W, 0.3, D, 0.15, [p.id === 'invitacion' ? '#0d0c0f' : C.blanco, C.negro, C.bordo][i], 0, 0, 0, i === 1 ? 0.6 : 0.45)); g.add(o); o.userData.toque = () => alElegir(i); return o; });
  pantalla(caps[0], p.id); placa(caps[1], p.chips);
  const ns = p.fuentes, xs = i => (i - (ns.length - 1) / 2) * (ns.length > 2 ? 2.3 : 3.3);
  ns.forEach((s, i) => { const [k, a] = datos[p.id][i]; objetos[k](caps[2], xs(i), a); caps[2].add(acostar(cartel(ns.length > 2 ? 2.2 : 3.1, 0.6, (x, w) => txt(x, s, w / 2, 42, tr(s).length > 10 ? 27 : 34, '#fff', 'center', SYNE, 700)), xs(i), 0.16, 1.45)); });
  // Cada capa tiene sus propios materiales para poder atenuarla sin afectar al resto
  const propios = caps.map(o => { const m = new Map(); o.traverse(q => { if (!q.material) return; if (!m.has(q.material)) { const c = q.material.clone(); m.set(q.material, c); } q.material = m.get(q.material); }); return [...m.values()]; });
  const carriles = [[-W / 2 - 0.12, D / 2 + 0.12], [W / 2 + 0.12, -D / 2 - 0.12]].map(([x, z], i) => {
    const tubo = new T.Mesh(new T.CylinderGeometry(0.035, 0.035, 1, 10), new T.MeshBasicMaterial({ color: C.rosaFuerte, transparent: true })); g.add(tubo);
    const v = [0, 1, 2].map(k => { const m = viajeros[p.id](i + k); g.add(m); return m; }); return { x, z, tubo, v, i };
  });
  let abierto = 0, meta = 0, foco = -1, op = [1, 1, 1], sep = 0;
  e.activa = false;
  e.cuadro = (dt, t) => {
    const f = reducido ? 1 : 1 - Math.exp(-dt * 5); abierto += (meta - abierto) * f; if (Math.abs(meta - abierto) < 0.001) abierto = meta;
    const k = suave(abierto); sep = mezcla(1.25, 3.7, k);
    caps.forEach((o, i) => { o.position.y = (2 - i) * sep; op[i] += ((foco < 0 || foco === i ? 1 : 0.12) - op[i]) * f; propios[i].forEach(m => { const tr = !!m.map || op[i] < 0.99; if (m.transparent !== tr) { m.transparent = tr; m.needsUpdate = true; } m.opacity = op[i]; m.depthWrite = op[i] > 0.6; }); o.traverse(q => { if (q.isMesh && q.geometry.type !== 'PlaneGeometry') q.castShadow = op[i] > 0.6; }); });
    // k=0: la cámara mira de frente la pantalla, como una web cualquiera; k=1: vista isométrica del sistema
    e.az = mezcla(0, 0.62, k); e.el = mezcla(1.38, 0.52, k); e.alto = mezcla(6.2, 12.3, k); e.ancho = mezcla(8.6, 10.3, k); e.centro.set(0, mezcla(2 * sep, sep + 0.25, k), mezcla(0, 0.1, k));
    const vis = lim((k - 0.6) / 0.4) * (foco < 0 ? 1 : 0.25);
    carriles.forEach(c => { c.tubo.visible = vis > 0.02; c.tubo.material.opacity = vis; c.tubo.scale.y = sep * 2; c.tubo.position.set(c.x, sep, c.z); c.v.forEach((m, j) => { let u = (t * 0.14 + j / 3 + c.i * 0.17) % 1; if (c.i === 1) u = 1 - u; m.position.set(c.x, u * sep * 2, c.z); m.rotation.y = t * 0.8 + j; m.scale.setScalar(Math.max(0.001, vis * lim(Math.min(u, 1 - u) * 9))); }); });
    e.activa = abierto !== meta || op.some((v, i) => Math.abs(v - (foco < 0 || foco === i ? 1 : 0.12)) > 0.01);
  };
  return { e, abrir(v) { meta = lim(v); e.activa = true; }, foco(i) { foco = i; e.activa = true; } };
}
