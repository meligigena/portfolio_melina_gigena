import { useId, useMemo, useRef, useState } from 'react';
import { useLanguage } from '../../i18n/language';
import Icon from '../Icon';
import agentNames from '../../assets/projects/tickets/agents.json';
import logo from '../../assets/projects/tickets/tractchun-logo.png';
import { rankAgents, splitRanking } from './rankAgents';
import useReportFormat from './useReportFormat';
import '../../styles/agent-ranking.css';

const YEARS = [2016, 2017, 2018, 2019, 2020];
const plain = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const files = import.meta.glob('../../assets/projects/tickets/agents/*.webp', { eager: true, query: '?url', import: 'default' });
const photos = agentNames.map((name) => files[`../../assets/projects/tickets/agents/${plain(name).replaceAll(' ', '-')}.webp`]);

function Photo({ agent, lazy }) {
  return <img src={photos[agent]} alt="" width="320" height="320" loading={lazy ? 'lazy' : undefined} />;
}

// Photo, place and the six figures: the podium cards and the "Detalle Ranking" tooltip share them.
function AgentDetail({ item, place, children }) {
  const { t } = useLanguage();
  const format = useReportFormat();
  const groups = [
    [[t({ es: 'Rank Tickets', en: 'Tickets Rank' }), item.rankTickets], [t({ es: 'Rank Satisfacción', en: 'Satisfaction Rank' }), item.rankSatisfaction], [t({ es: 'Rank Días', en: 'Days Rank' }), item.rankDays]],
    [[t({ es: 'Total Tickets', en: 'Total Tickets' }), format.number(item.total)], [t({ es: 'Promedio Satisfacción', en: 'Average Satisfaction' }), format.decimal(item.satisfaction)], [t({ es: 'Promedio Días Abierto', en: 'Average Days Open' }), format.decimal(item.daysOpen)]],
  ];
  return <>
    <div className="rk-portrait"><Photo agent={item.agent} /><span>{place}</span></div>
    <p className="rk-name">{agentNames[item.agent]}</p>
    {children}
    {groups.map((group, index) => <dl key={index} className="rk-figures">{group.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>)}
  </>;
}

// A tie puts several agents in one place, and leaves the next places empty.
function PodiumCard({ place, agents }) {
  const { t } = useLanguage();
  const [shown, setShown] = useState(0);
  if (!agents.length) return <li className="rk-card is-empty"><div className="rk-portrait"><span>{place}</span></div><p>{t({ es: 'Nadie ocupa este puesto: hubo un empate en otro lugar.', en: 'No one holds this place: there was a tie in another one.' })}</p></li>;
  const item = agents[shown];
  return <li className="rk-card"><AgentDetail key={item.agent} item={item} place={place}>
    {agents.length > 1 && <div className="rk-tie" role="group" aria-label={`${t({ es: 'Empate en el puesto', en: 'Tie for place' })} ${place}`}><span>{t({ es: 'Empate', en: 'Tie' })}</span>{agents.map(({ agent }, index) => <button key={agent} type="button" aria-pressed={index === shown} aria-label={agentNames[agent]} title={agentNames[agent]} onClick={() => setShown(index)}><Photo agent={agent} /></button>)}</div>}
  </AgentDetail></li>;
}

function RankingTable({ rows, order, compact, empty }) {
  const { t } = useLanguage();
  const root = useRef(null);
  const tooltipId = useId();
  const [sort, setSort] = useState({ key: 'rank', ascending: order === 'first' });
  const [selected, setSelected] = useState(null);
  const [detail, setDetail] = useState(null);
  const sorted = useMemo(() => {
    const compare = sort.key === 'rank' ? (a, b) => a.rank - b.rank : (a, b) => a.agent - b.agent;
    return [...rows].sort((a, b) => sort.ascending ? compare(a, b) : compare(b, a));
  }, [rows, sort]);

  const topOf = (row) => row.getBoundingClientRect().top - root.current.getBoundingClientRect().top;
  const show = (agent, element) => setDetail({ agent, top: topOf(element.closest('tr')) });
  const follow = () => {
    const row = detail && root.current.querySelector(`tr[data-agent="${detail.agent}"]`);
    if (row) setDetail({ ...detail, top: topOf(row) });
  };
  const pick = (agent, element) => {
    if (selected === agent) { setSelected(null); setDetail(null); return; }
    setSelected(agent);
    show(agent, element);
  };
  const header = (key, label) => <th scope="col" aria-sort={sort.key === key ? (sort.ascending ? 'ascending' : 'descending') : undefined}><button type="button" onClick={() => setSort({ key, ascending: sort.key === key ? !sort.ascending : true })}>{label}</button></th>;
  // On narrow screens the detail opens under the selected row; on wide ones it floats beside the hovered row.
  const opened = compact ? selected : detail?.agent;
  const item = rows.find((row) => row.agent === opened);

  return <div className="rk-table" ref={root} onKeyDown={(event) => { if (event.key === 'Escape') setDetail(null); }}>
    <div className="rk-scroll" onScroll={follow}>
      <table>
        <caption className="sr-only">{t({ es: 'Resto del ranking', en: 'Rest of the ranking' })}</caption>
        <thead><tr>{header('rank', 'Rank')}<th scope="col">{t({ es: 'Foto', en: 'Photo' })}</th>{header('name', t({ es: 'Agente', en: 'Agent' }))}</tr></thead>
        <tbody>{sorted.map((row) => [
          <tr key={row.agent} data-agent={row.agent} className={selected === null ? '' : selected === row.agent ? 'is-selected' : 'is-dimmed'} onClick={(event) => pick(row.agent, event.currentTarget)} onPointerEnter={(event) => { if (event.pointerType === 'mouse') show(row.agent, event.currentTarget); }} onPointerLeave={(event) => { if (event.pointerType === 'mouse') setDetail(null); }}>
            <td>{row.rank}</td>
            <td><Photo agent={row.agent} lazy /></td>
            <td><button type="button" aria-pressed={selected === row.agent} aria-describedby={item?.agent === row.agent ? tooltipId : undefined} onFocus={(event) => show(row.agent, event.currentTarget)} onBlur={() => setDetail(null)}>{agentNames[row.agent]}</button></td>
          </tr>,
          compact && item?.agent === row.agent && <tr key="detail" className="rk-detail-row"><td colSpan="3"><div className="rk-detail" id={tooltipId}><AgentDetail item={item} place={item.rank} /></div></td></tr>,
        ])}</tbody>
      </table>
      {!rows.length && <p className="rk-none">{empty}</p>}
    </div>
    {!compact && item && <div className="rk-detail is-floating" id={tooltipId} role="tooltip" style={{ '--row': `${detail.top}px` }}><AgentDetail key={item.agent} item={item} place={item.rank} /></div>}
  </div>;
}

export default function AgentRanking({ data, view, setView, goBack, compact }) {
  const { t } = useLanguage();
  const { months } = useReportFormat();
  const [search, setSearch] = useState('');
  const { year, month, agents, order } = view;
  const { podium, rest } = useMemo(() => splitRanking(rankAgents(data, agentNames.length, year, month), order), [data, year, month, order]);
  // As in the original, the agent slicer filters the table and leaves the podium alone.
  const rows = useMemo(() => agents.length ? rest.filter(({ agent }) => agents.includes(agent)) : rest, [rest, agents]);
  const update = (change) => setView({ ...view, ...change });
  const matches = agentNames.map((name, agent) => ({ name, agent })).filter(({ name }) => plain(name).includes(plain(search.trim())));
  const first = order === 'first';
  const back = t({ es: 'Regresar al reporte de tickets', en: 'Back to the tickets report' });
  const period = `${year}-${month}-${order}`;

  return <div className="tr-canvas rk-canvas is-light" data-page="ranking">
    <div className="tr-sidebar">
      <button type="button" className="rk-logo" aria-label={`Tractchun. ${back}`} title={back} onClick={goBack}><img src={logo} alt="" width="818" height="274" /></button>
      <div className="tr-nav rk-order"><button type="button" title={first ? t({ es: 'Ver ranking de último a primer lugar', en: 'See the ranking from last to first place' }) : t({ es: 'Ver ranking de primer a último lugar', en: 'See the ranking from first to last place' })} onClick={() => update({ order: first ? 'last' : 'first' })}>{first ? t({ es: 'Últimos Lugares', en: 'Last Places' }) : t({ es: 'Primeros Lugares', en: 'First Places' })}</button></div>
      <label className="tr-slicer rk-year"><span>{t({ es: 'Año', en: 'Year' })}</span><select value={year} onChange={(event) => update({ year: Number(event.target.value) })}>{YEARS.map((option) => <option key={option}>{option}</option>)}</select></label>
      <label className="tr-slicer rk-month"><span>{t({ es: 'Mes', en: 'Month' })}</span><select value={month} onChange={(event) => update({ month: Number(event.target.value) })}>{months.map((name, index) => <option key={name} value={index}>{name}</option>)}</select></label>
      <fieldset className="tr-slicer rk-agents"><legend>{t({ es: 'Agente', en: 'Agent' })}</legend>
        <input type="search" value={search} placeholder={t({ es: 'Buscar', en: 'Search' })} aria-label={t({ es: 'Buscar agente', en: 'Search agent' })} onChange={(event) => setSearch(event.target.value)} />
        <div className="tr-options">{matches.map(({ name, agent }) => <label key={agent}><input type="checkbox" checked={agents.includes(agent)} onChange={() => update({ agents: agents.includes(agent) ? agents.filter((other) => other !== agent) : [...agents, agent] })} /><span>{name}</span></label>)}{!matches.length && <p>{t({ es: 'Sin resultados', en: 'No results' })}</p>}</div>
      </fieldset>
      <div className="tr-nav rk-back"><button type="button" className="tr-go-back" title={back} onClick={goBack}><Icon name="arrow" />{t({ es: 'Regresar', en: 'Back' })}</button></div>
    </div>
    <p className="rk-title" aria-live="polite">{first ? t({ es: 'Desempeño de Agentes - Ranking Final (Primeros Lugares)', en: 'Agent Performance - Final Ranking (First Places)' }) : t({ es: 'Desempeño de Agentes - Ranking Final (Últimos Lugares)', en: 'Agent Performance - Final Ranking (Last Places)' })}</p>
    <ol className="rk-podium">{podium.map(({ place, agents: tied }) => <PodiumCard key={`${period}-${place}`} place={place} agents={tied} />)}</ol>
    <RankingTable key={period} rows={rows} order={order} compact={compact} empty={t({ es: 'Los agentes elegidos están en las tarjetas destacadas.', en: 'The selected agents are in the highlighted cards.' })} />
  </div>;
}
