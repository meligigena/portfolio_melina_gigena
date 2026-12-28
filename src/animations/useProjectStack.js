import { gsap, ScrollTrigger, useGSAP } from './gsap';

// Each stacked card stops a little lower than the one before, so their edges stay in view.
const STEP = 12;
const MARGIN = 16;
const MAX_HEIGHT = 640;
const MAX_OVERFLOW = 1.5;

// Height of the screen with the browser bars showing: it doesn't change while scrolling on phones.
function stableScreenHeight() {
  const probe = document.createElement('div');
  probe.style.cssText = 'position:absolute;visibility:hidden;height:100svh';
  document.body.append(probe);
  const height = probe.offsetHeight || window.innerHeight;
  probe.remove();
  return height;
}

// Tells where each card stops, or null when they should stay as a plain list.
// On upright phones a card can be taller than the screen: it stops once its end is in view, so all of it can be read
// before the next one covers it. Anywhere else cards only stack if they fit.
function measure(list, cards) {
  delete list.dataset.stacked;
  const screen = stableScreenHeight();
  const header = document.querySelector('.site-header').offsetHeight;
  const available = screen - header - MARGIN * 2 - STEP * (cards.length - 1);
  const tallest = Math.max(...cards.map((card) => card.offsetHeight));
  const fits = tallest <= available;
  if (!fits && (window.innerWidth > screen || tallest > screen * MAX_OVERFLOW)) return null;
  const height = Math.max(tallest, Math.min(available, MAX_HEIGHT));
  const tops = cards.map((card, index) => (fits
    ? header + MARGIN + (available - height) / 2 + index * STEP
    : Math.min(header + MARGIN, screen - height - MARGIN)));
  list.style.setProperty('--stack-height', `${height}px`);
  cards.forEach((card, index) => card.style.setProperty('--stack-top', `${tops[index]}px`));
  list.dataset.stacked = '';
  return tops;
}

function countDown(element) {
  const time = { minutes: Number(element.dataset.from) };
  const write = () => { element.textContent = time.minutes >= 60 ? `${Math.round(time.minutes / 60)} h` : `${Math.round(time.minutes)} min`; };
  return gsap.to(time, { minutes: Number(element.dataset.to), duration: 1.7, ease: 'power2.inOut', onStart: write, onUpdate: write });
}

// The cover opens like a curtain, the text follows line by line and the result counts down.
function revealCard(card, trigger, start) {
  const timeline = gsap.timeline({ scrollTrigger: { trigger, start, once: true }, defaults: { ease: 'power3.out' } })
    .from(card.querySelector('.cl-project-cover'), { clipPath: 'inset(0% 0% 100% 0% round 20px)', duration: 1, ease: 'power3.inOut' })
    .from(card.querySelectorAll('.cl-project-copy > *'), { y: 34, opacity: 0, duration: 0.7, stagger: 0.07 }, 0.35);
  const counter = card.querySelector('.cl-count');
  if (counter) timeline.add(countDown(counter), 0.6);
}

export default function useProjectStack(root, language) {
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const list = root.current.querySelector('.cl-stack');
      const cards = [...list.querySelectorAll('.cl-project')];
      // Sticky cards move while they are measured, so the triggers follow these fixed marks right above each one.
      const marks = [...list.querySelectorAll('.cl-stack-mark')];
      let motion;
      let tops = null;
      let size = '';

      const build = () => {
        motion?.revert();
        tops = measure(list, cards);
        const header = document.querySelector('.site-header').offsetHeight;
        size = `${window.innerWidth}x${stableScreenHeight()}`;
        motion = gsap.context(() => cards.forEach((card, index) => {
          const zoom = card.querySelector('.cl-project-zoom');
          if (!tops) {
            revealCard(card, card, 'top 82%');
            gsap.fromTo(zoom, { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'top 15%', scrub: true } });
            return;
          }
          // Straight by the time its top reaches the header, even if it keeps moving up to show its end.
          const arrival = { trigger: marks[index], start: 'bottom bottom', end: `bottom ${Math.max(tops[index], header + MARGIN)}px`, scrub: true };
          revealCard(card, marks[index], 'bottom 72%');
          gsap.fromTo(zoom, { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { ...arrival } });
          if (index === 0) return;
          gsap.fromTo(card, { rotation: index % 2 ? 4 : -4 }, { rotation: 0, ease: 'none', scrollTrigger: { ...arrival } });
          gsap.to(cards[index - 1], { scale: 0.93, ease: 'none', scrollTrigger: { ...arrival } });
        }), root.current);
        ScrollTrigger.refresh();
      };

      // Going back with the keyboard reaches cards that are under others: bring that card to the front.
      const onFocus = (event) => {
        const index = cards.findIndex((card) => card.contains(event.target));
        if (!tops || index < 0 || !event.target.matches(':focus-visible')) return;
        const resting = marks[index].getBoundingClientRect().bottom + window.scrollY - tops[index];
        const next = marks[index + 1]?.getBoundingClientRect().bottom ?? Infinity;
        if (next < cards[index].getBoundingClientRect().bottom) window.scrollTo({ top: resting, behavior: 'instant' });
      };
      const onResize = () => { if (size !== `${window.innerWidth}x${stableScreenHeight()}`) build(); };

      let active = true;
      build();
      document.fonts.ready.then(() => { if (active) build(); });
      list.addEventListener('focusin', onFocus);
      window.addEventListener('resize', onResize);
      return () => {
        active = false;
        list.removeEventListener('focusin', onFocus);
        window.removeEventListener('resize', onResize);
        motion.revert();
        delete list.dataset.stacked;
      };
    });
    return () => media.revert();
  }, { scope: root, dependencies: [language], revertOnUpdate: true });
}
