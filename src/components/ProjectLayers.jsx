import { useLanguage } from '../i18n/language';
import SistemaEnCapas from '../proyectos3d/SistemaEnCapas';

// The project opened into its three layers: what people see, the logic and the data.
export default function ProjectLayers({ id, title }) {
  const { t, language } = useLanguage();
  return <section className="cs-layers page-width" aria-label={t({ es: 'Cómo está hecho', en: 'How it’s built' })}><SistemaEnCapas id={id} titulo={t(title)} idioma={language} /></section>;
}
