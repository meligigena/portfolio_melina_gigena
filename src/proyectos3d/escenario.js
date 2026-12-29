// Cada proyecto tiene dos momentos atados al scroll:
// 1) objeto y título grandes, a pantalla completa; 2) recuadro con el objeto a un costado y la información.
const lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mz = (a, b, t) => a + (b - a) * t;
const suave = t => { t = lim(t); return t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2; };
const sale = t => 1 - (1 - lim(t)) ** 4;
const rebote = t => { t = lim(t) - 1; return 1 + 2.3 * t ** 3 + 1.3 * t ** 2; };
const PROPORCION = 1.42, todos = new Set(); let raf = 0;
const calma = matchMedia('(prefers-reduced-motion: reduce)');

export class Escenario {
  constructor(sec, indice) {
    const q = s => sec.querySelector(s);
    Object.assign(this, { sec, fijo: q('.p3d-fijo'), fondo: q('.p3d-fondo'), obj: q('.p3d-objeto'), info: q('.p3d-info'), h: q('.p3d-titulo'), boton: q('.p3d-accion'), pista: q('.p3d-pista'), izq: indice % 2 === 0, p: 0, ent: 0, tit: 0, e: null, sinObjeto: false, espera: 0, techo: 0 });
    this.titulo = this.h.textContent; this.items = [...this.info.children].filter(n => n !== this.h);
    // Si alguien llega con el teclado, la página baja hasta donde la información se ve
    sec.addEventListener('focusin', () => { if (!this.quieto && this.meta() < 0.8) scrollTo({ top: scrollY + sec.getBoundingClientRect().top - this.techo + (sec.offsetHeight - this.H) * 0.92, behavior: 'instant' }); }, { signal: (this.fin = new AbortController()).signal });
    (this.tam = new ResizeObserver(() => this.medir())).observe(this.fijo);
    todos.add(this); raf ||= requestAnimationFrame(cuadro); document.fonts.ready.then(() => { if (todos.has(this)) this.medir(); });
  }
  // La escena 3D se conecta cuando termina de cargar; si no puede cargar, los textos aparecen igual
  conectar(e) { this.e = e; if (e) e.escala = this.escala; else this.sinObjeto = true; if (this.listo) this.pintar(); }
  destruir() { this.fin.abort(); this.tam.disconnect(); todos.delete(this); this.h.textContent = this.titulo; }
  medir() {
    this.quieto = calma.matches || innerHeight < 600; this.sec.classList.toggle('p3d-quieto', this.quieto);
    const W = this.W = this.fijo.clientWidth, H = this.H = this.fijo.clientHeight; if (!W || !H) return;
    this.techo = this.quieto ? 0 : parseFloat(getComputedStyle(this.fijo).top) || 0; // alto del encabezado fijo
    const movil = W <= 860, gx = movil ? 12 : Math.max(W * 0.05, (W - 1248) / 2), gy = movil ? 12 : Math.max(24, (H - 640) / 2), cw = W - 2 * gx, ch = H - 2 * gy;
    Object.assign(this, { gx, gy, radio: movil ? 26 : 32 });
    const s = this.info.style, col = cw * 0.35;
    if (movil) Object.assign(s, { left: gx + 20 + 'px', width: cw - 40 + 'px', top: 'auto', bottom: gy + 20 + 'px', height: 'auto' });
    else Object.assign(s, { left: (this.izq ? gx + cw * 0.61 : gx + cw * 0.05) + 'px', width: col + 'px', top: gy + 'px', bottom: 'auto', height: ch + 'px' });
    // Separar el título en renglones para que cada uno viaje por su cuenta
    this.h.replaceChildren(...this.titulo.split(' ').flatMap((w, i) => { const n = document.createElement('span'); n.textContent = w; return i ? [' ', n] : [n]; }));
    const filas = []; let y = null; for (const n of this.h.children) { if (n.offsetTop !== y) { filas.push([]); y = n.offsetTop; } filas.at(-1).push(n.textContent); }
    this.h.replaceChildren(...filas.flatMap((f, i) => { const n = document.createElement('span'); n.className = 'p3d-fila'; n.textContent = f.join(' '); return i ? [' ', n] : [n]; }));
    this.items.forEach(n => { n.style.transform = ''; });
    const b = this.fijo.getBoundingClientRect(), fs = parseFloat(getComputedStyle(this.h).fontSize);
    const m = [...this.h.children].map(n => { const r = n.getBoundingClientRect(); return { n, x: r.left - b.left, y: r.top - b.top, w: r.width, h: r.height }; });
    const S = this.S = Math.min((movil ? Math.min(46, W * 0.115) : Math.min(92, W * 0.064, H * 0.105)) / fs, (W - 2 * (movil ? 18 : gx)) / Math.max(...m.map(r => r.w)));
    const alto = m.length * m[0].h * S, wm = Math.min(W * 1.02, (H - alto - 90) * PROPORCION), hm = wm / PROPORCION, margen = (H - hm - alto) / 2;
    // En celular el título va debajo del objeto, así no se cruzan al moverse
    const arriba = movil ? margen + hm - 6 : H * 0.075; this.filas = m.map((r, i) => ({ ...r, dx: (W - r.w * S) / 2 - r.x, dy: arriba + i * r.h * S - r.y }));
    const bajo = arriba + m.length * m[0].h * S, resto = H - bajo;
    const w1 = this.w1 = Math.round(movil ? wm : Math.min(W * 0.74, (resto - 8) * PROPORCION)), h1 = w1 / PROPORCION;
    Object.assign(this.obj.style, { width: w1 + 'px', height: h1 + 'px' });
    this.a = { x: W / 2, y: movil ? margen + hm / 2 - 12 : bajo + resto * 0.49, s: 1 };
    if (movil) { const libre = H - gy - 20 - this.info.offsetHeight - gy, w2 = Math.min(cw, (libre - 40) * PROPORCION); this.b = { x: W / 2, y: gy + (libre - 40) / 2 + 2, s: w2 / w1 }; }
    else { const w2 = Math.min(cw * 0.59, (ch - 80) * PROPORCION); this.b = { x: this.izq ? gx + cw * 0.305 : gx + cw * 0.695, y: H / 2 - 22, s: w2 / w1 }; }
    Object.assign(this.boton.style, { left: this.b.x + 'px', top: this.b.y + h1 * this.b.s / 2 - (movil ? 8 : 4) + 'px' });
    this.escala = Math.max(1, this.b.s); if (this.e) this.e.escala = this.escala; // en algunas pantallas el objeto termina más grande
    if (this.quieto) this.p = this.ent = this.tit = 1; // sin movimiento, los textos están a la vista desde el principio
    this.listo = true; this.pintar(true);
  }
  meta() { const r = this.sec.getBoundingClientRect(); return this.quieto ? 1 : lim((this.techo - r.top) / (r.height - this.H)); }
  paso(dt) {
    if (!this.listo || !this.W) return;
    const r = this.sec.getBoundingClientRect(); if (r.bottom < -50 || r.top > innerHeight + 50) { if (r.top > 0 && !this.quieto) this.ent = this.tit = 0; this.p = this.meta(); return; }
    const m = this.meta(), antes = this.p + this.ent * 9 + this.tit * 99;
    this.p = this.quieto ? 1 : Math.abs(m - this.p) < 0.0005 ? m : mz(this.p, m, 1 - Math.exp(-dt * 11));
    if (this.quieto) this.ent = this.tit = 1; else if (r.top < innerHeight * 0.62 && (this.e || this.sinObjeto || (this.espera += dt) > 2.5)) this.ent = Math.min(1, this.ent + dt / 1.15);
    // El título entra con el objeto; si se llega directo al recuadro, no lo espera
    if (this.ent > this.tit) this.tit = this.ent; else if (this.tit < 1 && (this.tit > this.ent || this.p > 0.7)) this.tit = Math.min(1, this.tit + dt / 0.8);
    if (this.p + this.ent * 9 + this.tit * 99 !== antes) this.pintar();
  }
  pintar() {
    const { p, ent, tit, W, a, b, S } = this, k = suave((p - 0.1) / 0.42), ky = suave((p - 0.19) / 0.44), q = this.quieto ? 1 : k;
    this.fondo.style.clipPath = `inset(${this.gy * q}px ${this.gx * q}px round ${this.radio * q}px)`;
    const s = mz(a.s, b.s, k) * mz(0.62, 1, rebote(ent)), arco = Math.sin(k * Math.PI) * this.H * 0.03;
    this.obj.style.transform = `translate(${mz(a.x, b.x, k)}px,${mz(a.y, b.y, ky) + arco + (1 - sale(ent)) * this.H * 0.16}px) translate(-50%,-50%) scale(${s})`;
    this.obj.style.opacity = lim(ent * 3);
    if (this.e) { this.e.vuelta = (1 - sale(ent)) * -1.5 + (1 - k) * (this.izq ? -0.3 : 0.12); this.e.sucio = true; }
    this.filas.forEach((f, i) => { const t = sale((tit - 0.18 - i * 0.12) / 0.6); f.n.style.transform = `translate(${f.dx * (1 - k)}px,${this.filas[0].dy * (1 - ky) + i * f.h * (mz(S, 1, k) - 1) + (1 - t) * 70}px) scale(${mz(S, 1, k)})`; f.n.style.opacity = t; });
    const ver = (n, i, c = '') => { const t = sale((p - 0.43 - i * 0.03) / 0.2); n.style.opacity = t; n.style.transform = `${c}translateY(${(1 - t) * (n.classList.contains('p3d-categoria') ? -14 : 34)}px)`; n.style.pointerEvents = t > 0.5 ? '' : 'none'; };
    this.items.forEach((n, i) => ver(n, i || 5)); // la categoría entra al final, cuando el título ya llegó
    ver(this.boton, 3, 'translateX(-50%) ');
    if (this.pista) this.pista.style.opacity = lim(1 - p * 9) * lim(ent * 3 - 2);
  }
}
let ult = 0;
function cuadro(n) { const dt = Math.min(0.12, (n - ult) / 1000); ult = n; for (const t of todos) t.paso(dt); raf = todos.size ? requestAnimationFrame(cuadro) : 0; }
calma.addEventListener('change', () => todos.forEach(t => t.medir()));
