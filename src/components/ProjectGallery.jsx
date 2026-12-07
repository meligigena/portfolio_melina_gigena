import { useEffect, useMemo, useRef, useState } from 'react';
import { projects, projectCategories, upcomingProjects } from '../content/projects';
import { useLanguage } from '../i18n/language';
import { SHOW_PROJECT_EVENT } from '../projectNavigation';
import { ScrollTrigger, useGSAP, gsap } from '../animations/gsap';
import useProjectGallery from '../animations/useProjectGallery';
import ProjectCard from './ProjectCard';
import Icon from './Icon';

export default function ProjectGallery({ items = projects, upcoming = upcomingProjects }) {
  const root = useRef(null);
  const { t } = useLanguage();
  const pendingProject = useRef(null);
  const controls = useRef(null);
  const pendingPosition = useRef(null);
  const [active, setActive] = useState(0);
  const [category, setCategory] = useState('all');
  const visible = useMemo(() => category === 'all' ? items : [...items, ...upcoming].filter((project) => project.categories.includes(category)), [items, upcoming, category]);
  useProjectGallery(root, controls, setActive, visible);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: { trigger: root.current, start: 'top 88%', once: true },
      }).from('.gallery-heading > div:first-child', { y: 24, opacity: 0, duration: 0.65 })
        .from('.project-filters', { opacity: 0.4, duration: 0.5 }, '<0.1');
    });
    return () => media.revert();
  }, { scope: root });

  useGSAP(() => {
    if (pendingPosition.current === null) return;
    const previousTop = pendingPosition.current;
    pendingPosition.current = null;
    ScrollTrigger.refresh();
    controls.current?.select(0, 'instant');
    window.scrollBy({ top: root.current.querySelector('.project-filters').getBoundingClientRect().top - previousTop, behavior: 'instant' });
  }, { scope: root, dependencies: [category] });

  const filter = (next) => {
    if (next === category) return;
    pendingPosition.current = root.current.querySelector('.project-filters').getBoundingClientRect().top;
    setActive(0);
    setCategory(next);
  };
  const reveal = (id) => {
    const index = visible.findIndex((project) => project.id === id);
    if (index < 0) return false;
    const section = root.current;
    const card = section.querySelector(`[data-project="${id}"]`);
    const mode = section.dataset.mode;
    if (mode === 'pinned' || mode === 'sticky') controls.current?.select(index);
    else {
      // Move the carousel first without animation, then scroll the page smoothly to the card.
      if (mode === 'native') controls.current?.select(index, 'instant');
      // A tween survives ScrollTrigger refreshes (e.g. lazy images loading) that cancel native smooth scrolling.
      const box = card.getBoundingClientRect();
      const target = Math.max(0, window.scrollY + box.top - (window.innerHeight - Math.min(box.height, window.innerHeight)) / 2);
      const position = { y: window.scrollY };
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) window.scrollTo({ top: target, behavior: 'instant' });
      else gsap.to(position, { y: target, duration: 0.8, ease: 'power2.inOut', onUpdate: () => window.scrollTo({ top: position.y, behavior: 'instant' }) });
    }
    card?.classList.remove('is-spotlight');
    requestAnimationFrame(() => card?.classList.add('is-spotlight'));
    setTimeout(() => card?.classList.remove('is-spotlight'), 1900);
    return true;
  };

  useEffect(() => {
    if (pendingProject.current && reveal(pendingProject.current)) pendingProject.current = null;
    const onShow = (event) => {
      const { id } = event.detail;
      if (reveal(id)) return;
      const target = [...items, ...upcoming].find((project) => project.id === id);
      if (!target) return;
      pendingProject.current = id;
      filter(items.some((project) => project.id === id) ? 'all' : target.categories[0]);
    };
    window.addEventListener(SHOW_PROJECT_EVENT, onShow);
    return () => window.removeEventListener(SHOW_PROJECT_EVENT, onShow);
  });

  const select = (index) => controls.current?.select(index);
  const count = visible.length;

  return <section className="gallery" id="proyectos" ref={root} aria-labelledby="projects-title" aria-roledescription={t({ es: 'galería de proyectos', en: 'project gallery' })}>
    <div className="gallery-stage">
      <div className="gallery-heading page-width">
        <div><p className="section-kicker">{t({ es: 'Proyectos seleccionados', en: 'Selected projects' })}</p><h2 id="projects-title">{t({ es: 'De la idea a la solución', en: 'From idea to solution' })}<span>.</span></h2></div>
        <div className="project-filters" role="group" aria-label={t({ es: 'Filtrar proyectos', en: 'Filter projects' })}>
          {projectCategories.map((item) => <button key={item.id} type="button" aria-pressed={category === item.id} aria-controls="project-results" onClick={() => filter(item.id)}>{t(item.label)}</button>)}
        </div>
      </div>
      <div id="project-results">
        <p className="sr-only" role="status">{count === 0 ? t({ es: 'Sin proyectos en esta categoría.', en: 'No projects in this category.' }) : count + (count === 1 ? t({ es: ' proyecto disponible.', en: ' project available.' }) : t({ es: ' proyectos disponibles.', en: ' projects available.' }))}</p>
        {count > 0 ? <div className="projects-viewport" data-testid="projects-viewport" tabIndex={count > 1 ? 0 : undefined} aria-label={t({ es: 'Proyectos. Usá los controles o las flechas del teclado para recorrerlos.', en: 'Projects. Use the controls or arrow keys to browse them.' })}>
          <ol className="projects-track" aria-label={t({ es: 'Proyectos principales', en: 'Main projects' })} data-testid="projects-track">
            {visible.map((project, index) => <li className="project-slot" key={project.id} data-index={index}><ProjectCard project={project} index={index} /></li>)}
          </ol>
        </div> : <div className="project-empty page-width"><Icon name="chart" /><p>{t({ es: 'Próximamente, proyectos de análisis de datos.', en: 'Data analysis projects coming soon.' })}</p></div>}
      </div>
      <div className="gallery-controls page-width">
        {count > 1 && <><p className="gallery-hint"><Icon name="down" /><span className="desktop-hint">{t({ es: 'Bajá para recorrer', en: 'Scroll to browse' })}</span><span className="touch-hint">{t({ es: 'Deslizá para explorar', en: 'Swipe to explore' })}</span></p>
          <div className="project-selector" role="group" aria-label={t({ es: 'Elegir proyecto', en: 'Choose project' })}>
            <button type="button" className="round-control previous-control" aria-label={t({ es: 'Proyecto anterior', en: 'Previous project' })} disabled={active === 0} onClick={() => select(active - 1)}><Icon name="arrow" /></button>
            <span className="project-counter" aria-live="polite" aria-atomic="true">{active + 1} <span>{t({ es: 'de', en: 'of' })} {count}</span></span>
            <button type="button" className="round-control" aria-label={t({ es: 'Proyecto siguiente', en: 'Next project' })} disabled={active === count - 1} onClick={() => select(active + 1)}><Icon name="arrow" /></button>
          </div></>}
        <a className="gallery-skip" href="#certificados">{t({ es: 'Seguir a certificados', en: 'Skip to certificates' })} <Icon name="down" /></a>
      </div>
    </div>
  </section>;
}
