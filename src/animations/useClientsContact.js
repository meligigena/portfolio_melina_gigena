import { gsap, useGSAP } from './gsap';

// The closing block grows from a rounded card to the full width as it comes up.
export default function useClientsContact(root) {
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(root.current,
        { clipPath: 'inset(0% 5% 12% 5% round 56px)' },
        { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 95%', end: 'top 45%', scrub: true } });
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 72%', once: true }, defaults: { ease: 'power3.out' } })
        .from('.cl-contact-word > span', { yPercent: 110, duration: 0.85, stagger: 0.07 })
        .from('.cl-contact-actions > *', { y: 26, opacity: 0, duration: 0.7, stagger: 0.09 }, 0.3);
    });
    return () => media.revert();
  }, { scope: root });
}
