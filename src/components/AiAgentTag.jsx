import Icon from './Icon';
import { useLanguage } from '../i18n/language';

// Names the AI coding agent used to build a project, set apart from the regular technology tags.
export default function AiAgentTag({ agent }) {
  const { t } = useLanguage();
  return <li className="tech-ai"><Icon name="spark" />{agent} · {t({ es: 'agente de IA', en: 'AI agent' })}</li>;
}
