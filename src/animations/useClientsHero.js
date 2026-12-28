import { gsap, useGSAP } from './gsap';

// How far each window follows the pointer, in pixels: the ones further back move more.
const DEPTH = [22, 16, 10];
// Where the editor, the browser and the system go as the page scrolls past the hero.
const AWAY = [{ xPercent: -26, yPercent: -30, rotation: -16 }, { xPercent: 28, yPercent: -44, rotation: 14 }, { xPercent: 40, yPercent: 46, rotation: -14 }];

export default function useClientsHero(root) {
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      // The windows open out from behind the character. Position and turn live in CSS; this only animates towards them.
      gsap.timeline({ defaults: { duration: 0.65, ease: 'power3.out' } })
        .from('.cl-hero-copy > *', { y: 18, stagger: 0.05 }, 0)
        .from('.portrait-frame', { y: 22, duration: 1.1 }, 0)
        .from('.cl-window', {
          left: '50%', top: '50%', xPercent: -50, yPercent: -50, rotation: 0, scale: 0.7,
          duration: 1.2, stagger: 0.09, ease: 'power4.out', clearProps: 'left,top,transform',
        }, 0.1);
      gsap.utils.toArray('.cl-window-drift').forEach((element, index) => {
        gsap.to(element, { ...AWAY[index], ease: 'none', scrollTrigger: { trigger: root.current, start: 0, end: 'bottom top', scrub: true } });
      });
    });
    media.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
      const area = root.current;
      const drifts = gsap.utils.toArray('.cl-window-face').map((face, index) => ({
        x: gsap.quickTo(face, 'x', { duration: 0.9, ease: 'power3.out' }),
        y: gsap.quickTo(face, 'y', { duration: 0.9, ease: 'power3.out' }),
        depth: DEPTH[index],
      }));
      const move = (event) => {
        const box = area.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;
        drifts.forEach((drift) => { drift.x(-x * drift.depth); drift.y(-y * drift.depth); });
      };
      const leave = () => drifts.forEach((drift) => { drift.x(0); drift.y(0); });
      area.addEventListener('pointermove', move);
      area.addEventListener('pointerleave', leave);
      return () => {
        area.removeEventListener('pointermove', move);
        area.removeEventListener('pointerleave', leave);
      };
    });
    return () => media.revert();
  }, { scope: root });
}
