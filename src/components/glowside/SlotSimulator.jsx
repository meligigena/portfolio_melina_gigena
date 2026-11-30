import { useMemo, useState } from 'react';
import { useLanguage } from '../../i18n/language';

const OPEN = 9 * 60;
const CLOSE = 13 * 60;
const STEP = 15;
const NOW = 9 * 60 + 10;
const NOTICE = 60;
const booked = { start: 10 * 60, end: 10 * 60 + 45, label: { es: 'Turno 10:00–10:45', en: 'Booking 10:00–10:45' } };
const blocked = { start: 11 * 60 + 30, end: 12 * 60, label: { es: 'Bloqueo 11:30–12:00', en: 'Block 11:30–12:00' } };
const durations = [30, 45, 60, 90];

const time = (minutes) => `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
const overlaps = (start, end, range) => start < range.end && end > range.start;
const percent = (minutes) => `${((minutes - OPEN) / (CLOSE - OPEN)) * 100}%`;

export default function SlotSimulator() {
  const { t } = useLanguage();
  const [duration, setDuration] = useState(45);
  const [rules, setRules] = useState({ notice: true, booked: true, blocked: true });
  const [selected, setSelected] = useState(null);

  const slots = useMemo(() => {
    const list = [];
    for (let start = OPEN; start < CLOSE; start += STEP) {
      const end = start + duration;
      let reason = null;
      if (rules.notice && start < NOW + NOTICE) reason = t({ es: 'Falta menos de 1 hora de anticipación (son las 09:10).', en: 'Less than 1 hour’s notice (it’s 09:10 now).' });
      else if (rules.booked && overlaps(start, end, booked)) reason = t({ es: 'Se superpone con otro turno de la misma agenda.', en: 'It overlaps another booking on the same calendar.' });
      else if (rules.blocked && overlaps(start, end, blocked)) reason = t({ es: 'Cae dentro de un bloqueo (“Capacitación”).', en: 'It falls inside a block (“Training”).' });
      else if (end > CLOSE) reason = t({ es: `El turno de ${duration} min no termina antes del cierre (13:00).`, en: `A ${duration}-minute appointment doesn’t end before closing (13:00).` });
      list.push({ start, end, reason });
    }
    return list;
  }, [duration, rules, t]);

  const free = slots.filter((slot) => !slot.reason).length;
  const current = slots.find((slot) => slot.start === selected);
  const toggle = (key) => setRules((previous) => ({ ...previous, [key]: !previous[key] }));

  return <div className="gs-sim">
    <div className="gs-sim-controls">
      <fieldset>
        <legend>{t({ es: 'Duración del tratamiento', en: 'Treatment length' })}</legend>
        <div className="gs-segmented">{durations.map((value) => <button key={value} type="button" aria-pressed={duration === value} onClick={() => setDuration(value)}>{value} min</button>)}</div>
      </fieldset>
      <fieldset>
        <legend>{t({ es: 'Reglas activas', en: 'Active rules' })}</legend>
        <label className="gs-switch"><input type="checkbox" checked={rules.notice} onChange={() => toggle('notice')} /><span aria-hidden="true" /> {t({ es: 'Anticipación mínima de 1 h', en: 'Minimum 1 h notice' })}</label>
        <label className="gs-switch"><input type="checkbox" checked={rules.booked} onChange={() => toggle('booked')} /><span aria-hidden="true" /> {t(booked.label)}</label>
        <label className="gs-switch"><input type="checkbox" checked={rules.blocked} onChange={() => toggle('blocked')} /><span aria-hidden="true" /> {t(blocked.label)}</label>
      </fieldset>
    </div>

    <div className="gs-sim-board">
      <div className="gs-sim-heading"><p>{t({ es: 'Lunes · franja de 09:00 a 13:00 · cada 15 min', en: 'Monday · 09:00 to 13:00 · every 15 min' })}</p><p className="gs-sim-count" role="status" aria-live="polite"><strong>{free}</strong> {free === 1 ? t({ es: 'horario libre', en: 'free slot' }) : t({ es: 'horarios libres', en: 'free slots' })}</p></div>
      <div className="gs-timeline" aria-hidden="true">
        <span className="gs-timeline-past" style={{ width: rules.notice ? percent(NOW + NOTICE) : percent(NOW) }} />
        {rules.booked && <span className="gs-timeline-block is-booked" style={{ left: percent(booked.start), width: `calc(${percent(booked.end)} - ${percent(booked.start)})` }}>{t({ es: 'Turno', en: 'Booking' })}</span>}
        {rules.blocked && <span className="gs-timeline-block is-blocked" style={{ left: percent(blocked.start), width: `calc(${percent(blocked.end)} - ${percent(blocked.start)})` }}>{t({ es: 'Bloqueo', en: 'Block' })}</span>}
        {current && <span className="gs-timeline-pick" style={{ left: percent(current.start), width: `calc(${percent(Math.min(current.end, CLOSE))} - ${percent(current.start)})` }} />}
        <span className="gs-timeline-hours">{[9, 10, 11, 12, 13].map((hour) => <span key={hour}>{hour}:00</span>)}</span>
      </div>
      <ul className="gs-slots" aria-label={t({ es: 'Horarios del día', en: 'Slots of the day' })}>
        {slots.map((slot) => <li key={slot.start}><button type="button" className={slot.reason ? 'is-off' : ''} aria-pressed={selected === slot.start} aria-label={`${time(slot.start)}, ${slot.reason ? t({ es: 'no disponible', en: 'unavailable' }) : t({ es: 'disponible', en: 'available' })}`} onClick={() => setSelected(slot.start)}>{time(slot.start)}</button></li>)}
      </ul>
      <p className="gs-sim-reason" aria-live="polite">{current ? (current.reason ? <><strong>{time(current.start)} {t({ es: 'no se ofrece.', en: 'is not offered.' })}</strong> {current.reason}</> : <><strong>{time(current.start)} {t({ es: 'a', en: 'to' })} {time(current.end)} {t({ es: 'está libre.', en: 'is free.' })}</strong> {t({ es: 'El turno completo entra en la franja y no choca con nada.', en: 'The whole appointment fits the range and clashes with nothing.' })}</>) : t({ es: 'Tocá un horario para ver por qué se ofrece o no.', en: 'Tap a slot to see why it is or isn’t offered.' })}</p>
    </div>
  </div>;
}
