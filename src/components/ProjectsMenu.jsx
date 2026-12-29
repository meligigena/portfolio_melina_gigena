import { useEffect, useRef, useState } from 'react';
import { clientProjects } from '../content/clients';
import { projects } from '../content/projects';
import { useLanguage } from '../i18n/language';
import { currentPath, isClients } from '../site';
import Icon from './Icon';

// With a mouse the list opens on hover and the title still leads to the section. Without one, the title opens the list.
const hoverMenu = window.matchMedia('(min-width: 601px) and (hover: hover)');
const CLOSE_DELAY = 160;
const listed = isClients ? clientProjects : projects;

// "Projects" in the header, with a direct link to each project already settled in its box.
export default function ProjectsMenu({ anchorBase = '', label, active, onNavigate }) {
  const { t } = useLanguage();
  const root = useRef(null);
  const toggle = useRef(null);
  const timer = useRef(0);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('');

  const show = () => {
    clearTimeout(timer.current);
    const middle = window.innerHeight / 2;
    const onScreen = [...document.querySelectorAll('.p3d-proyecto')].find((project) => {
      const box = project.getBoundingClientRect();
      return box.top <= middle && box.bottom > middle;
    });
    setCurrent(onScreen?.dataset.project || listed.find((project) => project.detailURL === currentPath)?.id || '');
    setOpen(true);
  };
  const hide = () => { clearTimeout(timer.current); setOpen(false); };
  const isMouse = (event) => event.pointerType === 'mouse' && hoverMenu.matches;

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key !== 'Escape') return;
      // Closes only this list, not the phone menu around it.
      event.stopPropagation();
      if (root.current.contains(document.activeElement)) toggle.current.focus();
      setOpen(false);
    };
    const onPointer = (event) => { if (!root.current?.contains(event.target)) setOpen(false); };
    document.addEventListener('keydown', onKey, true);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey, true);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  const choose = () => { hide(); onNavigate(); };
  const section = `${anchorBase}#proyectos`;
  return <div
    className={`nav-projects ${open ? 'is-open' : ''}`}
    ref={root}
    onPointerEnter={(event) => { if (isMouse(event)) show(); }}
    onPointerLeave={(event) => { if (isMouse(event)) timer.current = setTimeout(() => setOpen(false), CLOSE_DELAY); }}
    onBlur={(event) => { if (event.relatedTarget && !root.current.contains(event.relatedTarget)) hide(); }}
  >
    <a className="nav-projects-title" href={section} aria-current={active ? 'location' : undefined} onClick={choose}>{label}</a>
    <button type="button" ref={toggle} className="nav-projects-toggle" aria-expanded={open} aria-controls="projects-menu" aria-label={t({ es: 'Proyectos: elegir uno', en: 'Projects: choose one' })} data-active={active || undefined} onClick={(event) => { if (open && !(event.detail && hoverMenu.matches)) hide(); else show(); }}>
      <span>{label}</span><Icon name="chevron" />
    </button>
    <div className="nav-projects-panel" id="projects-menu">
      <ul>
        <li className="nav-projects-all"><a href={section} onClick={choose}>{t({ es: 'Ver todos', en: 'See all' })}</a></li>
        {listed.map((project) => <li key={project.id}><a className="nav-project" href={`${anchorBase}#proyecto-${project.id}`} aria-current={current === project.id ? 'true' : undefined} onClick={choose}>{t(project.title)}</a></li>)}
      </ul>
    </div>
  </div>;
}
