import { useEffect, useRef } from 'react';
import idle from '../assets/character/idle.webp';
import sprite from '../assets/character/turn-sprite.webp';
import { SPRITE, frameForPointer } from '../animations/characterFrames';
import { useLanguage } from '../i18n/language';

const EASING = 7;
const MAX_FRAMES_PER_SECOND = 95;
// The turn it makes by itself: [milliseconds, frame]. One side, the other and back to the front.
const DEMO_TURN = [[0, 6], [1100, 69], [2400, SPRITE.idle]];
const DEMO_LENGTH = 3200;
const DEMO_DELAY = 900;
// A finger has to travel this far sideways to count as using it: touching it to scroll the page doesn't.
const MIN_SWIPE = 24;

// Turns the head towards the pointer by scrubbing a sprite, and goes back to the idle portrait when it leaves.
// With onDemo, it first turns once by itself when it comes into view; onUse tells when someone moves it.
function followPointer(root, { onDemo, onUse }) {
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
  let demo = null;
  let used = false;
  let touchStart = 0;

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
  const endDemo = () => {
    demo?.timers.forEach(clearTimeout);
    demo = null;
  };
  const look = (event) => {
    // Touch only counts on the portrait itself, so scrolling the page neither moves it nor downloads the sprite.
    if (event.pointerType !== 'mouse' && !root.contains(event.target)) return;
    const onCharacter = root.contains(event.target);
    if (demo && !onCharacter) { demo.pointer = event; return; }
    endDemo();
    if (event.type === 'pointerdown') touchStart = event.clientX;
    if (onCharacter && !used && (event.pointerType === 'mouse' || Math.abs(event.clientX - touchStart) > MIN_SWIPE)) {
      used = true;
      onUse?.();
    }
    if (event.clientY > hero.getBoundingClientRect().bottom) { rest(); return; }
    load();
    const box = root.getBoundingClientRect();
    target = frameForPointer(event.clientX, box.left + box.width / 2, window.innerWidth);
    start();
  };
  const playDemo = () => {
    if (!ready || demo || used) return;
    demo = { pointer: null };
    demo.timers = DEMO_TURN.map(([time, frame]) => setTimeout(() => { target = frame; start(); }, time));
    demo.timers.push(setTimeout(() => {
      const { pointer } = demo;
      demo = null;
      if (pointer) look(pointer);
    }, DEMO_LENGTH));
    onDemo();
  };
  // During the demo, only touches elsewhere get here: they must not stop it.
  const release = () => { if (!demo) rest(); };
  const onPointerUp = (event) => { if (event.pointerType !== 'mouse') release(); };
  // Scrolling moves the hero away without any pointer event.
  const onScroll = () => { if (target !== SPRITE.idle && hero.getBoundingClientRect().bottom < 0) { endDemo(); rest(); } };
  const onLeave = () => { if (demo) demo.pointer = null; else rest(); };

  // The demo waits for the page to finish loading and for the character to be in view, so its sprite never delays the rest.
  let demoDelay = 0;
  let demoPending = false;
  const observer = onDemo && new IntersectionObserver(([entry]) => {
    clearTimeout(demoDelay);
    if (!entry.isIntersecting) return;
    demoDelay = setTimeout(() => {
      observer.disconnect();
      demoPending = true;
      load();
      playDemo();
    }, DEMO_DELAY);
  }, { threshold: 0.6 });
  const watch = () => observer.observe(root);
  if (observer) {
    if (document.readyState === 'complete') watch();
    else window.addEventListener('load', watch, { once: true });
  }

  sheet.onload = () => {
    ready = true;
    if (demoPending) playDemo();
    start();
  };
  window.addEventListener('pointermove', look, { passive: true });
  window.addEventListener('pointerdown', look, { passive: true });
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', release);
  window.addEventListener('scroll', onScroll, { passive: true });
  document.documentElement.addEventListener('pointerleave', onLeave);
  return () => {
    sheet.onload = null;
    endDemo();
    clearTimeout(demoDelay);
    observer?.disconnect();
    window.removeEventListener('load', watch);
    cancelAnimationFrame(request);
    canvas.style.opacity = 0;
    delete root.dataset.frame;
    window.removeEventListener('pointermove', look);
    window.removeEventListener('pointerdown', look);
    window.removeEventListener('pointerup', onPointerUp);
    window.removeEventListener('pointercancel', release);
    window.removeEventListener('scroll', onScroll);
    document.documentElement.removeEventListener('pointerleave', onLeave);
  };
}

export default function HeroCharacter({ onDemo, onUse }) {
  const root = useRef(null);
  const { t } = useLanguage();

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let stop;
    const sync = () => {
      stop?.();
      stop = reduced.matches ? undefined : followPointer(root.current, { onDemo, onUse });
    };
    sync();
    reduced.addEventListener('change', sync);
    return () => { reduced.removeEventListener('change', sync); stop?.(); };
  }, [onDemo, onUse]);

  return <div className="hero-character" ref={root}>
    <img src={idle} alt={t({ es: 'Personaje animado de Melina Gigena, sonriendo frente a una notebook', en: 'Animated character of Melina Gigena, smiling behind a laptop' })} width="768" height="931" fetchPriority="high" />
    <canvas width={SPRITE.width} height={SPRITE.height} aria-hidden="true" />
  </div>;
}
