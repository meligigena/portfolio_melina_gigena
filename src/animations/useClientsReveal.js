import { gsap, useGSAP } from './gsap';

// Each block rises into place the first time it comes into view.
export default function useClientsReveal(root, targets) {
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray(targets).forEach((element) => {
        gsap.from(element, { y: 32, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 90%', once: true } });
      });
    });
    return () => media.revert();
  }, { scope: root });
}
