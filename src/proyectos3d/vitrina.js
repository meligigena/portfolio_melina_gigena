/* ---------- Pretty Odd: la joya va al estuche y el pedido se escribe solo en WhatsApp ---------- */
import { T, Escena, estado, caja, pieza, cartel, lamina, imagen, textura, grano, rr, txt, mezcla, suave } from './kit.js';
import { celular, vuelo, lilith, espiral, pulsera } from './piezas.js';

const TINTA = '#3b3632', LINO = '#e4e0dd', PIEZAS = [[lilith, '003 / Lilith', 9000], [espiral, '004 / Espiral', 8500], [pulsera, '064 / Pulsera Stone', 6000]];
const pesos = n => '$' + n.toLocaleString('es-AR');
function marcaClara() { const i = imagen('pretty-odd-marca'), c = document.createElement('canvas'); c.width = i.naturalWidth; c.height = i.naturalHeight; const x = c.getContext('2d'); x.drawImage(i, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = LINO; x.fillRect(0, 0, c.width, c.height); return c; }

export function prettyodd(canvas) {
  const e = new Escena(canvas, { ancho: 12.6, alto: 8.6, centro: [0, 2.2, 0.1], az: 0.42, el: 0.44 }), g = e.raiz, relieve = textura('pretty-odd-papel', { color: false }), forma = imagen('pretty-odd-marca').naturalHeight / imagen('pretty-odd-marca').naturalWidth;
  e.piso(); g.add(caja(10.2, 0.34, 6.6, 0.12, LINO, 0, 0.17, 0.5, 0.8));
  // Fondo: el papel arrugado del inicio de la tienda, con su nombre
  g.add(caja(8.8, 4.7, 0.24, 0.05, '#f6f4f2', -0.2, 2.69, -2.2, 0.7)); g.add(pieza(new T.PlaneGeometry(8.56, 4.46), new T.MeshStandardMaterial({ map: textura('pretty-odd-papel'), bumpMap: relieve, bumpScale: 4, roughness: 0.55 }), -0.2, 2.69, -2.07));
  const lg = lamina('pretty-odd-marca', 6.4, 6.4 * forma, { transparente: true }); lg.position.set(-0.75, 3.95, -2.05); g.add(lg);
  // Pedestales de yeso
  const yeso = new T.MeshStandardMaterial({ color: '#f3f0ed', roughness: 0.9, bumpMap: grano(2), bumpScale: 0.7 }), alto = [1.2, 1.0, 1.2], xs = [-3.6, -1.55, 0.45], zs = [-0.95, -0.6, -0.95];
  const expuestas = xs.map((x, i) => { g.add(pieza(new T.CylinderGeometry(0.78, 0.78, alto[i], 64), yeso, x, 0.34 + alto[i] / 2, zs[i])); const o = PIEZAS[i][0](); o.scale.setScalar(1.12); o.position.set(x, 0.34 + alto[i], zs[i]); g.add(o); o.userData.toque = () => pedir(i); return o; });
  // Estuche de cartón hueco, con una espuma que baja al cerrarse
  const carton = new T.MeshStandardMaterial({ color: TINTA, roughness: 0.85, bumpMap: grano(3), bumpScale: 0.8 }), est = new T.Group(); est.position.set(-1.9, 0.34, 2.6); est.rotation.y = 0.12; g.add(est);
  const espuma = pieza(caja(3.32, 0.1, 1.42, 0.04, '#fff').geometry, new T.MeshStandardMaterial({ color: '#efeae5', roughness: 1, bumpMap: grano(4), bumpScale: 1.5 }), 0, 0.6, 0);
  est.add(pieza(caja(3.46, 0.1, 1.56, 0.03, '#fff').geometry, carton, 0, 0.05, 0), espuma); for (const l of [-1, 1]) est.add(pieza(caja(3.5, 0.62, 0.08, 0.035, '#fff').geometry, carton, 0, 0.31, l * 0.76), pieza(caja(0.08, 0.62, 1.6, 0.035, '#fff').geometry, carton, l * 1.71, 0.31, 0));
  const tapa = new T.Group(); tapa.position.set(0, 0.62, -0.8); est.add(tapa); tapa.add(pieza(caja(3.5, 0.12, 1.6, 0.05, '#fff').geometry, carton, 0, 0.06, 0.8)); const clara = marcaClara();
  const dentro = lamina(clara, 2.0, 2.0 * forma, { transparente: true }), fuera = lamina(clara, 2.4, 2.4 * forma, { transparente: true }); dentro.rotation.x = Math.PI / 2; dentro.position.set(0, -0.004, 0.8); fuera.rotation.x = -Math.PI / 2; fuera.position.set(0, 0.124, 0.8); tapa.add(dentro, fuera);
  const abrir = k => { tapa.rotation.x = -2.5 * k; }; abrir(1);
  // Celular con el pedido de WhatsApp
  let pedido = [], enviado = false; const cel = celular(2.3, 4.5); cel.scale.setScalar(0.92); cel.position.set(3.75, 0.34, 1.75); cel.rotation.set(-0.12, 0.05, 0); g.add(cel);
  const pant = cartel(2.12, 4.3, (x, w, h) => {
    x.save(); x.beginPath(); x.roundRect(0, 0, w, h, 17); x.clip(); rr(x, 0, 0, w, h, 0, '#ece5dd'); rr(x, 0, 0, w, 60, 0, '#075e54'); x.fillStyle = LINO; x.beginPath(); x.arc(32, 34, 17, 0, 7); x.fill(); x.drawImage(imagen('pretty-odd-marca'), 19, 31, 26, 26 * forma); txt(x, 'Pretty Odd', 58, 40, 17, '#fff');
    if (pedido.length) { const a = 76 + pedido.length * 42; rr(x, 12, 74, w - 22, a, 9, '#d9fdd3'); txt(x, 'Mi pedido', 23, 97, 15.5, '#111'); pedido.forEach((i, k) => { txt(x, `1 x ${PIEZAS[i][1]}`, 23, 121 + k * 42, 14.5, '#222', 'left', undefined, 500); txt(x, pesos(PIEZAS[i][2]), 23, 139 + k * 42, 14, '#54605a', 'left', undefined, 500); }); txt(x, 'Total', 23, 58 + a, 16, '#111'); txt(x, pesos(pedido.reduce((s, i) => s + PIEZAS[i][2], 0)), w - 48, 58 + a, 16, '#111', 'right'); txt(x, '✓✓', w - 18, 64 + a, 12, enviado ? '#34a5e0' : '#9db3a3', 'right'); }
    rr(x, 9, h - 48, w - 60, 36, 18, '#fff'); txt(x, 'Mensaje', 25, h - 25, 14, '#8a8a8a', 'left', undefined, 500); x.fillStyle = '#00a884'; x.beginPath(); x.arc(w - 27, h - 30, 18, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(w - 34, h - 39); x.lineTo(w - 17, h - 30); x.lineTo(w - 34, h - 21); x.lineTo(w - 31, h - 30); x.fill(); x.restore();
  }, { luz: true, e: 2.8 }); pant.position.set(0, 2.25, 0.13); cel.add(pant);
  const lugar = i => new T.Vector3((i - 1) * 1.05, 0.73, 0.42), guardadas = [], ESC = 0.74, ACOST = -1.15; let ocup = false, prox = 1.3, sig = 0;
  // 0: a la vista, inclinadas; 1: acostadas en el fondo, con lugar para que la tapa cierre sin tocarlas
  const guardar = k => { espuma.position.y = mezcla(0.6, 0.25, k); guardadas.forEach(o => { o.rotation.x = mezcla(ACOST, -Math.PI / 2, k); o.position.y = mezcla(0.73, 0.39, k); o.position.z = mezcla(0.42, 0.63, k); }); };
  const meter = i => { const o = PIEZAS[i][0](); o.scale.setScalar(ESC); o.rotation.x = ACOST; o.position.copy(lugar(i)); est.add(o); guardadas.push(o); pedido.push(i); };
  const pedir = i => {
    if (ocup || pedido.includes(i)) return; ocup = true; est.updateWorldMatrix(true, false);
    const o = PIEZAS[i][0](), a = expuestas[i].position.clone(), b = est.localToWorld(lugar(i)); g.add(o);
    e.anim(0.9, t => { o.scale.setScalar(mezcla(1.12, ESC, suave(t))); o.rotation.x = ACOST * suave((t - 0.55) / 0.45); });
    vuelo(e, o, a, b, 1.2, 0.9, () => { g.remove(o); meter(i); pant.redibujar(); e.anim(0.3, t => cel.position.setY(0.34 + Math.sin(t * Math.PI) * 0.1)); if (pedido.length < 3) { ocup = false; return; }
      // Pedido completo: se envía, las piezas se acomodan, el estuche se cierra y todo vuelve a empezar
      e.luego(0.7, () => { enviado = true; pant.redibujar(); e.anim(1, t => { guardar(suave(t / 0.5)); abrir(1 - suave((t - 0.3) / 0.7)); }, () => e.luego(1.6, () => { guardadas.splice(0).forEach(q => est.remove(q)); pedido = []; enviado = false; pant.redibujar(); e.anim(0.8, t => { abrir(suave(t / 0.75)); guardar(1 - suave((t - 0.4) / 0.6)); }, () => { ocup = false; prox = 1.6; }); })); }); });
  };
  const accionar = () => { for (let k = 0; k < 3; k++) { const i = (sig + k) % 3; if (!pedido.includes(i)) { sig = i + 1; pedir(i); return; } } }; cel.userData.toque = est.userData.toque = accionar;
  meter(0); sig = 1; pant.redibujar();
  e.cuadro = (dt, t) => { expuestas.forEach((o, i) => { o.rotation.y = 0.4 + Math.sin(t * 0.7 + i * 1.3) * 0.4; }); if (!estado.pausa && !ocup && (prox -= dt) < 0) { prox = 2.4; accionar(); } };
  return { e, accionar };
}
