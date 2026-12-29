// Base compartida: colores, piezas redondeadas, etiquetas y un único renderizador para todas las escenas.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { EN } from './textos3d.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
export { T };

export const C = {
  blanco: '#ffffff', crema: '#fff3f7', rosa: '#f9d6e4', rosaFuerte: '#e9a4bf', bordo: '#a82152', negro: '#161316',
  oliva: '#5f6b35', lino: '#efe9dc', arena: '#b08a63', azul: '#1d3f78', verde: '#1f8a57',
  petroleo: '#16818a', rojo: '#c22f22', plata: '#cfccd6',
};
export const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const mezcla = (a, b, t) => a + (b - a) * t;
export const lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const suave = t => { t = lim(t); return t * t * (3 - 2 * t); };
export const rebote = t => { t = lim(t); return 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2; };

// Textos dibujados dentro del 3D. El idioma se fija antes de crear cada escena.
let idioma = 'es';
export const fijarIdioma = v => { idioma = v; };
export const tr = s => (idioma === 'en' && EN[s]) || s;

// Recortes de las capturas reales de cada proyecto. Se descargan solo los del proyecto que se va a mostrar.
const RUTAS = import.meta.glob('./texturas/*.webp', { eager: true, query: '?url', import: 'default' });
const fotos = {};
export const cargarFotos = (id, solo = '') => Promise.all(Object.entries(RUTAS).map(async ([ruta, url]) => {
  const n = ruta.slice(11, -5); if (!n.startsWith(`${id}-${solo}`) || fotos[n]) return;
  const i = new Image(); i.src = url; await i.decode(); fotos[n] = i;
}));
export const imagen = n => fotos[n];
export function textura(fuente, { color = true } = {}) {
  const t = new T.Texture(typeof fuente === 'string' ? fotos[fuente] : fuente); if (color) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 16; t.needsUpdate = true; return t;
}
// Plano con una captura; region = [x, y, ancho, alto] en fracciones de la imagen
export function lamina(fuente, w, h, { luz = false, region, transparente = false, rug = 0.6 } = {}) {
  const map = textura(fuente); if (region) { const [x, y, a, b] = region; map.repeat.set(a, b); map.offset.set(x, 1 - y - b); }
  const o = { map, transparent: transparente, polygonOffset: true, polygonOffsetFactor: -2 };
  const m = new T.Mesh(new T.PlaneGeometry(w, h), luz ? new T.MeshBasicMaterial({ ...o, toneMapped: false }) : new T.MeshStandardMaterial({ ...o, roughness: rug }));
  m.receiveShadow = !luz; return m;
}
// Grano fino para que papel, goma y cartón no se vean como plástico liso
let ruido = null;
export function grano(veces = 3) {
  if (!ruido) { ruido = document.createElement('canvas'); ruido.width = ruido.height = 256; const x = ruido.getContext('2d'), d = x.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = 110 + Math.random() * 90; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } x.putImageData(d, 0, 0); }
  const t = textura(ruido, { color: false }); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(veces, veces); return t;
}
// Metal con reflejos propios (plata, acero, espejos)
export const metal = (color = '#f4f4f6', rug = 0.16, brillo = 1.1) => { renderizador(); return new T.MeshStandardMaterial({ color, metalness: 1, roughness: rug, envMap: envMetal, envMapIntensity: brillo }); };
export const pieza = (geo, material, x = 0, y = 0, z = 0) => en(sombra(new T.Mesh(geo, material)), x, y, z);

const mats = {};
export function mat(color, rug = 0.55, metal = 0) {
  const k = color + rug + metal;
  return mats[k] ??= new T.MeshStandardMaterial({ color, roughness: rug, metalness: metal });
}
const sombra = m => { m.castShadow = m.receiveShadow = true; return m; };
const en = (m, x = 0, y = 0, z = 0) => { m.position.set(x, y, z); return m; };
export const caja = (w, h, d, r, color, x, y, z, rug, metal) =>
  en(sombra(new T.Mesh(new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2, h / 2, d / 2)), mat(color, rug, metal))), x, y, z);
export const cil = (r1, r2, h, color, x, y, z, rug, metal, n = 40) =>
  en(sombra(new T.Mesh(new T.CylinderGeometry(r1, r2, h, n), mat(color, rug, metal))), x, y, z);
export const malla = (geo, color, x, y, z, rug, metal) => en(sombra(new T.Mesh(geo, mat(color, rug, metal))), x, y, z);

// Plano con dibujo en canvas. dibujar(ctx, ancho, alto) trabaja en unidades de 100 px por unidad de escena.
export function cartel(w, h, dibujar, { luz = false, e = 3 } = {}) {
  const c = document.createElement('canvas');
  c.width = Math.round(w * 100 * e); c.height = Math.round(h * 100 * e);
  const x = c.getContext('2d'), tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 16;
  const o = { map: tex, transparent: true, polygonOffset: true, polygonOffsetFactor: -2 };
  const m = new T.Mesh(new T.PlaneGeometry(w, h), luz ? new T.MeshBasicMaterial({ ...o, toneMapped: false }) : new T.MeshStandardMaterial({ ...o, roughness: 0.7 }));
  m.receiveShadow = !luz;
  m.redibujar = f => { x.setTransform(e, 0, 0, e, 0, 0); x.clearRect(0, 0, w * 100, h * 100); (f || dibujar)(x, w * 100, h * 100); tex.needsUpdate = true; };
  m.redibujar();
  return m;
}
export const rr = (x, a, b, w, h, r, f) => { x.fillStyle = f; x.beginPath(); x.roundRect(a, b, w, h, r); x.fill(); };
export const txt = (x, s, a, b, px, f, al = 'left', fam = '"Instrument Sans", Arial, sans-serif', peso = 600) => {
  x.fillStyle = f; x.font = `${peso} ${px}px ${fam}`; x.textAlign = al; x.fillText(tr(s), a, b);
};
export const SYNE = 'Syne, Arial, sans-serif';

// Un estudio de fotos oscuro con pantallas de luz: el metal necesita algo con contraste para reflejar
function estudio() {
  const s = new T.Scene(), panel = (w, h, x, y, z, v) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(v, v, v), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  s.add(new T.Mesh(new T.SphereGeometry(20, 24, 16), new T.MeshBasicMaterial({ color: '#a5a2a8', side: T.BackSide })));
  panel(9, 5, 0, 12, 2, 5); panel(3, 12, -11, 3, 5, 4.5); panel(2, 11, 9, 2, 8, 3.5); panel(5, 3, 3, 4, 12, 1.6); panel(12, 5, 0, -9, 3, 0.12); panel(3, 10, 2, 0, -12, 2); panel(4, 9, 12, 1, -3, 0.05); panel(2.4, 9, -5, 0, 11, 0.06); panel(2, 9, 6, 0, 10, 0.1);
  return s;
}
let R = null, env = null, envMetal = null;
const escenas = new Set();
export const estado = { pausa: reducido };
export const pausar = v => { estado.pausa = v; };

const PASOS = [
  () => { if (R) return; R = new T.WebGLRenderer({ antialias: true, alpha: true }); R.shadowMap.enabled = true; R.shadowMap.autoUpdate = false; R.shadowMap.type = T.PCFShadowMap; requestAnimationFrame(cuadro); },
  () => { env ??= new T.PMREMGenerator(R).fromScene(new RoomEnvironment(), 0.04).texture; },
  () => { envMetal ??= new T.PMREMGenerator(R).fromScene(estudio(), 0.01).texture; },
];
function renderizador() { if (!envMetal) PASOS.forEach(f => f()); return R; }
// Lo mismo, pero dejando respirar a la página entre un paso y otro
const respiro = () => new Promise(r => setTimeout(r));
export async function calentar() { for (const f of PASOS) { f(); await respiro(); } }

export class Escena {
  // ancho/alto: tamaño de mundo que siempre tiene que entrar en el canvas
  constructor(canvas, { ancho, alto, centro = [0, 0, 0], az = 0.55, el = 0.52, arrastre = 0.6 }) {
    renderizador();
    Object.assign(this, { canvas, ancho, alto, az, el, arrastre, t: 0, giro: 0, vuelta: 0, meta: 0, anims: [], visible: false, sucio: true });
    this.ctx = canvas.getContext('2d');
    this.centro = new T.Vector3(...centro);
    this.s = new T.Scene(); this.s.environment = env; this.s.environmentIntensity = 0.36;
    this.cam = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 80);
    const sol = new T.DirectionalLight('#fff', 1.3); sol.position.set(-5, 12, 7); sol.castShadow = true;
    sol.shadow.mapSize.setScalar(innerWidth < 861 ? 1024 : 2048); sol.shadow.radius = 5; sol.shadow.normalBias = 0.03; sol.shadow.bias = -0.0004;
    Object.assign(sol.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 32 });
    this.s.add(sol, new T.HemisphereLight('#fff', '#f0d3dd', 0.42));
    this.raiz = new T.Group(); this.s.add(this.raiz);
    this.ojo = new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; this.sucio = true; }, { rootMargin: '80px' });
    this.ojo.observe(canvas);
    this.tam = new ResizeObserver(() => { this.sucio = true; }); this.tam.observe(canvas);
    this.gestos(); escenas.add(this);
  }
  // Sube texturas y compila materiales de a poco antes del primer cuadro, para que la página no se trabe
  async preparar() {
    const mapas = new Set(); this.s.traverse(o => { for (const m of [o.material].flat()) if (m) for (const t of [m.map, m.bumpMap]) if (t) mapas.add(t); });
    for (const t of mapas) { if (!escenas.has(this)) return; R.initTexture(t); await respiro(); }
    if (!escenas.has(this)) return;
    // Si la escena se descarta mientras compila (por ejemplo, al cambiar de idioma), se libera recién al terminar:
    // borrar un programa a medio compilar deja avisos de WebGL, y compileAsync de three.js falla.
    this.compilando = true; R.compile(this.s, this.cam);
    while (!R.info.programs.every(p => p.isReady())) await new Promise(r => setTimeout(r, 16));
    this.compilando = false; if (!escenas.has(this)) return liberar(this.s);
    // Un primer cuadro fuera de pantalla: así las sombras también quedan listas
    this.paso(0); this.dibujar(); this.lista = true; this.sucio = true; calma = performance.now() + 1500; // recién cargado, los primeros cuadros siempre son lentos
  }
  piso(y = 0, op = 0.16) {
    const m = new T.Mesh(new T.PlaneGeometry(40, 40), new T.ShadowMaterial({ color: '#7a1c40', opacity: op }));
    m.rotation.x = -Math.PI / 2; m.position.y = y; m.receiveShadow = true; this.raiz.add(m);
  }
  // Animación con duración en segundos. Con "reducir movimiento" salta directo al final.
  anim(d, f, fin, espera = 0) {
    if (reducido) { f(1); fin?.(); this.sucio = true; return; }
    this.anims.push({ d, f, fin, t: -espera });
  }
  luego(s, f) { this.anim(0.001, () => {}, f, s); }
  gestos() {
    const c = this.canvas, o = { signal: (this.fin = new AbortController()).signal }; let ini = null;
    c.addEventListener('pointerdown', e => { ini = { x: e.clientX, y: e.clientY, g: this.meta, m: 0 }; }, o);
    addEventListener('pointermove', e => {
      if (!ini) return; const d = e.clientX - ini.x; ini.m = Math.max(ini.m, Math.hypot(d, e.clientY - ini.y));
      if (ini.m > 6) { this.meta = lim(ini.g - d * 0.005, -this.arrastre, this.arrastre); if (reducido) this.giro = this.meta; this.sucio = true; }
    }, o);
    addEventListener('pointerup', e => { if (ini && ini.m <= 6 && e.target === c) this.toque(e); ini = null; }, o);
    addEventListener('pointercancel', () => { ini = null; }, o);
  }
  rayo(e) {
    const r = this.canvas.getBoundingClientRect(), ray = new T.Raycaster();
    ray.setFromCamera(new T.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), this.cam);
    for (const h of ray.intersectObject(this.raiz, true)) for (let o = h.object; o; o = o.parent) if (o.userData.toque) return o;
    return null;
  }
  toque(e) { this.rayo(e)?.userData.toque(); this.sucio = true; }
  paso(dt) {
    this.giro += (this.meta - this.giro) * Math.min(1, dt * 8);
    const vivas = this.anims; this.anims = [];
    for (const a of vivas) { a.t += dt; if (a.t >= 0) a.f(lim(a.t / a.d)); if (a.t >= a.d) a.fin?.(); else this.anims.push(a); }
    this.t += dt; this.cuadro?.(dt, this.t);
  }
  dibujar() {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight; if (!w || !h) return;
    const d = nitidez(w, h) * (this.escala || 1), W = this.W = Math.round(w * d), H = this.H = Math.round(h * d);
    if (this.canvas.width !== W || this.canvas.height !== H) { this.canvas.width = W; this.canvas.height = H; }
    const u = Math.max(this.ancho / w, this.alto / h) / 2, c = this.cam, a = this.az + this.giro + this.vuelta;
    c.left = -w * u; c.right = w * u; c.top = h * u; c.bottom = -h * u;
    c.position.set(Math.sin(a) * Math.cos(this.el), Math.sin(this.el), Math.cos(a) * Math.cos(this.el)).multiplyScalar(30).add(this.centro);
    c.lookAt(this.centro); c.updateProjectionMatrix();
    // Un solo lienzo de trabajo, del tamaño de la escena visible más grande: cada una dibuja en su esquina
    let mw = W, mh = H; for (const e of escenas) if (e.visible && e.W) { mw = Math.max(mw, e.W); mh = Math.max(mh, e.H); }
    const s = R.getSize(new T.Vector2()); if (s.x !== mw || s.y !== mh) R.setSize(mw, mh, false);
    // La sombra se rehace cuadro por medio: es lo más pesado y no se nota
    this.n = (this.n || 0) + 1; R.shadowMap.needsUpdate = nivel > 0 || this.sucio || this.n % 2 === 0;
    R.setViewport(0, 0, W, H); R.render(this.s, c);
    this.ctx.clearRect(0, 0, W, H); this.ctx.drawImage(R.domElement, 0, mh - H, W, H, 0, 0, W, H);
  }
  cerrar() { this.fin.abort(); this.ojo.disconnect(); this.tam.disconnect(); escenas.delete(this); this.anims = []; if (!this.compilando) liberar(this.s); }
}

// Se dibuja con más puntos de los que tiene la pantalla, para que los textos y bordes finos queden nítidos.
// Si el equipo no llega a dibujar fluido, primero hace menos cuadros por segundo (nivel 1) y recién después baja
// los puntos (nivel 2), sin quedar borroso para esa pantalla. Si se recupera, vuelve a subir.
const PUNTOS = 2.6e6; let nivel = 0, lentas = 0, rapidas = 0, subidas = 0, muestras = [], calma = 0;
function nitidez(w, h) {
  const pantalla = devicePixelRatio || 1;
  return nivel < 2 ? Math.min(lim(pantalla * 1.3, 1.6, 3), Math.max(Math.min(pantalla, 2), Math.sqrt(PUNTOS / (w * h)))) : lim(pantalla, 1, 1.5);
}
function medir(ms) {
  if (ms > 150 || performance.now() < calma) return; muestras.push(ms); if (muestras.length < 40) return;
  // Sin los peores cuadros: una pausa suelta de la página no cuenta como equipo lento
  const media = muestras.sort((a, b) => a - b).slice(0, 34).reduce((a, b) => a + b) / 34; muestras = [];
  lentas = media > 26 ? lentas + 1 : 0; rapidas = media < 18 ? rapidas + 1 : 0;
  if (lentas > 1 && nivel < 2) { nivel++; lentas = 0; for (const e of escenas) e.sucio = true; }
  else if (rapidas > 7 && nivel && subidas < 2) { nivel--; subidas++; rapidas = 0; for (const e of escenas) e.sucio = true; }
}
let antes = 0, dibujado = 0, activo = false;
function cuadro(n) {
  requestAnimationFrame(cuadro);
  const ms = n - antes; antes = n; let dibujo = false;
  if (nivel && n - dibujado < 28) { if (activo) medir(ms); return; }
  const dt = Math.min(0.05, (n - dibujado) / 1000); dibujado = n;
  for (const e of escenas) {
    if (!e.visible || !e.lista) continue;
    dibujo = true;
    // En pausa solo avanzan las acciones pedidas por la persona
    if (!estado.pausa || e.activa || e.anims.length) { e.paso(dt); e.dibujar(); }
    else if (e.sucio) { e.paso(0); e.giro = e.meta; e.dibujar(); }
    e.sucio = false;
  }
  activo = dibujo && !estado.pausa; if (activo) medir(ms); else muestras = [];
}
function liberar(o) {
  const comunes = new Set(Object.values(mats));
  o.traverse(m => { m.geometry?.dispose(); m.shadow?.dispose?.(); for (const q of [m.material].flat()) if (q && !comunes.has(q)) { q.map?.dispose(); q.bumpMap?.dispose(); q.dispose(); } if (m.isInstancedMesh) m.dispose(); });
}
