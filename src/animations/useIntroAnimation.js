import { gsap, useGSAP } from './gsap';

export default function useIntroAnimation(root) {
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const timeline = gsap.timeline({ defaults: { duration: 0.65, ease: 'power3.out' } });
      timeline.addLabel('entrance', 0)
        .from('.intro-copy > *', { y: 18, stagger: 0.045 }, 'entrance')
        .from('.portrait-frame', { y: 26, rotation: 3, scale: 0.97, duration: 2.3, ease: 'power2.out' }, 'entrance')
        .from('.portrait-note', { x: 12, y: 14, rotation: 2 }, 'entrance+=0.12')
        .from('.academic-strip > div', { y: 14, stagger: 0.09, duration: 0.65 }, 'entrance+=0.2');

      // Count the grade average up once the strip is on screen; the final text is already in the DOM.
      root.current.querySelectorAll('.academic-value[data-count]').forEach((element) => {
        const target = Number(element.dataset.count);
        const final = element.textContent;
        const counter = { value: 0 };
        gsap.to(counter, {
          value: target, duration: 1.3, ease: 'power2.out', delay: 0.35,
          onStart: () => { element.textContent = '0,0'; },
          onUpdate: () => { element.textContent = counter.value.toFixed(1).replace('.', final.includes(',') ? ',' : '.'); },
          onComplete: () => { element.textContent = final; },
        });
      });
    });

    // Gentle 3D tilt of the portrait that follows the pointer (mouse only).
    media.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
      const area = root.current.querySelector('.portrait-composition');
      const frame = area.querySelector('.portrait-frame');
      const spark = area.querySelector('.portrait-spark');
      const note = area.querySelector('.portrait-note');
      gsap.set(area, { perspective: 900 });
      const tilt = {
        rx: gsap.quickTo(frame, 'rotationX', { duration: 0.6, ease: 'power3.out' }),
        ry: gsap.quickTo(frame, 'rotationY', { duration: 0.6, ease: 'power3.out' }),
        sx: gsap.quickTo(spark, 'x', { duration: 0.8, ease: 'power3.out' }),
        sy: gsap.quickTo(spark, 'y', { duration: 0.8, ease: 'power3.out' }),
        nx: gsap.quickTo(note, 'x', { duration: 0.7, ease: 'power3.out' }),
        ny: gsap.quickTo(note, 'y', { duration: 0.7, ease: 'power3.out' }),
      };
      const move = (event) => {
        const box = area.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;
        tilt.ry(x * 10); tilt.rx(-y * 8);
        tilt.sx(x * -18); tilt.sy(y * -18);
        tilt.nx(x * 12); tilt.ny(y * 10);
      };
      const leave = () => Object.values(tilt).forEach((set) => set(0));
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
