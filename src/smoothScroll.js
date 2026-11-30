import { useEffect } from 'react';
import { gsap } from './animations/gsap';

// Skip links stay instant: they exist to jump, not to travel.
const INSTANT_LINKS = '.skip-link, .gallery-skip';
let active = null;

function targetTop(element) {
  const margin = parseFloat(getComputedStyle(element).scrollMarginTop) || 0;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return Math.max(0, Math.min(max, element.getBoundingClientRect().top + window.scrollY - margin));
}

// Travels through the page to the element: a quick, visible ride instead of a jump.
export function scrollToElement(element) {
  active?.kill();
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo({ top: targetTop(element), behavior: 'instant' });
    return;
  }
  const start = window.scrollY;
  const distance = Math.abs(targetTop(element) - start);
  const ride = { progress: 0 };
  const stop = () => active?.kill();
  const cleanup = () => ['wheel', 'touchstart', 'keydown'].forEach((type) => window.removeEventListener(type, stop));
  ['wheel', 'touchstart', 'keydown'].forEach((type) => window.addEventListener(type, stop, { passive: true }));
  active = gsap.to(ride, {
    progress: 1,
    duration: Math.min(1.6, 0.7 + distance / 5000),
    ease: 'power3.inOut',
    // The target is measured on every frame so lazy images or pinned sections can't make it miss.
    onUpdate: () => window.scrollTo({ top: start + (targetTop(element) - start) * ride.progress, behavior: 'instant' }),
    onComplete: cleanup,
    onInterrupt: cleanup,
  });
}

// Turns every in-page "#section" link into that ride.
export function useSmoothAnchors() {
  useEffect(() => {
    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest?.('a[href^="#"]');
      if (!link || link.matches(INSTANT_LINKS)) return;
      const id = decodeURIComponent(link.getAttribute('href').slice(1));
      const element = id && document.getElementById(id);
      if (!element) return;
      event.preventDefault();
      if (window.location.hash !== `#${id}`) history.pushState(null, '', `#${id}`);
      scrollToElement(element);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
}
