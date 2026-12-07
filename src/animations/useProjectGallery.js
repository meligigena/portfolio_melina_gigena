import { gsap, ScrollTrigger, useGSAP } from './gsap';
import { getGalleryLayout, getGalleryX, getProjectState, getProjectScroll, getScrollAtX, getSnapProgress } from './projectGalleryGeometry';

export default function useProjectGallery(rootRef, controlsRef, onActiveChange, items) {
  useGSAP((_context, contextSafe) => {
    const section = rootRef.current;
    const stage = section.querySelector('.gallery-stage');
    const heading = section.querySelector('.gallery-heading');
    const controls = section.querySelector('.gallery-controls');
    const viewport = section.querySelector('.projects-viewport');
    const track = section.querySelector('.projects-track');
    const slots = track ? [...track.children] : [];
    if (!slots.length) {
      section.dataset.mode = 'empty';
      controlsRef.current = null;
      return () => { delete section.dataset.mode; };
    }
    const cards = slots.map((slot) => slot.querySelector('.project-card'));
    let media;
    let place = null;
    let returnTo = null;

    // Rotating or resizing can switch modes, which changes the page height: remember what was on screen to come back to it.
    const rememberPlace = (index) => {
      const middle = window.innerHeight / 2;
      place = null;
      document.querySelectorAll('section[id]').forEach((element) => {
        const box = element.getBoundingClientRect();
        if (box.top <= middle && box.bottom > middle) place = { element, index, ratio: (middle - box.top) / box.height };
      });
    };
    // Phones scroll the heading away, so the stage needs its height to stick right below it.
    const syncHeading = () => section.style.setProperty('--heading-height', heading.offsetTop + heading.offsetHeight + 'px');
    // Sticking only makes sense if every card shows whole; otherwise the sideways carousel stays.
    const fitsScreen = () => {
      const { mode } = section.dataset;
      const { scrollLeft } = viewport;
      section.dataset.mode = 'sticky';
      syncHeading();
      const fits = cards.every((card) => card.scrollHeight <= card.clientHeight + 1);
      if (mode && mode !== 'sticky') {
        section.dataset.mode = mode;
        viewport.scrollLeft = scrollLeft;
      }
      return fits;
    };
    const build = contextSafe(() => {
      media?.revert();
      media = gsap.matchMedia();
      media.add(conditions, setup);
    });
    const conditions = {
      desktop: '(min-width: 1024px) and (min-height: 700px)',
      portrait: '(max-width: 1023px) and (orientation: portrait)',
      reduced: '(prefers-reduced-motion: reduce)',
      normal: '(prefers-reduced-motion: no-preference)',
    };
    const setup = (context) => {
      const { desktop, portrait, reduced } = context.conditions;
      const pinned = desktop && !reduced && slots.length > 1;
      const canStick = portrait && !reduced && slots.length > 1;
      const sticky = canStick && fitsScreen();
      // Both modes turn vertical scrolling into sideways travel.
      const driven = pinned || sticky;
      section.dataset.mode = reduced ? 'reduced' : pinned ? 'pinned' : sticky ? 'sticky' : 'native';
      gsap.set([track, ...cards], { clearProps: 'transform,translate,rotate,scale,opacity,visibility' });
      viewport.scrollLeft = 0;
      let active = -1;
      let updateFrame = 0;
      let refreshFrame = 0;
      let disposed = false;
      let tween;
      let navigation;
      let layout;
      const driver = { progress: 0 };
      const setX = gsap.quickSetter(track, 'x', 'px');
      const setters = cards.map((card) => ({
        scaleX: gsap.quickSetter(card, 'scaleX'),
        scaleY: gsap.quickSetter(card, 'scaleY'),
        y: gsap.quickSetter(card, 'y', 'px'),
        rotation: gsap.quickSetter(card, 'rotationY', 'deg'),
      }));
      const centerOf = (slot) => slot.offsetLeft + slot.offsetWidth / 2;
      const measure = () => {
        let step = 0;
        if (sticky) {
          syncHeading();
          step = Math.round(Math.max((slots[1].offsetLeft - slots[0].offsetLeft) * 1.1, viewport.offsetHeight * 0.9));
        }
        layout = getGalleryLayout(slots.map(centerOf), viewport.clientWidth / 2, step);
        if (sticky) section.style.setProperty('--gallery-distance', layout.distance + 'px');
      };

      const updateCards = () => {
        if (disposed) return;
        let nearest = 0;
        let smallest = Infinity;
        const x = driven ? getGalleryX(layout, driver.progress) : -viewport.scrollLeft;
        if (driven) setX(x);
        if (sticky) section.toggleAttribute('data-stuck', driver.progress > 0);
        slots.forEach((slot, index) => {
          const distance = centerOf(slot) + x - viewport.clientWidth / 2;
          if (Math.abs(distance) < smallest) {
            smallest = Math.abs(distance);
            nearest = index;
          }
          if (driven) {
            const state = getProjectState(distance, slot.offsetWidth, sticky);
            setters[index].scaleX(state.scale);
            setters[index].scaleY(state.scale);
            setters[index].y(state.y);
            setters[index].rotation(state.rotation);
          }
        });
        if (nearest !== active) {
          active = nearest;
          onActiveChange(nearest);
          if (!driven && place) place.index = nearest;
        }
      };

      const select = contextSafe((index, behavior = 'smooth') => {
        if (index < 0 || index >= slots.length || reduced) return;
        navigation?.kill();
        if (driven && tween) {
          // A snap still running would fight this movement.
          tween.scrollTrigger.getTween(true)?.kill();
          const target = tween.scrollTrigger.start + getProjectScroll(layout, index);
          if (behavior !== 'smooth') window.scrollTo({ top: target, behavior: 'instant' });
          else {
            const position = { y: window.scrollY };
            navigation = gsap.to(position, {
              y: target, duration: 0.55, ease: 'power2.inOut',
              onUpdate: () => window.scrollTo({ top: position.y, behavior: 'instant' }),
            });
          }
        } else {
          viewport.scrollTo({ left: centerOf(slots[index]) - viewport.clientWidth / 2, behavior });
        }
      });
      controlsRef.current = { select };
      const onScrollEnd = () => rememberPlace(active);
      const restorePlace = () => {
        if (!returnTo || disposed) return;
        const { element, index, ratio } = returnTo;
        returnTo = null;
        if (element !== section) {
          const box = element.getBoundingClientRect();
          window.scrollTo({ top: box.top + window.scrollY + box.height * ratio - window.innerHeight / 2, behavior: 'instant' });
        } else if (driven) select(index, 'instant');
        else slots[index].scrollIntoView({ block: 'start', inline: 'center', behavior: 'instant' });
      };
      ScrollTrigger.addEventListener('scrollEnd', onScrollEnd);
      ScrollTrigger.addEventListener('refresh', restorePlace);
      measure();
      if (driven) {
        tween = gsap.to(driver, {
          progress: 1,
          ease: 'none',
          onUpdate: updateCards,
          scrollTrigger: {
            id: 'projects',
            trigger: section,
            start: () => pinned ? 'top top' : section.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(stage).top),
            end: () => '+=' + layout.distance,
            // Touch screens use position: sticky instead: the browser holds the stage, so fast swipes don't make it jump.
            pin: pinned,
            scrub: true,
            snap: sticky ? { snapTo: (progress, trigger) => navigation?.isActive() ? progress : getSnapProgress(layout, progress, trigger.direction), inertia: false, delay: 0.12, duration: { min: 0.25, max: 0.45 }, ease: 'power2.out' } : undefined,
            invalidateOnRefresh: true,
            onRefreshInit: measure,
            onRefresh: updateCards,
          },
        });
      }
      const scheduleUpdate = () => {
        cancelAnimationFrame(updateFrame);
        updateFrame = requestAnimationFrame(updateCards);
      };
      const scheduleRefresh = () => {
        cancelAnimationFrame(refreshFrame);
        refreshFrame = requestAnimationFrame(() => {
          if (disposed) return;
          if (sticky && !fitsScreen()) {
            build();
            return;
          }
          measure();
          // The safe refresh waits for scrolling to end, so it doesn't cut a swipe's momentum.
          ScrollTrigger.refresh(sticky);
          updateCards();
        });
      };
      const onFocus = (event) => {
        const slot = event.target.closest('.project-slot');
        if (slot && !reduced && (!driven || event.target.matches(':focus-visible'))) select(Number(slot.dataset.index), 'instant');
      };
      // Keyboard focus on a filter that phones already scrolled away: go back to where the heading shows.
      const onHeadingFocus = (event) => {
        if (!section.hasAttribute('data-stuck') || !event.target.matches(':focus-visible')) return;
        const top = parseFloat(getComputedStyle(stage).top);
        if (top < 0) window.scrollTo({ top: tween.scrollTrigger.start + top - 24, behavior: 'instant' });
      };
      // Focusing a control makes the browser scroll to it, which would skip projects: stay on the current one.
      const onControlsFocus = (event) => { if (event.target.matches('.round-control:focus-visible')) select(active, 'instant'); };
      const cancelNavigation = () => navigation?.kill();
      const onKeyDown = (event) => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key) || reduced) return;
        event.preventDefault();
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? slots.length - 1 : active + (event.key === 'ArrowRight' ? 1 : -1);
        select(next);
      };
      // Sideways swipes on the sticky stage: the card follows the finger by moving the page, then settles on a project.
      let swipe = null;
      const onPointerDown = (event) => {
        if (event.pointerType === 'mouse' || !event.isPrimary) return;
        swipe = { startX: event.clientX, startY: event.clientY, index: active, x: getGalleryX(layout, driver.progress), moving: false };
      };
      const onPointerMove = (event) => {
        if (!swipe || !event.isPrimary) return;
        const moved = event.clientX - swipe.startX;
        if (!swipe.moving) {
          if (Math.abs(moved) < 10 || Math.abs(moved) < Math.abs(event.clientY - swipe.startY)) return;
          swipe.moving = true;
        }
        const { start, isActive } = tween.scrollTrigger;
        if (isActive) window.scrollTo({ top: start + getScrollAtX(layout, swipe.x + moved), behavior: 'instant' });
      };
      const onPointerUp = (event) => {
        if (swipe?.moving) {
          const moved = event.clientX - swipe.startX;
          select(gsap.utils.clamp(0, slots.length - 1, swipe.index + (moved < -40 ? 1 : moved > 40 ? -1 : 0)));
        }
        swipe = null;
      };
      const onPointerCancel = () => { swipe = null; };
      if (sticky) {
        viewport.addEventListener('pointerdown', onPointerDown);
        viewport.addEventListener('pointermove', onPointerMove);
        viewport.addEventListener('pointerup', onPointerUp);
        viewport.addEventListener('pointercancel', onPointerCancel);
        heading.addEventListener('focusin', onHeadingFocus);
        controls.addEventListener('focusin', onControlsFocus);
      }
      const observer = new ResizeObserver(scheduleRefresh);
      observer.observe(viewport);
      observer.observe(heading);
      cards.forEach((card) => observer.observe(card.querySelector('.project-body')));
      slots.forEach((slot) => observer.observe(slot));
      const images = [...section.querySelectorAll('img')];
      images.forEach((image) => image.addEventListener('load', scheduleRefresh));
      viewport.addEventListener('scroll', scheduleUpdate, { passive: true });
      viewport.addEventListener('keydown', onKeyDown);
      track.addEventListener('focusin', onFocus);
      window.addEventListener('wheel', cancelNavigation, { passive: true });
      window.addEventListener('touchstart', cancelNavigation, { passive: true });
      document.fonts.ready.then(() => {
        if (disposed) return;
        // The first check may have measured a fallback font.
        if (canStick && fitsScreen() !== sticky) build();
        else scheduleRefresh();
      });
      updateCards();

      return () => {
        disposed = true;
        returnTo = place && { ...place };
        ScrollTrigger.removeEventListener('scrollEnd', onScrollEnd);
        ScrollTrigger.removeEventListener('refresh', restorePlace);
        cancelAnimationFrame(updateFrame);
        cancelAnimationFrame(refreshFrame);
        observer.disconnect();
        navigation?.kill();
        images.forEach((image) => image.removeEventListener('load', scheduleRefresh));
        viewport.removeEventListener('scroll', scheduleUpdate);
        viewport.removeEventListener('keydown', onKeyDown);
        viewport.removeEventListener('pointerdown', onPointerDown);
        viewport.removeEventListener('pointermove', onPointerMove);
        viewport.removeEventListener('pointerup', onPointerUp);
        viewport.removeEventListener('pointercancel', onPointerCancel);
        heading.removeEventListener('focusin', onHeadingFocus);
        controls.removeEventListener('focusin', onControlsFocus);
        track.removeEventListener('focusin', onFocus);
        window.removeEventListener('wheel', cancelNavigation);
        window.removeEventListener('touchstart', cancelNavigation);
        cards.forEach((card) => ['transform', 'opacity', 'visibility'].forEach((property) => card.style.removeProperty(property)));
        track.style.removeProperty('transform');
        section.style.removeProperty('--heading-height');
        section.style.removeProperty('--gallery-distance');
        delete section.dataset.stuck;
        delete section.dataset.mode;
        controlsRef.current = null;
      };
    };
    build();
    const refresh = contextSafe(() => ScrollTrigger.refresh());
    const frame = requestAnimationFrame(refresh);
    return () => { cancelAnimationFrame(frame); media.revert(); };
  }, { scope: rootRef, dependencies: [onActiveChange, items], revertOnUpdate: true });
}
