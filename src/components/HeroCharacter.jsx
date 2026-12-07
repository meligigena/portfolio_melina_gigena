import { useEffect, useRef } from 'react';
import idle from '../assets/character/idle.webp';
import sprite from '../assets/character/turn-sprite.webp';
import { SPRITE, frameForPointer } from '../animations/characterFrames';
import { useLanguage } from '../i18n/language';

const EASING = 7;
const MAX_FRAMES_PER_SECOND = 95;

// Turns the head towards the pointer by scrubbing a sprite, and goes back to the idle portrait when it leaves.
function followPointer(root) {
  const canvas = root.querySelector('canvas');
  const hero = root.closest('section');
  const context = canvas.getContext('2d');
  const sheet = new Image();
  let ready = false;
  let target = SPRITE.idle;
  let current = SPRITE.idle;
  let shown = SPRITE.idle;
  let last = 0;
  let request = 0;

  const draw = (frame) => {
    if (frame === shown) return;
    shown = frame;
    root.dataset.frame = frame;
    const column = frame % SPRITE.columns;
    const row = Math.floor(frame / SPRITE.columns);
    context.drawImage(sheet, column * SPRITE.width, row * SPRITE.height, SPRITE.width, SPRITE.height, 0, 0, SPRITE.width, SPRITE.height);
    // At rest the sharper still image shows through.
    canvas.style.opacity = frame === SPRITE.idle ? 0 : 1;
  };
  const tick = (now) => {
    const elapsed = Math.min(0.05, Math.max(0, now - last) / 1000);
    last = now;
    const limit = MAX_FRAMES_PER_SECOND * elapsed;
    const step = (target - current) * (1 - Math.exp(-elapsed * EASING));
    current += Math.min(limit, Math.max(-limit, step));
    if (Math.abs(target - current) < 0.3) current = target;
    draw(Math.round(current));
    request = current === target ? 0 : requestAnimationFrame(tick);
  };
  const start = () => {
    if (!ready || request || target === current) return;
    last = performance.now();
    request = requestAnimationFrame(tick);
  };
  const load = () => { if (!sheet.src) sheet.src = sprite; };
  const rest = () => { target = SPRITE.idle; start(); };
  const look = (event) => {
    // Touch only counts on the portrait itself, so scrolling the page neither moves it nor downloads the sprite.
    if (event.pointerType !== 'mouse' && !root.contains(event.target)) return;
    if (event.clientY > hero.getBoundingClientRect().bottom) { rest(); return; }
    load();
    const box = root.getBoundingClientRect();
    target = frameForPointer(event.clientX, box.left + box.width / 2, window.innerWidth);
    start();
  };
  const onPointerUp = (event) => { if (event.pointerType !== 'mouse') rest(); };
  // Scrolling moves the hero away without any pointer event.
  const onScroll = () => { if (target !== SPRITE.idle && hero.getBoundingClientRect().bottom < 0) rest(); };

  sheet.onload = () => { ready = true; start(); };
  window.addEventListener('pointermove', look, { passive: true });
  window.addEventListener('pointerdown', look, { passive: true });
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', rest);
  window.addEventListener('scroll', onScroll, { passive: true });
  document.documentElement.addEventListener('pointerleave', rest);
  return () => {
    sheet.onload = null;
    cancelAnimationFrame(request);
    canvas.style.opacity = 0;
    delete root.dataset.frame;
    window.removeEventListener('pointermove', look);
    window.removeEventListener('pointerdown', look);
    window.removeEventListener('pointerup', onPointerUp);
    window.removeEventListener('pointercancel', rest);
    window.removeEventListener('scroll', onScroll);
    document.documentElement.removeEventListener('pointerleave', rest);
  };
}

export default function HeroCharacter() {
  const root = useRef(null);
  const { t } = useLanguage();

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let stop;
    const sync = () => {
      stop?.();
      stop = reduced.matches ? undefined : followPointer(root.current);
    };
    sync();
    reduced.addEventListener('change', sync);
    return () => { reduced.removeEventListener('change', sync); stop?.(); };
  }, []);

  return <div className="hero-character" ref={root}>
    <img src={idle} alt={t({ es: 'Personaje animado de Melina Gigena, sonriendo frente a una notebook', en: 'Animated character of Melina Gigena, smiling behind a laptop' })} width="768" height="931" fetchPriority="high" />
    <canvas width={SPRITE.width} height={SPRITE.height} aria-hidden="true" />
  </div>;
}
