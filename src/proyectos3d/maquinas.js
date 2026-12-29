// Una maquinita por proyecto, con los colores, texturas y pantallas del proyecto real.
// Cada función arma la escena y devuelve accionar(), que dispara la acción principal.
import { tr, T, C, Escena, estado, caja, cil, malla, pieza, cartel, lamina, imagen, textura, grano, metal, rr, txt, SYNE, mezcla, lim, suave, rebote } from './kit.js';
import { latido, vuelo, celular } from './piezas.js';
import { prettyodd } from './vitrina.js';
import { reportes } from './reportes.js';

const az = a => a[Math.floor(Math.random() * a.length)];

/* ---------- Libros de IVA: facturas desordenadas entran, renglones ordenados salen ---------- */
const MARINO = '#173868', AZUL = '#1f5fae', EXCEL = '#1d7044';
function papel(w, l) { // hoja fina, apenas curvada
  const g = new T.BoxGeometry(w, 0.016, l, 10, 1, 10), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + 0.07 * (p.getX(i) / w * 2) ** 2 * (0.5 + p.getZ(i) / l) + 0.02 * Math.sin(p.getZ(i) * 5));
  g.computeVertexNormals(); return g;
}
function dibujoFactura(n) {
  const c = document.createElement('canvas'); c.width = 400; c.height = 520; const x = c.getContext('2d'), gris = '#8b9099', L = 'ABC'[n % 3];
  rr(x, 0, 0, 400, 520, 0, '#fdfcf8'); x.strokeStyle = '#30343b'; x.lineWidth = 2.5; x.strokeRect(18, 18, 364, 120); x.strokeRect(176, 18, 48, 48); txt(x, L, 200, 55, 38, '#15181d', 'center');
  rr(x, 32, 36, 104, 15, 3, [AZUL, '#a13a55', '#3d7a58'][n % 3]); for (let i = 0; i < 3; i++) rr(x, 32, 66 + i * 18, [120, 96, 110][i], 7, 2, gris); txt(x, 'FACTURA', 242, 52, 21, '#15181d'); for (let i = 0; i < 3; i++) rr(x, 242, 66 + i * 18, [122, 84, 100][i], 7, 2, gris);
  rr(x, 18, 158, 364, 24, 0, '#dfe3ea'); for (let i = 0; i < 7; i++) { rr(x, 26, 198 + i * 24, 80 + (i * 47 + n * 31) % 90, 7, 2, '#5e636c'); rr(x, 230, 198 + i * 24, 38, 7, 2, gris); rr(x, 322 + (i * 13) % 22, 198 + i * 24, 52 - (i * 13) % 22, 7, 2, '#5e636c'); } x.lineWidth = 1.5; for (const y of [366, 398]) { x.beginPath(); x.moveTo(18, y); x.lineTo(382, y); x.stroke(); } rr(x, 236, 412, 48, 11, 2, '#15181d'); rr(x, 300, 412, 76, 11, 2, '#15181d');
  for (let i = 0; i < 11; i++) for (let j = 0; j < 11; j++) if ((i * 7 + j * 11 + i * j + n) % 3 !== 1 || (i < 3 && j < 3)) rr(x, 24 + i * 7, 426 + j * 7, 7, 7, 0, '#15181d'); for (let i = 0; i < 3; i++) rr(x, 122, 446 + i * 18, [150, 110, 130][i], 7, 2, gris);
  return textura(c);
}
function iva(canvas) {
  const e = new Escena(canvas, { ancho: 13.3, alto: 7.6, centro: [0.1, 1.85, 0], az: 0.42, el: 0.5 }), g = e.raiz, acero = metal('#c3c9d2', 0.3, 1.2), goma = new T.MeshStandardMaterial({ color: '#24262b', roughness: 0.92, bumpMap: grano(7), bumpScale: 1.6 });
  e.piso(); g.add(caja(11.4, 0.34, 4.3, 0.17, '#eef1f6', 0.15, 0.17, 0, 0.5));
  const deAcero = o => { o.material = acero; return o; };
  for (const x of [-4.3, -2.2, 2.2, 3.6]) for (const z of [-0.62, 0.62]) { g.add(deAcero(cil(0.09, 0.09, 0.7, C.negro, x, 0.66, z))); g.add(cil(0.16, 0.18, 0.06, '#24262b', x, 0.37, z, 0.8)); }
  const cinta = (x, w) => { const b = caja(w, 0.26, 1.7, 0.13, C.negro, x, 1.0, 0); b.material = goma; g.add(b); for (const z of [-0.88, 0.88]) { g.add(deAcero(caja(w + 0.1, 0.3, 0.1, 0.04, C.negro, x, 1.03, z))); for (let u = -w / 2 + 0.25; u < w / 2; u += 0.62) { const t = cil(0.055, 0.055, 0.04, '#3a3e46', x + u, 1.03, z + Math.sign(z) * 0.06, 0.4, 0.6, 14); t.rotation.x = Math.PI / 2; g.add(t); } } };
  cinta(-3.1, 3.7); cinta(2.6, 2.9);
  const marcas = Array.from({ length: 14 }, () => { const m = caja(0.05, 0.02, 1.5, 0.01, '#3c3f46', 0, 1.133, 0, 0.9); m.castShadow = false; g.add(m); return m; });

  const maq = new T.Group(); g.add(maq); maq.position.y = 0.34;
  const chapa = new T.MeshPhysicalMaterial({ color: MARINO, roughness: 0.42, metalness: 0.25, clearcoat: 0.7, clearcoatRoughness: 0.25 }); const cuerpo = caja(2.7, 3.0, 2.7, 0.22, C.azul, 0, 1.5, 0); cuerpo.material = chapa; maq.add(cuerpo);
  for (const x of [-1.33, 1.33]) maq.add(caja(0.12, 1.15, 1.95, 0.06, '#0e1118', x, 1.12, 0, 0.9), deAcero(caja(0.16, 0.08, 2.1, 0.03, C.negro, x, 1.74, 0)));
  maq.add(deAcero(caja(2.1, 0.2, 2.1, 0.08, C.negro, 0, 3.08, 0))); for (const x of [-1.15, 1.15]) for (const y of [0.28, 2.76]) { const t = deAcero(cil(0.06, 0.06, 0.05, C.negro, x, y, 1.36, 0, 0, 6)); t.rotation.x = Math.PI / 2; maq.add(t); }
  const chim = deAcero(cil(0.24, 0.24, 0.72, C.negro, -0.5, 3.5, -0.3)); maq.add(chim, cil(0.29, 0.29, 0.1, '#24262b', -0.5, 3.84, -0.3, 0.6));
  const luz = malla(new T.SphereGeometry(0.15, 24, 16), '#25a35f', 0.6, 3.28, 0.4, 0.2); luz.material = new T.MeshStandardMaterial({ color: '#25a35f', emissive: '#1bd070', emissiveIntensity: 0.5, roughness: 0.2 }); maq.add(luz, deAcero(cil(0.2, 0.2, 0.08, C.negro, 0.6, 3.2, 0.4)));
  maq.add(caja(2.12, 1.4, 0.12, 0.08, '#0e1118', 0, 2.02, 1.36, 0.3));
  let min = 1560, hechos = 0;
  const pant = cartel(1.98, 1.26, (x, w, h) => { // la pantalla del sistema: barra azul marino, tarjeta blanca y botón Procesar
    rr(x, 0, 0, w, h, 5, '#f3f6fb'); rr(x, 0, 0, w, 23, 0, MARINO); txt(x, 'Libro de Ventas', 9, 16, 11.5, '#fff'); rr(x, 9, 31, w - 18, h - 40, 5, '#fff'); x.strokeStyle = '#d5dce7'; x.lineWidth = 1; x.stroke();
    txt(x, min >= 60 ? Math.round(min / 60) + ' h' : Math.round(min) + ' min', w / 2, 69, 35, MARINO, 'center', SYNE, 700);
    rr(x, 20, 79, w - 40, 6, 3, '#dfe7f2'); rr(x, 20, 79, Math.max(6, (w - 40) * (1 - (min - 47) / 1513)), 6, 3, '#25a35f'); rr(x, 20, 93, 66, 18, 3, AZUL); txt(x, 'Procesar', 53, 106, 11, '#fff', 'center');
    rr(x, 93, 93, w - 113, 18, 3, '#dcf3e4'); txt(x, 'Sin errores', w - 63, 106, 10, '#1c6b40', 'center');
  }, { luz: true, e: 4 }); pant.position.set(0, 2.02, 1.425); maq.add(pant);
  const rueda = new T.Group(); rueda.position.set(0.72, 0.8, 1.42); maq.add(rueda);
  rueda.add(pieza(new T.TorusGeometry(0.3, 0.09, 14, 40), acero), deAcero(cil(0.09, 0.09, 0.2, C.negro, 0, 0, 0))); rueda.children[1].rotation.x = Math.PI / 2; for (let i = 0; i < 6; i++) { const d = deAcero(caja(0.12, 0.84, 0.1, 0.02, C.negro)); d.rotation.z = i * Math.PI / 6; rueda.add(d); }
  const r2 = rueda.clone(); r2.scale.setScalar(0.72); r2.position.x = 0.02; maq.add(r2);
  for (const y of [0.95, 0.78, 0.61]) maq.add(caja(0.56, 0.07, 0.08, 0.02, '#0e1118', -0.75, y, 1.35, 0.8));

  // Bandeja del libro de Excel
  g.add(caja(1.5, 0.2, 2.1, 0.06, EXCEL, 4.85, 0.44, 0, 0.5)); for (const z of [-1, 1]) g.add(caja(1.5, 0.62, 0.1, 0.05, EXCEL, 4.85, 0.66, z, 0.5)); g.add(caja(0.1, 0.62, 2.1, 0.05, EXCEL, 5.58, 0.66, 0, 0.5));
  const xl = cartel(1.3, 0.44, x => { rr(x, 6, 5, 34, 34, 6, '#fff'); txt(x, 'X', 23, 32, 27, EXCEL, 'center', SYNE, 700); txt(x, 'Libro .xlsx', 50, 29, 16, '#fff'); }, { e: 3 }); xl.position.set(4.85, 0.67, 1.056); g.add(xl);

  const hojas = [0, 1, 2].map(n => new T.MeshStandardMaterial({ map: dibujoFactura(n), roughness: 0.9 })), blanco = new T.MeshStandardMaterial({ color: '#f6f4ee', roughness: 0.95 }), geoHoja = papel(1.0, 1.3);
  const factura = n => { const o = new T.Group(); o.add(pieza(geoHoja, [blanco, blanco, hojas[n % 3], blanco, blanco, blanco])); return o; };
  const renglon = () => { const o = new T.Group(); o.add(caja(0.62, 0.07, 1.6, 0.02, '#fff', 0, 0, 0, 0.8)); const m = 1 + Math.floor(Math.random() * 8);
    const t = cartel(1.56, 0.58, (x, w, h) => { rr(x, 0, 0, w, h, 2, '#fff'); x.strokeStyle = '#c4cdd6'; x.lineWidth = 1; for (const a of [38, 88]) { x.beginPath(); x.moveTo(a, 0); x.lineTo(a, h); x.stroke(); } for (const b of [19, 38]) { x.beginPath(); x.moveTo(0, b); x.lineTo(w, b); x.stroke(); } x.strokeRect(0.5, 0.5, w - 1, h - 1); rr(x, 0, 0, w, 19, 0, '#dcefe3'); for (let f = 0; f < 3; f++) { rr(x, 6, 7 + f * 19, 25, 5, 1, f ? '#7c838c' : EXCEL); rr(x, 46, 7 + f * 19, 33, 5, 1, f ? '#7c838c' : EXCEL); if (!f) rr(x, 108, 7, 40, 5, 1, EXCEL); else txt(x, `${(m + f) * 12}.${100 + m * 87}`, w - 7, 14 + f * 19, 12, '#23272e', 'right'); } }, { e: 3 });
    t.rotation.set(-Math.PI / 2, 0, Math.PI / 2); t.position.y = 0.038; o.add(t); return o; };
  const ent = [], sal = [], pila = []; let n = 0, prox = 0.2;
  const tirar = (x = -4.2) => {
    const f = factura(n++), z = (Math.random() - 0.5) * 0.4; f.rotation.y = (Math.random() - 0.5) * 1.3; f.position.set(x, 5, z); g.add(f); const o = { f, listo: false }; ent.push(o);
    e.anim(0.5, t => { const k = 1 - (1 - t) ** 2; f.position.y = mezcla(5.4, 1.17 + (n % 5) * 0.008, t * t); f.rotation.z = (1 - k) * 0.7; }, () => { o.listo = true; });
  };
  const procesar = () => {
    latido(e, maq, 0.03); hechos++; const a = min, b = mezcla(1560, 47, suave(hechos / 7)); e.anim(0.5, t => { min = mezcla(a, b, t); pant.redibujar(); });
    const h = malla(new T.SphereGeometry(0.2, 16, 12), C.blanco, -0.5, 4.2, -0.3, 1); g.add(h); e.anim(1.1, t => { h.position.y = 4.2 + t * 1.2; h.scale.setScalar(0.5 + t * 1.1 * (1 - t) * 2); }, () => g.remove(h));
    const r = renglon(); r.position.set(0.8, 1.18, 0); g.add(r); sal.push(r);
  };
  const guardar = r => {
    const a = r.position.clone(), i = pila.length; pila.push(r);
    e.anim(0.35, t => r.position.set(mezcla(a.x, 4.85, t), mezcla(a.y, 0.59 + i * 0.08, t) + Math.sin(t * Math.PI) * 0.35, 0), () => {
      if (pila.length >= 7) { const p = pila.splice(0); e.luego(1.6, () => { e.anim(0.6, t => p.forEach(q => { q.position.y += 0.09 * t; q.scale.setScalar(Math.max(0.001, 1 - suave(t))); }), () => { p.forEach(q => g.remove(q)); }); hechos = 0; const m = min; e.anim(0.6, t => { min = mezcla(m, 1560, t); pant.redibujar(); }); }); }
    });
  };
  e.cuadro = (dt, t) => {
    const v = 1.25 * dt;
    marcas.forEach((m, i) => { const u = (i / 14 * 8.4 + t * 1.25) % 8.4 - 4.3; m.position.x = u; m.visible = (u > -4.75 && u < -1.4) || (u > 1.4 && u < 3.9); });
    rueda.rotation.z = -t * 1.4; r2.rotation.z = t * 1.9;
    if (!estado.pausa && (prox -= dt) < 0) { prox = 1.75; if (hechos + ent.length < 9) tirar(); }
    for (let i = ent.length; i--;) { const o = ent[i]; if (!o.listo) continue; o.f.position.x += v; if (o.f.position.x > -0.3) { g.remove(o.f); ent.splice(i, 1); procesar(); } }
    for (let i = sal.length; i--;) { const r = sal[i]; r.position.x += v; if (r.position.x > 3.8) { sal.splice(i, 1); guardar(r); } }
    e.activa = ent.length + sal.length > 0;
  };
  // Estado inicial a mitad de camino, para que el primer cuadro ya cuente la historia
  [-3.9, -2.4].forEach((x, i) => { const f = factura(n++); f.position.set(x, 1.17 + i * 0.01, i ? -0.1 : 0.12); f.rotation.y = i ? 0.35 : -0.5; g.add(f); ent.push({ f, listo: true }); });
  for (let i = 0; i < 3; i++) { const r = renglon(); r.position.set(4.85, 0.59 + i * 0.08, 0); g.add(r); pila.push(r); }
  { const r = renglon(); r.position.set(2.4, 1.18, 0); g.add(r); sal.push(r); } hechos = 3; min = mezcla(1560, 47, suave(3 / 7)); pant.redibujar();
  const accionar = () => { [0, 0.22, 0.44].forEach((s, i) => e.luego(s, () => tirar(-4.35 + i * 0.75))); }; maq.userData.toque = accionar;
  return { e, accionar };
}

/* ---------- Turnos: el paciente reserva, el bloque se hunde y aparece en la agenda ---------- */
const DIAS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'], HORAS = ['9:00', '10:00', '11:00', '12:00'], TRATOS = ['HIFU Facial', 'Peelings médicos', 'Limpieza facial', 'Consulta médica', 'Exosomas'];
const OLIVA = { fondo: '#2b2f1a', medio: '#454b28', turno: '#5b6b38', arena: '#8d7a59', bosque: '#3d5a4a', lino: '#edeae3' };
function turnos(canvas) {
  const e = new Escena(canvas, { ancho: 12.9, alto: 8.6, centro: [0, 1.7, 0], az: 0.5, el: 0.6 }), g = e.raiz, tonos = [OLIVA.turno, OLIVA.arena, OLIVA.bosque];
  e.piso(); g.add(caja(10.2, 0.34, 6.8, 0.17, OLIVA.lino, 0, 0.17, 0.1, 0.75));
  g.add(caja(6.1, 0.3, 4.6, 0.12, OLIVA.medio, 1.5, 0.45, 1.05, 0.6));
  const dias = cartel(5.6, 0.42, (x, w) => DIAS.forEach((d, i) => txt(x, d, w * (i + 0.5) / 5, 30, 26, '#e6e4cd', 'center')), { e: 3 }); dias.rotation.x = -Math.PI / 2; dias.position.set(1.5, 0.605, -0.96); g.add(dias);
  // Teclas de cerámica, con la hora grabada
  const geo = caja(0.98, 0.6, 0.78, 0.11, C.blanco).geometry, claro = new T.Color('#faf8f1'), letra = HORAS.map(h => [OLIVA.medio, '#fff'].map(c => cartel(0.9, 0.7, (x, w, a) => txt(x, h, w / 2, a / 2 + 8, 24, c, 'center'), { e: 3 }))), teclas = [], lista = [];
  for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) {
    const m = pieza(geo, new T.MeshPhysicalMaterial({ color: claro, roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.3 }), 1.5 + (i - 2) * 1.12, 0.86, -0.3 + j * 0.92), k = { m, i, j, on: false, color: new T.Color(tonos[(i * 2 + j) % 3]) };
    k.letra = letra[j].map(l => { const q = l.clone(); q.rotation.x = -Math.PI / 2; q.position.y = 0.302; m.add(q); return q; }); k.letra[1].visible = false; g.add(m); teclas.push(k); m.userData.toque = () => reservar(k);
  }
  const pintar = (k, on) => { k.letra[0].visible = !on; k.letra[1].visible = on; };
  // Monitor con la agenda real del panel; los turnos se dibujan sobre la grilla
  const alu = metal('#c9cac4', 0.34, 1.1); g.add(pieza(caja(5.9, 3.74, 0.22, 0.13, '#111').geometry, alu, 1.5, 2.74, -2.5), caja(5.72, 3.56, 0.24, 0.08, '#141510', 1.5, 2.74, -2.49, 0.3), pieza(caja(0.9, 0.8, 0.14, 0.05, '#111').geometry, alu, 1.5, 0.75, -2.66), pieza(caja(2.3, 0.09, 1.0, 0.04, '#111').geometry, alu, 1.5, 0.39, -2.6));
  const A = { x: 589 / 2420, w: 249.4 / 2420, y: 731 / 1512, h: 184 / 1512 };
  const ag = cartel(5.5, 3.4375, (x, w, h) => {
    x.drawImage(imagen('glowside-agenda'), 0, 0, w, h); const X = i => (A.x + A.w * i) * w, Y = j => (A.y + A.h * j) * h;
    rr(x, X(0) + 0.6, Y(0), X(5) - X(0) - 1, h - Y(0), 0, '#f9f8f4'); x.lineWidth = 0.7; for (let j = 0; j < 5; j++) for (let q = 0; q < 4; q++) { x.strokeStyle = q ? '#e6e4da' : '#cfccbb'; x.beginPath(); x.moveTo(X(0), Y(j + q / 4)); x.lineTo(X(5), Y(j + q / 4)); x.stroke(); } x.strokeStyle = '#cfccbb'; for (let i = 0; i <= 5; i++) { x.beginPath(); x.moveTo(X(i), Y(0)); x.lineTo(X(i), h); x.stroke(); }
    lista.forEach(l => { const a = X(l.i) + 1.5, b = Y(l.j) + 0.8, an = A.w * w - 4, al = A.h * h - 2; x.globalAlpha = l.ok ? 1 : 0.6; rr(x, a, b, an, al, 3, l.c); x.globalAlpha = 1; if (!l.ok) { x.setLineDash([4, 3]); x.strokeStyle = OLIVA.fondo; x.lineWidth = 1.4; x.stroke(); x.setLineDash([]); } txt(x, HORAS[l.j], a + 4, b + 13, 11, '#fff'); const s = tr(l.ok ? TRATOS[(l.i + l.j) % 5] : 'Por confirmar').split(' '); s.forEach((p, q) => txt(x, p, a + 4, b + 25 + q * 10, 9.5, '#fff')); });
  }, { luz: true, e: 2.4 }); ag.position.set(1.5, 2.74, -2.36); g.add(ag);
  const cel = celular(2.0, 4.12, '#55583f'); cel.position.set(-3.45, 0.34, 1.15); cel.rotation.set(-0.12, 0.42, 0); g.add(cel);
  const pc = lamina('glowside-celular', 1.8, 3.9, { luz: true }); pc.position.set(0, 2.06, 0.128); cel.add(pc);
  const bot = caja(1.44, 0.3, 0.16, 0.14, OLIVA.medio, -0.13, 0.27, 0.19, 0.4), bt = cartel(1.4, 0.28, (x, w) => txt(x, 'Reservar turno', w / 2, 19.5, 16, '#fff', 'center'), { e: 4 }); bt.position.z = 0.083; bot.add(bt); cel.add(bot);
  let prox = 1.6;
  const reservar = k => {
    if (k.on || k.voy) return; k.voy = true;
    e.anim(0.3, t => { bot.position.z = 0.19 - Math.sin(t * Math.PI) * 0.09; });
    const o = pieza(caja(0.62, 0.3, 0.5, 0.09, '#fff').geometry, new T.MeshStandardMaterial({ color: k.color, roughness: 0.45 })); g.add(o); const a = bot.getWorldPosition(new T.Vector3()), b = k.m.position.clone().setY(1.3), palido = k.color.clone().lerp(claro, 0.45);
    vuelo(e, o, a, b, 1.9, 0.85, () => {
      g.remove(o); k.on = true; k.voy = false; k.m.material.color.copy(palido); pintar(k, true); e.anim(0.4, t => { k.m.position.y = mezcla(0.86, 0.66, rebote(t)); });
      k.l = { i: k.i, j: k.j, ok: false, c: '#' + k.color.getHexString() }; lista.push(k.l); ag.redibujar();
      e.luego(1.0, () => { k.l.ok = true; ag.redibujar(); e.anim(0.4, t => k.m.material.color.lerpColors(palido, k.color, t)); });
      const on = teclas.filter(q => q.on && q.l.ok); if (on.length > 7) soltar(az(on));
    });
  };
  const soltar = k => { k.on = false; lista.splice(lista.indexOf(k.l), 1); ag.redibujar(); pintar(k, false); e.anim(0.4, t => { k.m.position.y = mezcla(0.66, 0.86, t); k.m.material.color.lerpColors(k.color, claro, t); }); };
  const accionar = () => { const libres = teclas.filter(k => !k.on && !k.voy); if (libres.length) reservar(az(libres)); }; bot.userData.toque = pc.userData.toque = accionar;
  [[1, 1], [3, 0], [4, 2], [0, 0], [2, 3]].forEach(([i, j]) => { const k = teclas[j * 5 + i]; k.on = true; k.m.position.y = 0.66; k.m.material.color.copy(k.color); pintar(k, true); k.l = { i, j, ok: true, c: '#' + k.color.getHexString() }; lista.push(k.l); }); ag.redibujar();
  e.cuadro = dt => { if (!estado.pausa && (prox -= dt) < 0) { prox = 3; accionar(); } };
  return { e, accionar };
}

/* ---------- Portfolio de Sol: sus trabajos saltan del panel al sitio ---------- */
const TRABAJOS = [['aqualand', 1.32, 1.32, '#27b9c4'], ['eltori', 1.32, 1.32, '#f63227'], ['tardeo', 1.32, 1.32, '#c4a067'], ['catalogo1', 1.2, 1.34, '#14789f'], ['historia', 0.7, 1.33, '#0b0b0c'], ['catalogo2', 1.2, 1.34, '#dff1f3']];
function sol(canvas) {
  const e = new Escena(canvas, { ancho: 12.1, alto: 8.5, centro: [0, 2.3, 0], az: 0.48, el: 0.46 }), g = e.raiz, BORDO = '#781a33', alu = metal('#9b9da3', 0.3, 1.1);
  e.piso(); g.add(caja(9.2, 0.34, 5.8, 0.17, '#f4f2ee', 0, 0.17, 0.2, 0.7));
  const web = new T.Group(); web.position.set(0, 0.34, -1.5); g.add(web);
  web.add(pieza(caja(7.66, 4.98, 0.3, 0.16, '#111').geometry, alu, 0, 2.75, -0.03), caja(7.54, 4.86, 0.34, 0.12, '#0b0b0c', 0, 2.75, 0, 0.3), pieza(caja(1.1, 0.8, 0.14, 0.04, '#111').geometry, alu, 0, 0.4, -0.2), pieza(caja(2.8, 0.09, 1.3, 0.04, '#111').geometry, alu, 0, 0.05, 0));
  const pan = cartel(7.3, 4.62, (x, w, h) => { rr(x, 0, 0, w, h, 0, '#070707'); x.drawImage(imagen('sol-fanara-titulo'), 0, 0, w, w * 208 / 1280); for (let i = 0; i < 6; i++) { const a = 46 + i % 3 * 232, b = 292 + (i / 3 | 0) * 166; x.strokeStyle = '#8d8a86'; x.lineWidth = 1; x.beginPath(); x.moveTo(a, b); x.lineTo(a + 174, b); x.stroke(); } }, { e: 2.4 }); pan.material.roughness = 0.35; pan.position.set(0, 2.75, 0.18); web.add(pan);
  const pos = i => new T.Vector3((i % 3 - 1) * 2.32, 0.34 + 2.75 + 2.31 - 2.18 - (i / 3 | 0) * 1.66, -1.2);
  const trabajo = k => { const [n, w, h, c] = TRABAJOS[k], o = new T.Group(); o.add(caja(w, h, 0.14, n === 'historia' ? 0.1 : 0.03, c, 0, 0, 0, 0.35)); const m = n === 'historia' ? 0.07 : 0, l = lamina('sol-fanara-' + n, w - m - 0.02, h - m - 0.02, { rug: 0.4 }); l.position.z = 0.072; o.add(l); o.userData.k = k; return o; };
  const muro = Array.from({ length: 6 }, (_, i) => { const p = trabajo(i); p.position.copy(pos(i)); g.add(p); return p; });
  // Panel privado: bordó con líneas blancas finas, como su pantalla de ingreso
  const mesa = new T.Group(); mesa.position.set(0, 0.34, 1.75); mesa.rotation.x = 0.16; g.add(mesa);
  mesa.add(caja(6.2, 0.5, 1.9, 0.1, BORDO, 0, 0.42, 0, 0.5), pieza(new T.CylinderGeometry(0.66, 0.66, 0.08, 56), alu, -2.2, 0.7, 0), cil(0.58, 0.58, 0.1, '#0b0b0c', -2.2, 0.72, 0, 0.3));
  const et = cartel(6.0, 1.7, (x, w, h) => { x.strokeStyle = '#d9b9c1'; x.lineWidth = 1.2; x.strokeRect(6, 6, w - 12, h - 12); txt(x, 'SF / PRIVADO', w - 22, 36, 13, '#f0dfe3', 'right', undefined, 500); txt(x, 'Panel de Sol', 196, 42, 27, '#fff', 'left', SYNE, 700); }, { e: 3 }); et.rotation.x = -Math.PI / 2; et.position.set(0, 0.675, 0); mesa.add(et);
  const bots = [0, 1, 2].map(i => { const b = caja(1.0, 0.24, 0.66, 0.08, TRABAJOS[i][3], -0.55 + i * 1.25, 0.77, 0.38, 0.35); mesa.add(b); b.userData.toque = () => subir(i); return b; });
  const base = new T.Vector3(-2.2, 1.95, 1.78); let ocup = false, prox = 1.5, ult = 4;
  const preparar = () => { let i; do i = Math.floor(Math.random() * 6); while (i === ult); ult = i; const s = trabajo(i); s.position.copy(base); s.scale.setScalar(0.8); g.add(s); return s; }; let sig = preparar();
  const subir = (b = Math.floor(Math.random() * 3)) => { // la versión nueva reemplaza a la anterior en su lugar del sitio
    if (ocup) return; ocup = true; e.anim(0.3, t => { bots[b].position.y = 0.77 - Math.sin(t * Math.PI) * 0.12; });
    const nueva = sig, i = nueva.userData.k, vieja = muro[i]; muro[i] = nueva;
    e.anim(0.35, t => vieja.scale.setScalar(Math.max(0.001, 1 - suave(t))), () => { g.remove(vieja); }, 0.15);
    e.luego(0.2, () => { vuelo(e, nueva, base.clone(), pos(i), 1.0, 0.8, () => { nueva.rotation.set(0, 0, 0); nueva.userData.puesta = true; e.anim(0.35, t => nueva.scale.setScalar(mezcla(0.8, 1, rebote(t)))); });
      sig = preparar(); const s = sig; s.scale.setScalar(0.001); e.anim(0.45, t => s.scale.setScalar(Math.max(0.001, 0.8 * rebote(t))), () => { ocup = false; }, 0.5); });
  };
  muro.forEach(m => { m.userData.puesta = true; });
  e.cuadro = (dt, t) => { sig.rotation.y = 0.35 + Math.sin(t * 0.9) * 0.45; sig.position.y = base.y + (estado.pausa ? 0 : Math.sin(t * 2) * 0.05); muro.forEach((m, i) => { if (m.userData.puesta) m.rotation.y = 0.1 + Math.sin(t * 0.7 + i) * 0.1; }); if (!estado.pausa && (prox -= dt) < 0) { prox = 2.9; subir(); } };
  return { e, accionar: () => subir() };
}

/* ---------- Invitación XV: el sobre se abre, alguien confirma y aparece en la planilla ---------- */
export function bolaDeEspejos(r) { // espejitos sueltos, cada uno apenas torcido
  const g = new T.Group(); g.add(pieza(new T.SphereGeometry(r * 0.985, 40, 28), new T.MeshStandardMaterial({ color: '#1c1c20', roughness: 0.7 })));
  const filas = 22, l = [], m = new T.Matrix4(), q = new T.Quaternion(), z = new T.Vector3(0, 0, 1);
  for (let i = 0; i < filas; i++) { const f = (i + 0.5) / filas * Math.PI, n = Math.max(4, Math.round(Math.sin(f) * filas * 2)); for (let j = 0; j < n; j++) l.push([f, j / n * Math.PI * 2, n]); }
  const paso = Math.PI * r / filas, inst = new T.InstancedMesh(new T.BoxGeometry(paso * 0.9, paso * 0.9, 0.02), metal('#ffffff', 0.05, 1.15), l.length), col = new T.Color();
  l.forEach(([f, a], i) => { const d = new T.Vector3(Math.sin(f) * Math.cos(a), Math.cos(f), Math.sin(f) * Math.sin(a)), t = d.clone().add(new T.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(0.22)).normalize(); q.setFromUnitVectors(z, t); m.compose(d.multiplyScalar(r), q, new T.Vector3(1, 1, 1)); inst.setMatrixAt(i, m); inst.setColorAt(i, col.setScalar(0.55 + Math.random() * 0.45)); });
  inst.castShadow = true; g.add(inst); return g;
}
function mono(s) { // moño de strass
  const pts = [], lazo = (dir) => { for (let i = 0; i < 120; i++) { const a = Math.random() * Math.PI * 2, k = Math.sqrt(Math.random()), x = 0.5 + Math.cos(a) * 0.42 * k, y = Math.sin(a) * 0.3 * k * (0.45 + x * 0.75); pts.push([dir * x, y + x * 0.1, 0.12 * Math.sqrt(1 - k * k) + 0.02]); } for (let i = 0; i < 55; i++) { const t = Math.random(), w = (Math.random() - 0.5) * (0.1 + t * 0.2); pts.push([dir * (0.06 + t * 0.32) + w, -0.08 - t * 0.55, 0.03]); } };
  lazo(1); lazo(-1); for (let i = 0; i < 40; i++) { const a = Math.random() * Math.PI * 2, k = Math.sqrt(Math.random()); pts.push([Math.cos(a) * 0.13 * k, Math.sin(a) * 0.15 * k, 0.14]); }
  const inst = new T.InstancedMesh(new T.OctahedronGeometry(0.042), metal('#ffffff', 0.1, 1.3), pts.length), o = new T.Object3D(); pts.forEach((p, i) => { o.position.set(...p); o.rotation.set(Math.random() * 3, Math.random() * 3, 0); o.updateMatrix(); inst.setMatrixAt(i, o.matrix); }); inst.castShadow = true; inst.scale.setScalar(s); return inst;
}
function xv(canvas) {
  const e = new Escena(canvas, { ancho: 12.1, alto: 8.5, centro: [0, 2.3, 0], az: 0.42, el: 0.48 }), g = e.raiz, NEGRO = '#0d0c0f';
  e.piso(); const base = caja(9.7, 0.34, 5.7, 0.12, NEGRO, 0, 0.17, 0.2); base.material = new T.MeshPhysicalMaterial({ color: NEGRO, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.12 }); g.add(base);
  const sob = new T.Group(); sob.position.set(-1.7, 0.34, -0.7); sob.rotation.y = 0.12; g.add(sob);
  const A = 4.6, H = 2.9, plata = metal('#d5d6dd', 0.42, 1.0); sob.add(pieza(caja(A, H, 0.06, 0.03, '#fff').geometry, plata, 0, H / 2, -0.26));
  // El frente y la solapa usan el papel brillante del sobre original, cada uno con su parte del dibujo
  const mapa = textura('invitacion-sobre'), brillo = new T.MeshPhysicalMaterial({ map: mapa, roughness: 0.42, metalness: 0.15, clearcoat: 0.35, bumpMap: grano(5), bumpScale: 0.5 }), ext = { depth: 0.05, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 };
  const conPapel = (geo, dy) => { const p = geo.attributes.position, u = geo.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, lim(p.getX(i) / A + 0.5, 0.01, 0.99), lim((p.getY(i) + dy) / H, 0.01, 0.99)); return geo; };
  const forma = new T.Shape(); forma.moveTo(-A / 2, 0); forma.lineTo(A / 2, 0); forma.lineTo(A / 2, H); forma.lineTo(0, H * 0.46); forma.lineTo(-A / 2, H); forma.closePath(); sob.add(pieza(conPapel(new T.ExtrudeGeometry(forma, ext), 0), brillo, 0, 0, 0.2)); for (const x of [-1, 1]) sob.add(pieza(caja(0.06, H, 0.5, 0.03, '#fff').geometry, plata, x * A / 2, H / 2, 0));
  const sol = new T.Group(); sob.add(sol); const punta = new T.Shape(); punta.moveTo(-A / 2, 0); punta.lineTo(A / 2, 0); punta.lineTo(0, -H * 0.6); punta.closePath(); sol.add(pieza(conPapel(new T.ExtrudeGeometry(punta, ext), H), brillo));
  const sello = mono(0.72); sello.position.set(0, -H * 0.47, 0.08); sol.add(sello);
  const tarj = new T.Group(); sob.add(tarj); tarj.add(caja(3.96, 2.6, 0.06, 0.03, '#050506', 0, 0, 0, 0.35));
  const tt = cartel(3.9, 2.54, (x, w, h) => { rr(x, 0, 0, w, h, 0, '#020203'); x.drawImage(imagen('invitacion-titulo'), 20, 18, w - 40, (w - 40) * 332 / 900); x.strokeStyle = '#8d8d96'; x.lineWidth = 1.5; x.strokeRect(9, 9, w - 18, h - 18); }, { e: 2.6 }); tt.material.roughness = 0.35; tt.position.z = 0.035; tarj.add(tt);
  const conf = pieza(caja(2.3, 0.46, 0.18, 0.09, '#fff').geometry, new T.MeshPhysicalMaterial({ color: '#dfe0e6', roughness: 0.35, metalness: 0.1, clearcoat: 0.6 }), 0, -0.52, 0.09); const ct = cartel(2.2, 0.42, (x, w) => txt(x, 'Confirmar asistencia', w / 2, 27, 18.5, '#151417', 'center'), { e: 4 }); ct.position.z = 0.093; conf.add(ct); tarj.add(conf);
  const disco = bolaDeEspejos(0.98); disco.position.set(3.35, 4.15, -1.7); const barra = metal('#b9b9c2', 0.25, 1.2); g.add(disco, pieza(new T.CylinderGeometry(0.045, 0.045, 3.0, 20), barra, 3.35, 1.85, -1.7), pieza(new T.CylinderGeometry(0.6, 0.66, 0.1, 48), barra, 3.35, 0.4, -1.7));
  // Planilla de confirmaciones, como la hoja de cálculo real
  const pl = new T.Group(); pl.position.set(2.75, 0.62, 1.35); pl.rotation.set(0.5, 0, 0); g.add(pl); pl.add(pieza(caja(3.8, 0.16, 3.0, 0.07, '#fff').geometry, barra, 0, 0.52, 0)); g.add(caja(3.0, 0.9, 0.3, 0.08, '#24232a', 2.75, 0.75, 0.35, 0.5));
  const NOM = ['Sofi', 'Juan', 'Abril', 'Tomi', 'Lola', 'Nico']; let filas = ['Lola', 'Nico'], q = 0;
  const hoja = cartel(3.62, 2.82, (x, w, h) => { rr(x, 0, 0, w, h, 2, '#fff'); rr(x, 0, 0, w, 40, 2, '#188038'); txt(x, 'Confirmaciones', 14, 27, 20, '#fff'); rr(x, 0, 40, w, 34, 0, '#f6d3e0'); ['Grupo', 'Nombre', '¿Viene?'].forEach((s, i) => txt(x, s, [12, 112, 262][i], 63, 17, '#3a2a31')); x.strokeStyle = '#cfd4d9'; x.lineWidth = 1; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(0, 74 + i * 42); x.lineTo(w, 74 + i * 42); x.stroke(); } for (const a of [100, 250]) { x.beginPath(); x.moveTo(a, 40); x.lineTo(a, h); x.stroke(); }
    filas.forEach((n, i) => { const y = 74 + i * 42; txt(x, `${tr('Grupo')} ${i + 1}`, 12, y + 28, 17, '#555c63', 'left', undefined, 500); txt(x, n, 112, y + 29, 21, '#1b1b1f'); rr(x, 262, y + 8, 86, 27, 13, '#d9f0e1'); txt(x, 'Sí', 305, y + 28, 18, '#14693a', 'center'); }); }, { e: 2.6 }); hoja.material.color.set('#e4e4e6'); hoja.rotation.x = -Math.PI / 2; hoja.position.y = 0.605; pl.add(hoja);
  // Vinilo con surcos
  const vin = new T.Group(); vin.position.set(-3.6, 0.38, 2.0); g.add(vin); vin.add(cil(1.0, 1.0, 0.06, '#0b0b0d', 0, 0, 0, 0.3, 0, 64));
  const surcos = cartel(1.98, 1.98, (x, w) => { const c = w / 2; for (let r = 40; r < 96; r += 2.2) { x.strokeStyle = r % 3 < 1.5 ? '#2f2f36' : '#141418'; x.lineWidth = 0.9; x.beginPath(); x.arc(c, c, r, 0, 7); x.stroke(); } const b = x.createConicGradient(0.6, c, c); [0, 0.1, 0.2, 0.5, 0.6, 0.7, 1].forEach((p, i) => b.addColorStop(p, i % 3 === 1 ? 'rgba(255,255,255,.28)' : 'rgba(255,255,255,0)')); x.fillStyle = b; x.beginPath(); x.arc(c, c, 96, 0, 7); x.fill(); x.fillStyle = '#c9c9d2'; x.beginPath(); x.arc(c, c, 33, 0, 7); x.fill(); txt(x, 'Mis XV', c, c - 6, 20, '#1b1a1e', 'center', '"Pinyon Script", "Brush Script MT", cursive', 400); x.fillStyle = '#0b0b0d'; x.beginPath(); x.arc(c, c, 4, 0, 7); x.fill(); }, { e: 3 }); surcos.rotation.x = -Math.PI / 2; surcos.position.y = 0.032; vin.add(surcos);
  let ab = 1, ocup = false, prox = 1.4;
  const poner = () => { sello.visible = ab < 0.5; sol.rotation.x = -Math.PI * 1.08 * ab; sol.position.set(0, H, mezcla(0.29, -0.3, ab)); }; const alta = k => { tarj.position.set(0, 1.42 + 2.0 * k, -0.04); }; poner(); alta(1);
  const confirmar = () => {
    if (ocup) return; ocup = true; const nom = NOM[q++ % 6];
    e.anim(0.35, t => { conf.position.z = 0.09 - Math.sin(t * Math.PI) * 0.08; });
    const o = new T.Group(); o.add(pieza(caja(1.25, 0.46, 0.12, 0.05, '#fff').geometry, brillo)); const c = cartel(1.2, 0.44, (x, w) => txt(x, nom, w / 2, 31, 28, '#1b1a1e', 'center')); c.position.z = 0.065; o.add(c); g.add(o);
    vuelo(e, o, conf.getWorldPosition(new T.Vector3()).add(new T.Vector3(0, 0, 0.4)), new T.Vector3(2.4, 1.5, 1.2), 1.3, 0.95, () => {
      g.remove(o); if (filas.length >= 4) filas = []; filas.push(nom); hoja.redibujar(); latido(e, pl, 0.03);
      e.luego(0.9, () => e.anim(0.6, t => alta(1 - suave(t)), () => e.anim(0.45, t => { ab = 1 - suave(t); poner(); }, () => e.luego(0.7, () => e.anim(0.45, t => { ab = suave(t); poner(); }, () => e.anim(0.7, t => alta(rebote(t)), () => { ocup = false; prox = 1.2; }))))));
    });
  };
  e.cuadro = (dt, t) => { disco.rotation.y = t * 0.45; vin.rotation.y = -t * 1.6; if (!estado.pausa && !ocup && (prox -= dt) < 0) confirmar(); };
  sob.userData.toque = confirmar;
  return { e, accionar: confirmar };
}

// Las claves son los ids de los proyectos en content/projects.js
export const maquinas = { glowside: turnos, 'libros-iva': iva, 'sol-fanara': sol, invitacion: xv, 'pretty-odd': prettyodd, 'tickets-ti': reportes };
