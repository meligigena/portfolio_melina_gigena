import { useEffect, useRef, useState } from 'react';
import Icon from '../Icon';
import { glowside } from '../../content/glowsideCaseStudy';

function CopyField({ label, value }) {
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
    <dd><code>{value}</code><button type="button" onClick={copy} aria-label={`Copiar ${label.toLowerCase()}`}>{copied ? 'Copiado ✓' : 'Copiar'}</button></dd>
  </div>;
}

export default function DemoAccess({ compact = false }) {
  return <div className={`gs-access ${compact ? 'is-compact' : ''}`}>
    <div className="gs-access-links">
      <a className="gs-access-card" href={glowside.demoURL} target="_blank" rel="noopener noreferrer">
        <span className="gs-access-kicker">Para pacientes</span><strong>Sitio público</strong><span className="gs-access-url">glowside-demo.vercel.app</span><Icon name="diagonal" />
      </a>
      <a className="gs-access-card is-dark" href={glowside.adminURL} target="_blank" rel="noopener noreferrer">
        <span className="gs-access-kicker">Para el consultorio</span><strong>Panel de administración</strong><span className="gs-access-url">glowside-demo.vercel.app/admin</span><Icon name="diagonal" />
      </a>
    </div>
    <dl className="gs-credentials" aria-label="Credenciales de demostración del panel">
      <CopyField label="Usuario" value={glowside.credentials.email} />
      <CopyField label="Contraseña" value={glowside.credentials.password} />
    </dl>
    <p className="gs-access-note">Credenciales públicas de demostración. Pacientes, turnos y pedidos son ficticios y los cambios se guardan solo en tu navegador; “Restablecer demo” vuelve a los datos de ejemplo.</p>
  </div>;
}
