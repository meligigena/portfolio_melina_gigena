import Icon from './Icon';
import { useLanguage } from '../i18n/language';

const layers = [{ es: 'Presentación', en: 'Presentation' }, { es: 'Negocio', en: 'Business' }, { es: 'Datos', en: 'Data' }];

function CodeCover({ t }) {
  return <div className="code-cover" aria-hidden="true">
    {layers.map((layer, index) => <span key={layer.es} style={{ '--layer': index }}>{t(layer)}</span>)}
    <code>{'SELECT * FROM Alumnos;'}</code>
  </div>;
}

function ChartCover() {
  return <div className="chart-cover" aria-hidden="true">
    {[42, 68, 55, 82, 63, 91].map((height, index) => <span key={index} style={{ '--height': `${height}%`, '--index': index }} />)}
  </div>;
}

export default function ProjectCard({ project, index }) {
  const { t } = useLanguage();
  const coverClass = project.coverClass || (project.coverType ? `${project.coverType}-cover-frame` : 'sol-cover');
  return <article className={`project-card ${project.upcoming ? 'is-upcoming' : ''}`} data-project={project.id} aria-labelledby={`project-${project.id}`}>
    <div className={`project-cover ${coverClass}`}>
      {project.cover ? <img src={project.cover} alt={t(project.coverAlt)} width={project.coverWidth || 1440} height={project.coverHeight || 479} loading="lazy" style={project.detailURL ? { viewTransitionName: `cover-${project.id}` } : undefined} />
        : project.coverType === 'chart' ? <ChartCover /> : <CodeCover t={t} />}
      <span className="cover-label">{project.coverLabel ? t(project.coverLabel) : 'solfanara.com'}</span>
    </div>
    <div className="project-body">
      <div className="project-meta"><span>{t(project.category)}</span><span className={`project-status ${project.url ? 'is-published' : ''} ${project.upcoming ? 'is-upcoming' : ''}`}>{t(project.status)}</span></div>
      <h3 id={`project-${project.id}`}>{t(project.title)}</h3>
      <p className="project-description">{t(project.description)}</p>
      {project.contribution && <p className="project-contribution"><strong>{t({ es: 'Mi aporte', en: 'My role' })}</strong> {t(project.contribution)}</p>}
      {project.technologies.length > 0 && <ul className="project-technologies" aria-label={t({ es: 'Tecnologías', en: 'Technologies' })}>{project.technologies.map((tech) => <li key={t(tech)}>{t(tech)}</li>)}</ul>}
      {project.note && <p className="project-note">{t(project.note)}</p>}
      <div className="project-bottom">
        <div className="project-actions">
          {project.url && <a className="project-link" href={project.url} target="_blank" rel="noopener noreferrer">{project.linkLabel ? t(project.linkLabel) : t({ es: 'Ver proyecto', en: 'Visit site' })} <Icon name="diagonal" /></a>}
          {project.detailURL && <a className="project-link project-detail-link" href={project.detailURL}>{t({ es: 'Ver detalles', en: 'See details' })} <Icon name="arrow" /></a>}
          {!project.url && !project.detailURL && project.upcoming && <p className="coming-soon">{t({ es: 'En proceso', en: 'In progress' })} <Icon name="spark" /></p>}
        </div>
        <span className="project-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
      </div>
    </div>
  </article>;
}
