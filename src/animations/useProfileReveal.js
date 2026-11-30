import { gsap, useGSAP } from './gsap';

export default function useProfileReveal(root) {
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const intro = gsap.timeline({
        defaults: { ease: 'power3.out', duration: 0.75 },
        scrollTrigger: { trigger: '.profile-intro', start: 'top 86%', once: true },
      });
      intro.from('.profile-intro > .section-kicker, .profile-intro h2', { x: -38, opacity: 0, stagger: 0.1 })
        .from('.profile-description', { y: 25, opacity: 0 }, '-=0.45')
        .from('.strengths li', { y: 14, opacity: 0, stagger: 0.065, duration: 0.45 }, '-=0.45')
        .from('.current-study', { x: -20, opacity: 0, duration: 0.6 }, '-=0.3');
      gsap.timeline({ scrollTrigger: { trigger: '.skills', start: 'top 85%', once: true } })
        .from('.skills-hint, .skill-area h3', { x: 30, opacity: 0, duration: 0.6, stagger: 0.07, ease: 'power3.out' })
        .from('.skill-chip', { y: 10, scale: 0.9, opacity: 0, duration: 0.35, stagger: 0.012, ease: 'back.out(2)' }, '-=0.4');
      gsap.from('.journey-heading > *', { y: 26, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.journey', start: 'top 85%', once: true } });
    });
    return () => media.revert();
  }, { scope: root });
}
