import { useRef } from 'react';
import useClientsReveal from '../../animations/useClientsReveal';
import { clientProjects } from '../../content/clients';
import { useLanguage } from '../../i18n/language';
import AiAgentTag from '../AiAgentTag';
import Icon from '../Icon';

function ClientProject({ project }) {
  const { t } = useLanguage();
  const title = t(project.title);
  return <article className="cl-project" data-project={project.id} aria-labelledby={`client-${project.id}`}>
    <a className="cl-project-cover" href={project.detailURL} tabIndex={-1}>
      <img src={project.cover} alt={t(project.coverAlt)} width="1200" height="800" loading="lazy" style={{ viewTransitionName: `cover-${project.id}` }} />
    </a>
    <div className="cl-project-copy">
      <p className="cl-project-category">{t(project.category)}</p>
      <h3 id={`client-${project.id}`}>{title}</h3>
      {project.result && <p className="cl-project-result"><strong aria-hidden="true">{t(project.result)}</strong><span className="sr-only">{t(project.resultSpoken)}</span> <span>{t(project.resultLabel)}</span></p>}
      <p className="cl-project-description">{t(project.description)}</p>
      <div className="cl-project-actions">
        <a className="button button-dark" href={project.url} target="_blank" rel="noopener noreferrer">{project.linkLabel ? t(project.linkLabel) : t({ es: 'Ver sitio', en: 'Visit site' })}<span className="sr-only">: {title}</span> <Icon name="diagonal" /></a>
        <a className="text-link" href={project.detailURL}>{t({ es: 'Ver detalles', en: 'See details' })}<span className="sr-only">: {title}</span> <Icon name="arrow" /></a>
      </div>
      <ul className="project-technologies" aria-label={t({ es: 'Tecnologías', en: 'Technologies' })}>{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}{project.aiAgent && <AiAgentTag agent={project.aiAgent} />}</ul>
    </div>
  </article>;
}

export default function ClientsProjects() {
  const root = useRef(null);
  const { t } = useLanguage();
  useClientsReveal(root, '.cl-project-cover, .cl-project-copy');

  return <section className="cl-projects page-width" id="proyectos" aria-labelledby="clients-projects-title" ref={root}>
    <h2 id="clients-projects-title">{t({ es: 'Proyectos', en: 'Projects' })}<span>.</span></h2>
    {clientProjects.map((project) => <ClientProject key={project.id} project={project} />)}
  </section>;
}
