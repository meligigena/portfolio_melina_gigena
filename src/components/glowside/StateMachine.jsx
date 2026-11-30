import { useState } from 'react';
import { appointmentStates, transitionLabels } from '../../content/glowsideCaseStudy';

const order = ['pendiente', 'confirmado', 'asistio', 'noAsistio', 'cancelado'];

export default function StateMachine() {
  const [state, setState] = useState('pendiente');
  const [history, setHistory] = useState(['pendiente']);
  const current = appointmentStates[state];

  const move = (next) => {
    setState(next);
    setHistory((previous) => [...previous, next].slice(-6));
  };
  const reset = () => { setState('pendiente'); setHistory(['pendiente']); };

  return <div className="gs-states">
    <ol className="gs-state-track" aria-label="Estados posibles de un turno">
      {order.map((key) => <li key={key} className={`gs-state gs-state-${key} ${key === state ? 'is-current' : ''} ${current.next.includes(key) ? 'is-next' : ''}`} aria-current={key === state ? 'step' : undefined}>
        <span className="gs-state-dot" aria-hidden="true" />{appointmentStates[key].label}
      </li>)}
    </ol>
    <div className="gs-state-panel">
      <div>
        <p className="gs-state-kicker">Estado actual</p>
        <p className="gs-state-name" aria-live="polite">{current.label}</p>
        <p className="gs-state-text">{current.text}</p>
        <p className="gs-state-slot">{current.active ? 'Ocupa el horario en la agenda' : 'No ocupa horario'}</p>
      </div>
      <div className="gs-state-actions" role="group" aria-label="Acciones disponibles">
        {current.next.length > 0 ? current.next.map((next) => <button key={next} type="button" className={next === 'cancelado' ? 'is-danger' : ''} onClick={() => move(next)}>{transitionLabels[`${state}>${next}`]}</button>) : <button type="button" onClick={reset}>Empezar de nuevo</button>}
      </div>
    </div>
    <p className="gs-state-history"><span>Recorrido:</span> {history.map((key, index) => <span key={`${key}-${index}`}>{index > 0 && ' → '}{appointmentStates[key].label}</span>)}</p>
  </div>;
}
