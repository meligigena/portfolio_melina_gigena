import { useRef, useState } from 'react';
import { skillAreas, skillOrigins } from '../content/profile';
import { projects, upcomingProjects } from '../content/projects';
import { gsap, useGSAP } from '../animations/gsap';
import { useLanguage } from '../i18n/language';
import { showProject } from '../projectNavigation';
import Icon from './Icon';

const allProjects = [...projects, ...upcomingProjects];

export default function SkillExplorer() {
  const root = useRef(null);
  const { t } = useLanguage();
  const [selected, setSelected] = useState(null);
  const skill = skillAreas.flatMap((area) => area.skills).find((item) => item.name === selected);
  const used = skill ? skill.projects.map((id) => allProjects.find((project) => project.id === id)).filter(Boolean) : [];
  const label = (item) => t({ es: item.name, en: item.label?.en ?? item.name });

  useGSAP(() => {
    if (!selected) return;
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(root.current.querySelectorAll('.skill-detail > *'), { y: 10, opacity: 0, duration: 0.35, stagger: 0.05, ease: 'power2.out' });
    });
  }, { scope: root, dependencies: [selected], revertOnUpdate: true });

  return <div className="skills" ref={root} aria-label={t({ es: 'Habilidades', en: 'Skills' })} role="region">
    <p className="skills-hint"><Icon name="spark" /> {t({ es: 'Tocá una habilidad para ver dónde la apliqué. Las que tienen punto rosa llevan a un proyecto.', en: 'Tap a skill to see where I used it. Skills with a pink dot link to a project.' })}</p>
    {skillAreas.map((area) => <div className="skill-area" key={area.id}>
      <h3><Icon name={area.icon} />{t(area.title)}</h3>
      <ul className="skill-chips">
        {area.skills.map((item) => <li key={item.name}>
          <button type="button" className={`skill-chip ${item.projects.length ? 'has-projects' : ''}`} aria-pressed={selected === item.name} aria-expanded={selected === item.name} onClick={() => setSelected(selected === item.name ? null : item.name)}>{label(item)}</button>
        </li>)}
      </ul>
        {area.skills.some((item) => item.name === selected) && <div className="skill-detail" id={`skill-detail-${area.id}`}>
          <p className="skill-detail-name">{label(skill)}</p>
          {used.length > 0 ? <>
            <p className="skill-detail-caption">{t({ es: used.length === 1 ? 'La apliqué en este proyecto:' : 'La apliqué en estos proyectos:', en: used.length === 1 ? 'I used it in this project:' : 'I used it in these projects:' })}</p>
            <ul className="skill-projects">{used.map((project) => <li key={project.id}><button type="button" onClick={() => showProject(project.id)}><span>{t(project.title)}</span><Icon name="arrow" /></button></li>)}</ul>
          </> : <p className="skill-detail-caption">{t(skillOrigins[skill.name] ?? { es: 'Formación y práctica personal.', en: 'Training and personal practice.' })}</p>}
        </div>}
    </div>)}
  </div>;
}
