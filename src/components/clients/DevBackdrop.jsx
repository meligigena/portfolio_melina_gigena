import { useLanguage } from '../../i18n/language';
import Icon from '../Icon';

const systemParts = [
  { icon: 'code', label: { es: 'Web', en: 'Web' } },
  { icon: 'layers', label: { es: 'Sistema', en: 'System' } },
  { icon: 'database', label: { es: 'Datos', en: 'Data' } },
];

// Decorative scene behind the character: the code, the website it becomes and the system that keeps it running.
export default function DevBackdrop() {
  const { t } = useLanguage();
  return <>
    <div className="cl-window is-editor" aria-hidden="true"><div className="cl-window-drift"><div className="cl-window-face">
      <p className="cl-window-bar"><i /><i /><i /></p>
      <pre><code>
        <span><b>const</b> web = {'{'}</span>
        <span>  {t({ es: 'idea', en: 'idea' })}: <em>{t({ es: '\'tuya\'', en: '\'yours\'' })}</em>,</span>
        <span>  {t({ es: 'turnos', en: 'booking' })}: <b>true</b>,</span>
        <span>  {t({ es: 'panel', en: 'admin' })}: <b>true</b>,</span>
        <span>{'}'};</span>
        <span> </span>
        <span><b>await</b> {t({ es: 'publicar', en: 'publish' })}(</span>
        <span>  web</span>
        <span>);<u /></span>
      </code></pre>
    </div></div></div>
    <div className="cl-window is-browser" aria-hidden="true"><div className="cl-window-drift"><div className="cl-window-face">
      <p className="cl-window-bar"><i /><i /><i /><span /></p>
      <div className="cl-wireframe"><span /><span /><span /><span /><span /></div>
    </div></div></div>
    <div className="cl-window is-system" aria-hidden="true"><div className="cl-window-drift"><ul className="cl-window-face">
      {systemParts.map((part) => <li key={part.icon}><Icon name={part.icon} />{t(part.label)}</li>)}
    </ul></div></div>
  </>;
}
