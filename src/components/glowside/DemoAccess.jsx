import { useEffect, useRef, useState } from 'react';
import Icon from '../Icon';
import { glowside } from '../../content/glowsideCaseStudy';
import { useLanguage } from '../../i18n/language';

function CopyField({ label, value }) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch { /* clipboard unavailable: the value stays visible to copy by hand */ }
  };
  return <div className="gs-copy">
    <dt>{label}</dt>
    <dd><code>{value}</code><button type="button" onClick={copy} aria-label={`${t({ es: 'Copiar', en: 'Copy' })} ${label.toLowerCase()}`}>{copied ? t({ es: 'Copiado ✓', en: 'Copied ✓' }) : t({ es: 'Copiar', en: 'Copy' })}</button></dd>
  </div>;
}

export default function DemoAccess({ compact = false }) {
  const { t } = useLanguage();
  return <div className={`gs-access ${compact ? 'is-compact' : ''}`}>
    <div className="gs-access-links">
      <a className="gs-access-card" href={glowside.demoURL} target="_blank" rel="noopener noreferrer">
        <span className="gs-access-kicker">{t({ es: 'Para pacientes', en: 'For patients' })}</span><strong>{t({ es: 'Sitio público', en: 'Public site' })}</strong><span className="gs-access-url">glowside-demo.vercel.app</span><Icon name="diagonal" />
      </a>
      <a className="gs-access-card is-dark" href={glowside.adminURL} target="_blank" rel="noopener noreferrer">
        <span className="gs-access-kicker">{t({ es: 'Para el consultorio', en: 'For the clinic' })}</span><strong>{t({ es: 'Panel de administración', en: 'Admin panel' })}</strong><span className="gs-access-url">glowside-demo.vercel.app/admin</span><Icon name="diagonal" />
      </a>
    </div>
    <dl className="gs-credentials" aria-label={t({ es: 'Credenciales de demostración del panel', en: 'Demo panel credentials' })}>
      <CopyField label={t({ es: 'Usuario', en: 'Username' })} value={glowside.credentials.email} />
      <CopyField label={t({ es: 'Contraseña', en: 'Password' })} value={glowside.credentials.password} />
    </dl>
    <p className="gs-access-note">{t({ es: 'Credenciales públicas de demostración. Pacientes, turnos y pedidos son ficticios y los cambios se guardan solo en tu navegador; “Restablecer demo” vuelve a los datos de ejemplo.', en: 'Public demo credentials. Patients, appointments and orders are fictional and changes are saved only in your browser; “Restablecer demo” restores the sample data.' })}</p>
  </div>;
}
