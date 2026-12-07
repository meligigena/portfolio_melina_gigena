import { gsap, useGSAP } from './gsap';

export default function useIntroAnimation(root) {
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const timeline = gsap.timeline({ defaults: { duration: 0.65, ease: 'power3.out' } });
      timeline.addLabel('entrance', 0)
        .from('.intro-copy > *', { y: 18, stagger: 0.045 }, 'entrance')
        .from('.portrait-frame', { y: 26, scale: 0.97, duration: 2.3, ease: 'power2.out' }, 'entrance')
        .from('.portrait-note', { y: 14 }, 'entrance+=0.12')
        .from('.academic-strip > div', { y: 14, stagger: 0.09, duration: 0.65 }, 'entrance+=0.2');
    });

    // The star drifts gently against the pointer (mouse only); the portrait itself stays straight.
    media.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
      const area = root.current.querySelector('.portrait-composition');
      const spark = area.querySelector('.portrait-spark');
      const drift = {
        x: gsap.quickTo(spark, 'x', { duration: 0.8, ease: 'power3.out' }),
        y: gsap.quickTo(spark, 'y', { duration: 0.8, ease: 'power3.out' }),
      };
      const move = (event) => {
        const box = area.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;
        drift.x(x * -18); drift.y(y * -18);
      };
      const leave = () => Object.values(drift).forEach((set) => set(0));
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
