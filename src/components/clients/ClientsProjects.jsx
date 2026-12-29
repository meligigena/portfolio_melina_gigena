import { clientProjects } from '../../content/clients';
import { useLanguage } from '../../i18n/language';
import SeccionProyectos3D, { BotonPausa } from '../../proyectos3d/SeccionProyectos3D';
import { projectItem } from '../projectItems';

export default function ClientsProjects() {
  const { t, language } = useLanguage();

  return <section className="cl-projects" id="proyectos" aria-labelledby="clients-projects-title">
    <div className="cl-projects-heading page-width">
      <h2 id="clients-projects-title">{t({ es: 'Proyectos', en: 'Projects' })}<span>.</span></h2>
      <BotonPausa idioma={language} />
    </div>
    <SeccionProyectos3D proyectos={clientProjects.map((project) => projectItem(project, t))} idioma={language} />
  </section>;
}
