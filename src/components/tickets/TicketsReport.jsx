import { useEffect, useMemo, useRef, useState } from 'react';
import { useLanguage } from '../../i18n/language';
import Icon from '../Icon';
import agentNames from '../../assets/projects/tickets/agents.json';
import logo from '../../assets/projects/tickets/tractchun-logo.png';
import { AreaChart, BarChart, DonutChart } from './charts';
import AgentRanking from './AgentRanking';
import useReportFormat from './useReportFormat';
import { DAYS, loadTickets, monthOf, summarize, yearOf } from './ticketData';
import '../../styles/tickets-report.css';

const YEARS = [2016, 2017, 2018, 2019, 2020];
// How the .pbix opens: April, with the agent Alberto Casillas selected.
const SAVED_VIEW = { year: null, month: 3, agents: [agentNames.indexOf('Alberto Casillas')], ratings: [] };
// The ranking opens on its own saved view: October 2020, first places.
const RANKING_VIEW = { year: 2020, month: 9, agents: [], order: 'first' };
const PAGES = ['light', 'dark', 'ranking'];
const ALL_DATA = { year: null, month: null, agents: [], ratings: [] };
const toggleIn = (list, value) => list.includes(value) ? list.filter((item) => item !== value) : [...list, value];

const labels = {
  category: { es: ['Sistema', 'Acceso/Login', 'Software', 'Hardware'], en: ['System', 'Access/Login', 'Software', 'Hardware'] },
  group: { es: ['0-1 días', '2-5 días', '6-9 días', '+10 días'], en: ['0-1 days', '2-5 days', '6-9 days', '10+ days'] },
  satisfaction: { es: ['Excelente', 'Bueno', 'Regular', 'Malo', 'Decepcionante'], en: ['Excellent', 'Good', 'Fair', 'Poor', 'Disappointing'] },
};

function Panel({ area, title = 'Total Tickets', by, children }) {
  return <section className={`tr-panel tr-${area}`}><h3>{title}</h3>{by && <p>{by}</p>}{children}</section>;
}

function ReportPage({ data, filters, setFilters, selection, setSelection, theme, goTo, play, compact }) {
  const { t } = useLanguage();
  const format = useReportFormat();
  const { locale, months } = format;
  const base = useMemo(() => summarize(data, filters, null), [data, filters]);
  const current = useMemo(() => selection ? summarize(data, filters, selection) : base, [data, filters, selection, base]);
  const days = useMemo(() => Array.from({ length: DAYS }, (_, day) => day).filter((day) => (filters.year === null || yearOf[day] === filters.year) && (filters.month === null || monthOf[day] === filters.month)), [filters.year, filters.month]);

  // A chart keeps its own marks when one is selected; the rest of the page is filtered.
  const valuesOf = (chart) => (selection?.chart === chart ? base : current)[chart];
  const selectedIn = (chart) => selection?.chart === chart ? selection.value : null;
  const select = (chart) => (value) => setSelection(selection?.chart === chart && selection.value === value ? null : { chart, value });
  const update = (change) => { setSelection(null); setFilters({ ...filters, ...change }); };
  const { total } = current;
  const average = (sum) => total ? format.decimal(sum / total) : '–';
  const cards = [
    ['🎫 Total Tickets', format.number(total)],
    [t({ es: '% Positivo', en: '% Positive' }), total ? `${Math.round(current.positive / total * 100)}${t({ es: ' %', en: '%' })}` : '–'],
    [t({ es: 'Tickets por Agente', en: 'Tickets per Agent' }), total ? format.number(Math.round(total / current.agents)) : '–'],
    [t({ es: '⭐ Promedio Satisfacción', en: '⭐ Average Satisfaction' }), average(current.ratingSum)],
    [t({ es: 'Promedio Días Abierto', en: 'Average Days Open' }), average(current.openSum)],
  ];
  const common = { play, font: compact ? 16 : 17, number: format.number, unit: 'tickets' };
  const size = (width, height) => compact ? { width: 440, height: 270 } : { width, height };
  const all = t({ es: 'Todos', en: 'All' });

  return <div className={`tr-canvas is-${theme}`} data-theme={theme}>
    <div className="tr-sidebar">
      <img className="tr-logo" src={logo} alt="Tractchun" width="818" height="274" />
      <label className="tr-slicer tr-year"><span>{t({ es: 'Año', en: 'Year' })}</span><select value={filters.year ?? ''} onChange={(event) => update({ year: event.target.value ? Number(event.target.value) : null })}><option value="">{all}</option>{YEARS.map((year) => <option key={year}>{year}</option>)}</select></label>
      <label className="tr-slicer tr-month"><span>{t({ es: 'Nombre del mes', en: 'Month name' })}</span><select value={filters.month ?? ''} onChange={(event) => update({ month: event.target.value === '' ? null : Number(event.target.value) })}><option value="">{all}</option>{months.map((month, index) => <option key={month} value={index}>{month}</option>)}</select></label>
      <fieldset className="tr-slicer tr-agents"><legend>{t({ es: 'Nombre', en: 'Name' })}</legend><div className="tr-options">{agentNames.map((agent, index) => <label key={agent}><input type="checkbox" checked={filters.agents.includes(index)} onChange={() => update({ agents: toggleIn(filters.agents, index) })} /><span>{agent}</span></label>)}</div></fieldset>
      <fieldset className="tr-slicer tr-rating"><legend>Rating</legend><div className="tr-options">{[1, 2, 3, 4, 5].map((rating) => <label key={rating}><input type="checkbox" aria-label={rating === 1 ? t({ es: '1 estrella', en: '1 star' }) : `${rating} ${t({ es: 'estrellas', en: 'stars' })}`} checked={filters.ratings.includes(rating)} onChange={() => update({ ratings: toggleIn(filters.ratings, rating) })} /><span aria-hidden="true">{'⭐'.repeat(rating)}</span></label>)}</div></fieldset>
      <div className="tr-nav tr-to-ranking"><button type="button" className="tr-go-ranking" title={t({ es: 'Ver ranking del desempeño de los agentes', en: 'See the agent performance ranking' })} onClick={() => goTo('ranking')}>{t({ es: 'Ranking Agentes', en: 'Agent Ranking' })}</button></div>
    </div>
    <p className="tr-title">{t({ es: 'Histórico de Tickets desde 2016 a 2020', en: 'Ticket history from 2016 to 2020' })}</p>
    <dl className="tr-cards">{cards.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    <Panel area="date" title={t({ es: 'Total Tickets por Día', en: 'Total Tickets by Day' })}><AreaChart {...common} {...size(708, 328)} days={days} values={days.map((day) => valuesOf('date')[day])} selected={selectedIn('date')} onSelect={select('date')} locale={locale} name={t({ es: 'Total de tickets por día', en: 'Total tickets by day' })} /></Panel>
    <Panel area="satisfaction" by={t({ es: 'por Satisfacción Grupal', en: 'by Satisfaction Group' })}><DonutChart {...common} {...size(668, 308)} compact={compact} labels={t(labels.satisfaction)} values={Array.from(valuesOf('satisfaction'))} selected={selectedIn('satisfaction')} onSelect={select('satisfaction')} percent={format.percent} name={t({ es: 'Total de tickets por satisfacción', en: 'Total tickets by satisfaction' })} /></Panel>
    <Panel area="category" by={t({ es: 'por Categoría', en: 'by Category' })}><BarChart {...common} {...size(718, 246)} labels={t(labels.category)} values={Array.from(valuesOf('category'))} selected={selectedIn('category')} onSelect={select('category')} intervals={4} labelWidth={118} name={t({ es: 'Total de tickets por categoría', en: 'Total tickets by category' })} /></Panel>
    <Panel area="group" by={t({ es: 'por Días Abierto Grupo', en: 'by Days Open Group' })}><BarChart {...common} {...size(668, 246)} labels={t(labels.group)} values={Array.from(valuesOf('group'))} selected={selectedIn('group')} onSelect={select('group')} intervals={compact ? 4 : 7} labelWidth={92} name={t({ es: 'Total de tickets por días abierto', en: 'Total tickets by days open' })} /></Panel>
    <div className="tr-bookmarks" role="group" aria-label={t({ es: 'Tema del reporte', en: 'Report theme' })}>
      {['light', 'dark'].map((name) => <button key={name} type="button" className={`tr-go-${name}`} aria-pressed={theme === name} title={name === 'light' ? t({ es: 'Tema claro', en: 'Light theme' }) : t({ es: 'Tema oscuro', en: 'Dark theme' })} onClick={() => goTo(name)}>{name === 'light' ? 'Light' : 'Dark'}</button>)}
    </div>
  </div>;
}

export default function TicketsReport() {
  const root = useRef(null);
  const { t } = useLanguage();
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [page, setPage] = useState('light');
  const [theme, setTheme] = useState('light'); // Where "Regresar" goes back to
  const [ranking, setRanking] = useState(RANKING_VIEW);
  const [filters, setFilters] = useState(SAVED_VIEW);
  const [selection, setSelection] = useState(null);
  const [inView, setInView] = useState(false);
  const [compact, setCompact] = useState(false);
  const [canExpand] = useState(() => Boolean(document.fullscreenEnabled));
  const focusAfter = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    loadTickets(controller.signal).then(setData).catch((error) => { if (error.name !== 'AbortError') setFailed(true); });
    return () => controller.abort();
  }, [attempt]);

  useEffect(() => {
    const element = root.current;
    const size = new ResizeObserver(([entry]) => setCompact(entry.contentRect.width < 860));
    // Charts draw themselves when the report is actually seen.
    const view = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setInView(true); }, { threshold: 0.15 });
    size.observe(element);
    view.observe(element);
    return () => { size.disconnect(); view.disconnect(); };
  }, []);

  // Each page is drawn anew, so its buttons are new elements: keep keyboard focus on the one that matches the one just used.
  useEffect(() => {
    if (!focusAfter.current) return;
    root.current.querySelector(focusAfter.current)?.focus({ preventScroll: true });
    focusAfter.current = null;
    // Pages have different heights on narrow screens: start the new one from the top.
    if (root.current.getBoundingClientRect().top < 0) root.current.scrollIntoView({ block: 'start' });
  }, [page]);

  const goTo = (next, focus = next === 'ranking' ? '.tr-go-back' : `.tr-go-${next}`) => {
    focusAfter.current = next === page ? null : focus;
    setPage(next);
    if (next !== 'ranking') setTheme(next);
  };
  const goBack = () => goTo(theme, '.tr-go-ranking');
  const onRanking = page === 'ranking';
  const show = (next) => { setSelection(null); setFilters(next); };
  const expand = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else root.current.requestFullscreen().catch(() => {});
  };

  return <>
    <div className="tr-switch" role="group" aria-label={t({ es: 'Elegir reporte', en: 'Choose a report' })}>
      <button type="button" aria-pressed={!onRanking} onClick={() => setPage(theme)}>{t({ es: 'Histórico de tickets', en: 'Ticket history' })}</button>
      <button type="button" aria-pressed={onRanking} onClick={() => setPage('ranking')}>{t({ es: 'Ranking de agentes', en: 'Agent ranking' })}</button>
    </div>
    <div className={`tr-report ${compact ? 'is-compact' : ''} is-${onRanking ? 'light' : theme}`} ref={root}>
      <div className="tr-frame">
        {data && onRanking ? <AgentRanking data={data} view={ranking} setView={setRanking} goBack={goBack} compact={compact} />
          : data ? <ReportPage key={theme} data={data} filters={filters} setFilters={setFilters} selection={selection} setSelection={setSelection} theme={theme} goTo={goTo} play={inView} compact={compact} />
          : <div className="tr-loading" role="status">{failed ? <><p>{t({ es: 'No se pudieron cargar los datos del reporte.', en: 'The report data couldn’t be loaded.' })}</p><button type="button" onClick={() => { setFailed(false); setAttempt(attempt + 1); }}>{t({ es: 'Reintentar', en: 'Try again' })}</button></> : <p>{t({ es: 'Cargando el reporte…', en: 'Loading the report…' })}</p>}</div>}
      </div>
      <div className="tr-toolbar">
        <p aria-live="polite">{t({ es: 'Página', en: 'Page' })} {PAGES.indexOf(page) + 1} {t({ es: 'de', en: 'of' })} {PAGES.length} · {onRanking ? t({ es: 'Ranking Agentes', en: 'Agent Ranking' }) : page === 'light' ? 'Light' : 'Dark'}</p>
        <div>
          {!onRanking && selection && <button type="button" onClick={() => setSelection(null)}>{t({ es: 'Quitar selección', en: 'Clear selection' })}</button>}
          {!onRanking && <button type="button" onClick={() => show(ALL_DATA)}>{t({ es: 'Ver todos los datos', en: 'Show all data' })}</button>}
          <button type="button" onClick={() => onRanking ? setRanking(RANKING_VIEW) : show(SAVED_VIEW)}>{t({ es: 'Vista inicial', en: 'Initial view' })}</button>
          {canExpand && <button type="button" onClick={expand}><Icon name="diagonal" /> {t({ es: 'Pantalla completa', en: 'Full screen' })}</button>}
        </div>
      </div>
    </div>
  </>;
}
