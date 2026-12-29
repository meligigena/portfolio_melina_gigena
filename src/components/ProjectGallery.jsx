import { useEffect, useRef, useState } from 'react';
import { projects, projectCategories } from '../content/projects';
import { useLanguage } from '../i18n/language';
import { SHOW_PROJECT_EVENT } from '../projectNavigation';
import SeccionProyectos3D, { BotonPausa } from '../proyectos3d/SeccionProyectos3D';
import { goToElement, stayOnElement } from '../smoothScroll';
import { ScrollTrigger, useGSAP, gsap } from '../animations/gsap';
import Icon from './Icon';
import { projectItem } from './projectItems';

// Projects of the main page: the same 3D presentation as the clients version, with every project and its filters.
export default function ProjectGallery() {
  const root = useRef(null);
  const pending = useRef(null);
  const { t, language } = useLanguage();
  const [category, setCategory] = useState('all');
  const visible = projects.filter((project) => category === 'all' || project.categories.includes(category));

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

  // Filtering changes the height of the page, so the animations further down need their positions again.
  useEffect(() => {
    let height = root.current.offsetHeight;
    const observer = new ResizeObserver(() => {
      if (root.current.offsetHeight === height) return;
      height = root.current.offsetHeight;
      ScrollTrigger.refresh(true);
    });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  // The header and the journey can ask for a project that the current filter hides.
  useEffect(() => {
    const onShow = ({ detail: { id } }) => {
      const element = document.getElementById(`proyecto-${id}`);
      if (element) goToElement(element);
      else if (projects.some((project) => project.id === id)) {
        pending.current = id;
        setCategory('all');
      }
    };
    window.addEventListener(SHOW_PROJECT_EVENT, onShow);
    return () => window.removeEventListener(SHOW_PROJECT_EVENT, onShow);
  }, []);
  useEffect(() => {
    if (!pending.current) return undefined;
    const element = document.getElementById(`proyecto-${pending.current}`);
    pending.current = null;
    element.focus({ preventScroll: true });
    return stayOnElement(element);
  }, [category]);

  const count = visible.length;
  return <section className="gallery" id="proyectos" ref={root} aria-labelledby="projects-title">
    <div className="gallery-heading page-width">
      <div><p className="section-kicker">{t({ es: 'Proyectos seleccionados', en: 'Selected projects' })}</p><h2 id="projects-title">{t({ es: 'De la idea a la solución', en: 'From idea to solution' })}<span>.</span></h2></div>
      <div className="gallery-tools">
        <div className="project-filters" role="group" aria-label={t({ es: 'Filtrar proyectos', en: 'Filter projects' })}>
          {projectCategories.map((item) => <button key={item.id} type="button" aria-pressed={category === item.id} aria-controls="project-results" onClick={() => setCategory(item.id)}>{t(item.label)}</button>)}
        </div>
        <div className="gallery-actions">
          <BotonPausa idioma={language} className="gallery-pause" />
          <a className="gallery-skip" href="#certificados">{t({ es: 'Seguir a certificados', en: 'Skip to certificates' })} <Icon name="down" /></a>
        </div>
      </div>
    </div>
    <p className="sr-only" role="status">{count + (count === 1 ? t({ es: ' proyecto disponible.', en: ' project available.' }) : t({ es: ' proyectos disponibles.', en: ' projects available.' }))}</p>
    <div id="project-results"><SeccionProyectos3D proyectos={visible.map((project) => projectItem(project, t, { status: true }))} idioma={language} /></div>
  </section>;
}
