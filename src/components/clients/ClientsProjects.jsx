import { clientProjects } from '../../content/clients';
import { useLanguage } from '../../i18n/language';
import SeccionProyectos3D, { BotonPausa } from '../../proyectos3d/SeccionProyectos3D';

export default function ClientsProjects() {
  const { t, language } = useLanguage();
  const items = clientProjects.map((project) => ({
    id: project.id,
    categoria: t(project.category),
    titulo: t(project.title),
    descripcion: t(project.description),
    resultado: project.result && { valor: `${project.result.before} → ${project.result.after}`, hablado: t(project.resultSpoken), detalle: t(project.resultLabel) },
    demo: { texto: project.linkLabel ? t(project.linkLabel) : t({ es: 'Ver sitio', en: 'Visit site' }), href: project.url },
    detalle: { texto: t({ es: 'Ver cómo está hecho', en: 'See how it’s built' }), href: project.detailURL },
    tecnologias: project.technologies,
    ia: project.aiAgent && `${project.aiAgent} · ${t({ es: 'agente de IA', en: 'AI agent' })}`,
  }));

  return <section className="cl-projects" id="proyectos" aria-labelledby="clients-projects-title">
    <div className="cl-projects-heading page-width">
      <h2 id="clients-projects-title">{t({ es: 'Proyectos', en: 'Projects' })}<span>.</span></h2>
      <BotonPausa idioma={language} />
    </div>
    <SeccionProyectos3D proyectos={items} idioma={language} />
  </section>;
}
