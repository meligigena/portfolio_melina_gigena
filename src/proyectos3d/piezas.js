// Piezas y movimientos que comparten las escenas.
import { T, caja, metal, pieza, mezcla, suave } from './kit.js';

export const latido = (e, o, f = 0.12) => e.anim(0.35, t => { const k = 1 + Math.sin(t * Math.PI) * f; o.scale.set(k, 2 - k, k); });
export const vuelo = (e, o, a, b, alto, d, fin) => e.anim(d, t => {
  const k = suave(t); o.position.set(mezcla(a.x, b.x, k), mezcla(a.y, b.y, k) + Math.sin(k * Math.PI) * alto, mezcla(a.z, b.z, k)); o.rotation.y = k * Math.PI * 2;
}, fin);
// Celular con marco de metal
export function celular(w, h, marco = '#2a2a2e') {
  const g = new T.Group(), m = caja(w, h, 0.24, 0.24, '#111', 0, h / 2, 0); m.material = metal(marco, 0.32, 1.1); g.add(m, caja(w - 0.07, h - 0.07, 0.25, 0.21, '#0b0b0c', 0, h / 2, 0, 0.15));
  for (const y of [0.74, 0.62]) g.add(pieza(caja(0.05, 0.34, 0.09, 0.02, '#111').geometry, m.material, w / 2 + 0.01, h * y, 0));
  return g;
}

// Pretty Odd: anillos Lilith y Espiral en acero, y la pulsera Stone de piedras y perlas
const tubo = (pts, r, cerrado = false, n = 140) => new T.TubeGeometry(new T.CatmullRomCurve3(pts, cerrado, 'catmullrom', 0.5), n, r, 14, cerrado);
const aro = (g, m) => { const o = pieza(new T.TorusGeometry(0.5, 0.07, 18, 72), m, 0, 0.55, 0); o.scale.z = 1.7; g.add(o); };

export function lilith() { // corazón con púas
  const g = new T.Group(), m = metal('#ffffff', 0.12, 1.15); aro(g, m);
  const p = t => new T.Vector3(16 * Math.sin(t) ** 3, 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t), 0).multiplyScalar(0.027), c = new T.Group();
  c.add(pieza(tubo(Array.from({ length: 48 }, (_, i) => p(i / 48 * Math.PI * 2)), 0.072, true), m));
  for (const t of [0.55, 1.15, 1.8, 2.5, 3.14, 3.78, 4.48, 5.13, 5.73]) { const q = p(t), d = q.clone().normalize(), k = pieza(new T.ConeGeometry(0.066, 0.3, 18), m); k.position.copy(q).addScaledVector(d, 0.15); k.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d); c.add(k); }
  c.position.set(0, 1.12, 0.1); g.add(c); return g;
}
export function espiral() {
  const g = new T.Group(), m = metal('#ffffff', 0.12, 1.15); aro(g, m);
  const s = pieza(tubo(Array.from({ length: 70 }, (_, i) => { const t = i / 69, w = t * Math.PI * 5; return new T.Vector3(Math.cos(w) * (0.06 + t * 0.44), Math.sin(w) * (0.06 + t * 0.44), 0.1 * (1 - t)); }), 0.078), m, 0, 1.12, 0.1);
  for (const [t, z] of [[0, 0.1], [1, 0]]) { const w = t * Math.PI * 5, r = 0.06 + t * 0.44; s.add(pieza(new T.SphereGeometry(0.078, 16, 12), m, Math.cos(w) * r, Math.sin(w) * r, z)); }
  g.add(s); return g;
}
export function pulsera() { // piedras irregulares pulidas, perlas alargadas y bolitas de acero
  const g = new T.Group(), a = new T.Group(), m = metal('#ffffff', 0.14, 1.1), R = 0.62, tonos = ['#1b191b', '#3e6b43', '#8fae74', '#1b191b', '#2f5236', '#6d5a44'], perla = new T.MeshPhysicalMaterial({ color: '#f6efe6', roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.1, iridescence: 0.35 }), N = 14;
  for (let i = 0; i < N; i++) { const w = i / N * Math.PI * 2, esPerla = i % 2, geo = new T.SphereGeometry(0.115, 20, 14);
    if (!esPerla) { const v = geo.attributes.position; for (let k = 0; k < v.count; k++) { const x = v.getX(k) * 9, y = v.getY(k) * 9, z = v.getZ(k) * 9, f = 1.05 + 0.2 * Math.sin(x * 1.7 + i * 2) * Math.cos(y * 2.1 + i) + 0.14 * Math.sin(z * 2.6 + i * 3); v.setXYZ(k, v.getX(k) * f, v.getY(k) * f, v.getZ(k) * f); } geo.computeVertexNormals(); }
    const o = pieza(geo, esPerla ? perla : new T.MeshPhysicalMaterial({ color: tonos[(i / 2) % tonos.length | 0], roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.08 }), Math.cos(w) * R, Math.sin(w) * R, 0); o.rotation.z = w; o.scale.set(0.86, esPerla ? 1.12 : 1.18, 0.86); a.add(o);
    const u = w + Math.PI / N; a.add(pieza(new T.SphereGeometry(0.042, 14, 10), m, Math.cos(u) * R, Math.sin(u) * R, 0)); }
  a.position.y = 0.74; g.add(a); return g;
}

// Reportes de soporte TI: violetas del reporte y su gráfico de anillo, con un alto distinto por porción. s: tamaño de un píxel de la captura
export const VIOLETAS = ['#3a2563', '#553b93', '#8f6fd0', '#a78fdb', '#c7b8ea'];
export function anillo(s) {
  const g = new T.Group(); let a = Math.PI / 2;
  [52.07, 28.27, 7.47, 2.03, 10.16].forEach((p, i) => { const b = a - p / 50 * Math.PI, f = new T.Shape(); f.absarc(0, 0, 80 * s, a, b, true); f.absarc(0, 0, 54 * s, b, a, false); g.add(pieza(new T.ExtrudeGeometry(f, { depth: [100, 78, 58, 46, 58][i] * s, bevelEnabled: true, bevelSize: 1.2 * s, bevelThickness: 1.8 * s, bevelSegments: 2, curveSegments: 40 }), new T.MeshStandardMaterial({ color: VIOLETAS[i], roughness: 0.38 }))); a = b; });
  return g;
}
