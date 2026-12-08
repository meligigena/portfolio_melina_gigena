import history from '../assets/projects/tickets/screen-history.webp';
import ranking from '../assets/projects/tickets/screen-ranking.webp';
import { useLanguage } from '../i18n/language';
import '../styles/report-screens.css';

// Cover of the Power BI project: both reports, arranged to fit whole in any frame, from a wide strip to a tall one.
export default function ReportScreens({ label, lazy = false, transitionName }) {
  const { t } = useLanguage();
  const screen = { alt: '', width: 1280, height: 720, loading: lazy ? 'lazy' : undefined, fetchPriority: lazy ? undefined : 'high' };
  return <div className="report-screens" role="img" aria-label={label} style={transitionName ? { viewTransitionName: transitionName } : undefined}>
    <div className="rs-layout">
      <p className="rs-title">{t({ es: 'Soporte TI', en: 'IT support' })}</p>
      <div className="rs-pair">
        <img {...screen} className="rs-history" src={history} />
        <img {...screen} className="rs-ranking" src={ranking} />
        <span className="rs-link">{t({ es: 'Ranking Agentes', en: 'Agent Ranking' })} →</span>
      </div>
    </div>
  </div>;
}
