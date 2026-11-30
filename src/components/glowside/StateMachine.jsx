import { useState } from 'react';
import { appointmentStates, transitionLabels } from '../../content/glowsideCaseStudy';
import { useLanguage } from '../../i18n/language';

const order = ['pendiente', 'confirmado', 'asistio', 'noAsistio', 'cancelado'];

export default function StateMachine() {
  const { t } = useLanguage();
  const [state, setState] = useState('pendiente');
  const [history, setHistory] = useState(['pendiente']);
  const current = appointmentStates[state];

  const move = (next) => {
    setState(next);
    setHistory((previous) => [...previous, next].slice(-6));
  };
  const reset = () => { setState('pendiente'); setHistory(['pendiente']); };

  return <div className="gs-states">
    <ol className="gs-state-track" aria-label={t({ es: 'Estados posibles de un turno', en: 'Possible appointment statuses' })}>
      {order.map((key) => <li key={key} className={`gs-state gs-state-${key} ${key === state ? 'is-current' : ''} ${current.next.includes(key) ? 'is-next' : ''}`} aria-current={key === state ? 'step' : undefined}>
        <span className="gs-state-dot" aria-hidden="true" />{t(appointmentStates[key].label)}
      </li>)}
    </ol>
    <div className="gs-state-panel">
      <div>
        <p className="gs-state-kicker">{t({ es: 'Estado actual', en: 'Current status' })}</p>
        <p className="gs-state-name" aria-live="polite">{t(current.label)}</p>
        <p className="gs-state-text">{t(current.text)}</p>
        <p className="gs-state-slot">{current.active ? t({ es: 'Ocupa el horario en la agenda', en: 'Holds the slot in the calendar' }) : t({ es: 'No ocupa horario', en: 'Doesn’t hold a slot' })}</p>
      </div>
      <div className="gs-state-actions" role="group" aria-label={t({ es: 'Acciones disponibles', en: 'Available actions' })}>
        {current.next.length > 0 ? current.next.map((next) => <button key={next} type="button" className={next === 'cancelado' ? 'is-danger' : ''} onClick={() => move(next)}>{t(transitionLabels[`${state}>${next}`])}</button>) : <button type="button" onClick={reset}>{t({ es: 'Empezar de nuevo', en: 'Start over' })}</button>}
      </div>
    </div>
    <p className="gs-state-history"><span>{t({ es: 'Recorrido:', en: 'Path:' })}</span> {history.map((key, index) => <span key={`${key}-${index}`}>{index > 0 && ' → '}{t(appointmentStates[key].label)}</span>)}</p>
  </div>;
}
