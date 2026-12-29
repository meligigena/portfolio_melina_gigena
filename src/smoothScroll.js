import { useEffect, useLayoutEffect } from 'react';
import { gsap } from './animations/gsap';
import { showProject } from './projectNavigation';

// Skip links stay instant: they exist to jump, not to travel.
const INSTANT_LINKS = '.skip-link, .gallery-skip';
// The list of projects too, so choosing one doesn't play the animations of the others on the way.
const DIRECT_LINKS = '.nav-project';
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
  const duration = Math.min(1.6, 0.7 + distance / 5000);
  const ease = gsap.parseEase('power3.inOut');
  const departure = performance.now();
  const stop = () => active?.kill();
  const cleanup = () => ['wheel', 'touchstart', 'keydown'].forEach((type) => window.removeEventListener(type, stop));
  ['wheel', 'touchstart', 'keydown'].forEach((type) => window.addEventListener(type, stop, { passive: true }));
  // Follows the clock, not the frames: on a slow computer the ride has fewer steps but takes the same time.
  let frame = 0;
  const step = () => {
    const progress = Math.min(1, (performance.now() - departure) / (duration * 1000));
    // The target is measured on every frame so lazy images or pinned sections can't make it miss.
    window.scrollTo({ top: start + (targetTop(element) - start) * ease(progress), behavior: 'instant' });
    if (progress < 1) frame = requestAnimationFrame(step);
    else ride.kill();
  };
  const ride = { kill: () => { cancelAnimationFrame(frame); cleanup(); if (active === ride) active = null; } };
  active = ride;
  frame = requestAnimationFrame(step);
}

// Goes straight to the element, and the next Tab continues from it.
export function goToElement(element) {
  active?.kill();
  window.scrollTo({ top: targetTop(element), behavior: 'instant' });
  element.focus({ preventScroll: true });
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
      const direct = link.matches(DIRECT_LINKS);
      if (!element && !direct) return;
      event.preventDefault();
      if (window.location.hash !== `#${id}`) history.pushState(null, '', `#${id}`);
      // A filter can be hiding the chosen project: the gallery brings it back.
      if (!element) showProject(id.replace('proyecto-', ''));
      else if (direct) goToElement(element);
      else scrollToElement(element);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
}

// Goes to the element and stays on it while fonts, images and the projects settle, until the visitor moves.
const SETTLE_TIME = 3000;
export function stayOnElement(element) {
  const align = () => window.scrollTo({ top: targetTop(element), behavior: 'instant' });
  const observer = new ResizeObserver(align);
  const inputs = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
  const stop = () => {
    observer.disconnect();
    clearTimeout(timer);
    inputs.forEach((type) => window.removeEventListener(type, stop));
  };
  const timer = setTimeout(stop, SETTLE_TIME);
  inputs.forEach((type) => window.addEventListener(type, stop, { passive: true }));
  align();
  observer.observe(document.body);
  return stop;
}

// Arriving from another page with "/#section": the browser looks for the section before React draws it, so go there once
// it exists. Back and reload keep the browser's own position.
export function useArrivalSection(enabled) {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    const element = enabled && id && document.getElementById(id);
    const visit = performance.getEntriesByType('navigation')[0]?.type;
    if (!element || visit === 'reload' || visit === 'back_forward') return undefined;
    return stayOnElement(element);
  }, [enabled]);
}

// Going back to a page that loads its content later: the browser restores the position before there is anything to
// scroll, so it ends at the top. Keeps the position of each address and returns to it once the content is there.
export function useReturnPosition() {
  useLayoutEffect(() => {
    const key = `scroll:${window.location.pathname}${window.location.hash}`;
    const saved = Number(sessionStorage.getItem(key));
    const visit = performance.getEntriesByType('navigation')[0]?.type;
    const save = () => sessionStorage.setItem(`scroll:${window.location.pathname}${window.location.hash}`, String(Math.round(window.scrollY)));
    window.addEventListener('pagehide', save);
    let waiting = saved > 0 && (visit === 'back_forward' || visit === 'reload');
    const inputs = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
    const stop = () => { waiting = false; };
    const restore = () => { if (waiting) window.scrollTo({ top: saved, behavior: 'instant' }); };
    inputs.forEach((type) => window.addEventListener(type, stop, { passive: true, once: true }));
    restore();
    // The text above can change height when its fonts arrive.
    document.fonts.ready.then(() => { restore(); stop(); });
    return () => {
      stop();
      window.removeEventListener('pagehide', save);
      inputs.forEach((type) => window.removeEventListener(type, stop));
    };
  }, []);
}
