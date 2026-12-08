import Icon from './Icon';
import AiAgentTag from './AiAgentTag';
import ReportScreens from './ReportScreens';
import { useLanguage } from '../i18n/language';

// Short desktop screens put the cover beside the text, in a tall frame (same condition as the pinned layout in portfolio.css).
const tallCoverMedia = '(min-width: 1024px) and (min-height: 700px) and (max-height: 850px) and (prefers-reduced-motion: no-preference)';

function ChartCover() {
  return <div className="chart-cover" aria-hidden="true">
    {[42, 68, 55, 82, 63, 91].map((height, index) => <span key={index} style={{ '--height': `${height}%`, '--index': index }} />)}
  </div>;
}

export default function ProjectCard({ project, index }) {
  const { t } = useLanguage();
  const coverClass = project.coverType ? `${project.coverType}-cover-frame` : 'poster-cover';
  return <article className={`project-card ${project.upcoming ? 'is-upcoming' : ''}`} data-project={project.id} aria-labelledby={`project-${project.id}`}>
    <div className={`project-cover ${coverClass}`}>
      {project.coverType === 'screens' ? <ReportScreens label={t(project.coverAlt)} lazy transitionName={`cover-${project.id}`} />
        : project.cover ? <picture>{project.coverTall && <source media={tallCoverMedia} srcSet={project.coverTall} />}<img src={project.cover} alt={t(project.coverAlt)} width="1200" height="1000" loading="lazy" style={project.detailURL ? { viewTransitionName: `cover-${project.id}` } : undefined} /></picture>
        : <ChartCover />}
      <span className="cover-label">{project.coverLabel ? t(project.coverLabel) : 'solfanara.com'}</span>
    </div>
    <div className="project-body">
      <div className="project-meta"><span>{t(project.category)}</span><span className={`project-status ${project.url ? 'is-published' : ''} ${project.upcoming ? 'is-upcoming' : ''}`}>{t(project.status)}</span></div>
      <h3 id={`project-${project.id}`}>{t(project.title)}</h3>
      <p className="project-description">{t(project.description)}</p>
      {project.technologies.length > 0 && <ul className="project-technologies" aria-label={project.metric ? t({ es: 'Resultado y tecnologías', en: 'Result and technologies' }) : t({ es: 'Tecnologías', en: 'Technologies' })}>{project.metric && <li className="tech-metric">{t(project.metric)}</li>}{project.technologies.map((tech) => <li key={t(tech)}>{t(tech)}</li>)}{project.aiAgent && <AiAgentTag agent={project.aiAgent} />}</ul>}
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
