import { useLanguage } from '../i18n/language';
import SistemaEnCapas from '../proyectos3d/SistemaEnCapas';
import { isClients } from '../site';

// The project opened into interface, logic and data. Part of the clients version only.
export default function ProjectLayers({ id, title }) {
  const { t, language } = useLanguage();
  if (!isClients) return null;
  return <section className="cs-layers page-width" aria-label={t({ es: 'Cómo está hecho', en: 'How it’s built' })}><SistemaEnCapas id={id} titulo={t(title)} idioma={language} /></section>;
}
