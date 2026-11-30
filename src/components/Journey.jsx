import { useRef, useState } from 'react';
import { journey } from '../content/profile';
import { gsap, ScrollTrigger, useGSAP } from '../animations/gsap';
import { useLanguage } from '../i18n/language';
import { showProject } from '../projectNavigation';
import Icon from './Icon';

export default function Journey() {
  const root = useRef(null);
  const { t } = useLanguage();
  const [filter, setFilter] = useState('all');
  const items = journey.items.filter((item) => filter === 'all' || item.type === filter);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(root.current.querySelector('.journey-line-fill'), { scaleY: 0 }, {
        scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: root.current.querySelector('.journey-track'), start: 'top 75%', end: 'bottom 60%', scrub: 0.6 },
      });
      root.current.querySelectorAll('.journey-item').forEach((item) => {
        gsap.from(item, { x: 24, opacity: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: item, start: 'top 88%', once: true } });
        gsap.from(item.querySelector('.journey-dot'), { scale: 0, duration: 0.45, ease: 'back.out(3)', scrollTrigger: { trigger: item, start: 'top 80%', once: true } });
      });
    });
    ScrollTrigger.refresh();
    return () => media.revert();
  }, { scope: root, dependencies: [filter], revertOnUpdate: true });

  return <div className="journey" ref={root}>
    <div className="journey-heading">
      <div><h3>{t(journey.title)}</h3><p>{t(journey.subtitle)}</p></div>
      <div className="journey-filters" role="group" aria-label={t({ es: 'Filtrar recorrido', en: 'Filter journey' })}>
        {journey.filters.map((item) => <button key={item.id} type="button" aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>{t(item.label)}</button>)}
      </div>
    </div>
    <div className="journey-track">
    <span className="journey-line" aria-hidden="true"><span className="journey-line-fill" /></span>
    <ol className="journey-list">
      {items.map((item) => <li className={`journey-item is-${item.type}`} key={item.id}>
        <p className="journey-period">{t(item.period)}</p>
        <span className="journey-dot" aria-hidden="true"><Icon name={item.type === 'work' ? 'layers' : 'spark'} /></span>
        <div className="journey-body">
          <span className="journey-type">{item.type === 'work' ? t({ es: 'Trabajo', en: 'Work' }) : t({ es: 'Formación', en: 'Education' })}</span>
          <h4>{t(item.title)}</h4>
          <p className="journey-role">{t(item.role)}</p>
          <p className="journey-description">{t(item.description)}</p>
          {item.related && <button type="button" className="journey-related" onClick={() => showProject(item.related.project)}>{t(item.related.label)} <Icon name="arrow" /></button>}
        </div>
      </li>)}
    </ol>
    </div>
  </div>;
}
