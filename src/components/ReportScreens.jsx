import history from '../assets/projects/tickets/screen-history.webp';
import ranking from '../assets/projects/tickets/screen-ranking.webp';
import { useLanguage } from '../i18n/language';
import '../styles/report-screens.css';

// Cover of the Power BI project: both reports, arranged to fit whole in any frame.
export default function ReportScreens({ label }) {
  const { t } = useLanguage();
  const screen = { alt: '', width: 1280, height: 720, fetchPriority: 'high' };
  return <div className="report-screens" role="img" aria-label={label}>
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
