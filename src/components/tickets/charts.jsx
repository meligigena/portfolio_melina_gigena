import { useMemo, useState } from 'react';
import useTweened from './useTweened';
import { dateOf } from './ticketData';

function axis(max, intervals) {
  const rough = Math.max(max, 1) / intervals;
  const power = 10 ** Math.floor(Math.log10(rough));
  const step = Math.max(1, [1, 2, 5, 10].find((size) => size * power >= rough) * power);
  const top = Math.ceil(Math.max(max, 1) / step) * step;
  return { top, ticks: Array.from({ length: Math.round(top / step) + 1 }, (_, index) => index * step) };
}

function Tooltip({ tip }) {
  if (!tip) return null;
  return <div className="tr-tooltip" style={{ left: `${tip.x * 100}%`, top: `${tip.y * 100}%`, transform: `translate(${tip.x > 0.6 ? '-105%' : '12px'}, -110%)` }} aria-hidden="true"><span>{tip.label}</span><strong>{tip.value}</strong></div>;
}

const pointer = (event) => {
  const box = event.currentTarget.closest('svg').getBoundingClientRect();
  return { x: (event.clientX - box.left) / box.width, y: (event.clientY - box.top) / box.height };
};

// Props that turn a mark into an accessible toggle that filters the other charts.
const markProps = (label, pressed, toggle) => ({
  role: 'button', tabIndex: 0, 'aria-label': label, 'aria-pressed': pressed, onClick: toggle,
  onKeyDown: (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    toggle();
  },
});

export function BarChart({ labels, values, selected, onSelect, play, width, height, font, intervals, labelWidth, number, unit, name }) {
  const [tip, setTip] = useState(null);
  const scale = axis(Math.max(...values), intervals);
  const order = values.map((value, index) => [value, index]).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  // Bars grow and shrink as a share of the axis, and swap places when the order changes.
  const lengths = useTweened(values.map((value) => value / scale.top), { play });
  const places = useTweened(values.map((_, index) => order.findIndex((item) => item[1] === index)), { play, inPlace: true });
  const plot = { left: labelWidth, right: width - font * 1.6, bottom: height - font * 1.9 };
  const row = (plot.bottom - 6) / labels.length;

  return <div className="tr-plot">
    <svg viewBox={`0 0 ${width} ${height}`} role="group" aria-label={name} style={{ fontSize: font }}>
      {scale.ticks.map((tick) => {
        const at = plot.left + tick / scale.top * (plot.right - plot.left);
        return <g key={tick}><line className="tr-grid" x1={at} x2={at} y1="0" y2={plot.bottom} /><text className="tr-axis" x={at} y={height - font * 0.5} textAnchor="middle">{number(tick)}</text></g>;
      })}
      {labels.map((label, index) => {
        const y = 6 + places[index] * row;
        const toggle = () => onSelect(index);
        return <g key={label} className={`tr-mark ${selected !== null && selected !== index ? 'is-dimmed' : ''}`} {...markProps(`${label}: ${number(values[index])} ${unit}`, selected === index, toggle)} onPointerMove={(event) => setTip({ ...pointer(event), label, value: `${number(values[index])} ${unit}` })} onPointerLeave={() => setTip(null)}>
          <rect className="tr-hit" x="0" y={y} width={width} height={row} />
          <text className="tr-axis" x={plot.left - 9} y={y + row / 2} dy=".35em" textAnchor="end">{label}</text>
          <rect className="tr-bar" x={plot.left} y={y + row * 0.28} width={lengths[index] * (plot.right - plot.left)} height={row * 0.44} />
        </g>;
      })}
    </svg>
    <Tooltip tip={tip} />
  </div>;
}

const COLORS = ['#3a2761', '#573b92', '#9071ce', '#ac95da', '#c7b8e7'];
const polar = (cx, cy, radius, turn) => [cx + radius * Math.sin(turn * 2 * Math.PI), cy - radius * Math.cos(turn * 2 * Math.PI)];

function slicePath(cx, cy, outer, inner, from, to) {
  const end = Math.min(to, from + 0.99999);
  const large = end - from > 0.5 ? 1 : 0;
  const [a, b, c, d] = [polar(cx, cy, outer, from), polar(cx, cy, outer, end), polar(cx, cy, inner, end), polar(cx, cy, inner, from)];
  return `M${a}A${outer},${outer} 0 ${large} 1 ${b}L${c}A${inner},${inner} 0 ${large} 0 ${d}Z`;
}

export function DonutChart({ labels, values, selected, onSelect, play, width, height, font, number, percent, unit, name, compact }) {
  const [tip, setTip] = useState(null);
  const total = values.reduce((sum, value) => sum + value, 0);
  const shares = useTweened(values.map((value) => total ? value / total : 0), { play });
  const radius = compact ? height * 0.36 : height * 0.37;
  const cx = compact ? width * 0.34 : width * 0.38;
  const cy = height / 2 + font * 0.3;
  const ends = shares.map((_, index) => shares.slice(0, index + 1).reduce((sum, share) => sum + share, 0));
  const grown = Math.max(0, (ends[ends.length - 1] - 0.6) / 0.4);
  // Labels of neighbouring thin slices are pushed apart so they never overlap.
  const last = { left: Infinity, right: -Infinity };
  const marks = labels.map((label, index) => {
    const from = index ? ends[index - 1] : 0;
    const middle = from + shares[index] / 2;
    const [lx, ly] = polar(cx, cy, radius + font * 1.1, middle);
    const side = middle > 0.5 ? 'left' : 'right';
    const y = side === 'left' ? Math.min(ly, last.left - font * 1.15) : Math.max(ly, last.right + font * 1.15);
    if (values[index]) last[side] = y;
    return { label, index, from, middle, lx: lx + (side === 'left' ? -font * 0.5 : font * 0.5), y, side };
  });

  return <div className="tr-plot">
    <svg viewBox={`0 0 ${width} ${height}`} role="group" aria-label={name} style={{ fontSize: font }}>
      {marks.map(({ label, index, from, middle, lx, y, side }) => {
        const share = total ? values[index] / total : 0;
        const text = `${number(values[index])} (${percent(share)})`;
        if (!values[index] && shares[index] < 0.001) return null;
        return <g key={label} className={`tr-mark ${selected !== null && selected !== index ? 'is-dimmed' : ''}`} {...markProps(`${label}: ${text} ${unit}`, selected === index, () => onSelect(index))} onPointerMove={(event) => setTip({ ...pointer(event), label, value: text })} onPointerLeave={() => setTip(null)}>
          <path d={slicePath(cx, cy, radius, radius * 0.79, from, from + shares[index])} fill={COLORS[index]} />
          {!compact && values[index] > 0 && <g opacity={grown}><polyline className="tr-leader" points={`${polar(cx, cy, radius + 3, middle)} ${lx + (side === 'left' ? 2 : -2)},${y}`} /><text className="tr-axis" x={lx} y={y} dy=".35em" textAnchor={side === 'left' ? 'end' : 'start'}>{text}</text></g>}
        </g>;
      })}
      <text className="tr-donut-total" x={cx} y={cy} dy=".35em" textAnchor="middle" style={{ fontSize: font * 1.6 }}>{number(total)}</text>
      {labels.map((label, index) => {
        const y = cy + (index - 2) * font * (compact ? 2.3 : 1.5);
        const x = compact ? width * 0.66 : width * 0.81;
        return <g key={label} aria-hidden="true"><circle cx={x} cy={y} r={font * 0.32} fill={COLORS[index]} className="tr-swatch" /><text className="tr-axis" x={x + font * 0.7} y={y} dy=".35em">{label}</text>{compact && <text className="tr-axis tr-soft" x={x + font * 0.7} y={y + font * 1.05} dy=".35em">{percent(total ? values[index] / total : 0)}</text>}</g>;
      })}
    </svg>
    <Tooltip tip={tip} />
  </div>;
}

const GAP = 4;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function AreaChart({ days, values, selected, onSelect, play, width, height, font, number, unit, locale, name }) {
  const [hover, setHover] = useState(null);
  const first = days[0];
  const last = days[days.length - 1];
  const scale = axis(values.reduce((max, value) => Math.max(max, value), 0), 4);
  const shown = useTweened(values.map((value) => value / scale.top), { play, series: `${first}-${last}-${days.length}` });
  // One run per stretch of consecutive days: a month filtered across years gives one per year, side by side.
  const runs = useMemo(() => days.reduce((list, day, index) => {
    if (index && day === days[index - 1] + 1) list[list.length - 1].push(index);
    else list.push([index]);
    return list;
  }, []), [days]);
  const places = useMemo(() => runs.flatMap((run, order) => run.map((index) => index + order * GAP)), [runs]);
  const plot = { left: font * 2.5, right: width - font * 0.8, top: font * 0.7, bottom: height - font * 1.9 };
  const spacing = (plot.right - plot.left) / Math.max(1, places[places.length - 1]);
  const x = (index) => plot.left + places[index] * spacing;
  const y = (share) => plot.bottom - share * (plot.bottom - plot.top);
  const stroke = clamp(spacing * 0.38, 1, 4);
  const dot = spacing > 3 ? clamp(spacing * 0.5, 2, 6.5) : 0;
  const points = (run) => run.map((index) => `${x(index).toFixed(1)},${y(shown[index]).toFixed(1)}`).join('L');
  const ticks = useMemo(() => {
    const part = (day, options) => new Intl.DateTimeFormat(locale, { timeZone: 'UTC', ...options }).format(dateOf(day));
    if (runs.length > 1) return runs.map((run) => ({ index: run[Math.floor(run.length / 2)], label: `${part(days[run[0]], { month: 'short' })} ${part(days[run[0]], { year: 'numeric' })}` }));
    return days.flatMap((day, index) => {
      const date = dateOf(day);
      if (days.length > 400) return index && date.getUTCMonth() === 0 && date.getUTCDate() === 1 ? [{ index, label: part(day, { year: 'numeric' }) }] : [];
      if (days.length > 45) return date.getUTCDate() === 1 && date.getUTCMonth() % 2 === 0 ? [{ index, label: part(day, { month: 'short' }) }] : [];
      return index % 7 === 5 ? [{ index, label: `${String(date.getUTCDate()).padStart(2, '0')} ${part(day, { month: 'short' })}` }] : [];
    });
  }, [days, runs, locale]);
  const nearest = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    const at = ((event.clientX - box.left) / box.width * width - plot.left) / spacing;
    return places.reduce((best, place, index) => Math.abs(place - at) < Math.abs(places[best] - at) ? index : best, 0);
  };
  const full = new Intl.DateTimeFormat(locale, { timeZone: 'UTC', dateStyle: 'long' });
  const picked = selected === null ? -1 : days.indexOf(selected);
  const focus = hover !== null && hover < days.length ? hover : picked;

  return <div className="tr-plot">
    <svg className="tr-area-chart" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${name}. ${full.format(dateOf(first))} – ${full.format(dateOf(last))}. ${number(values.reduce((sum, value) => sum + value, 0))} ${unit}.`} style={{ fontSize: font }} onPointerMove={(event) => setHover(nearest(event))} onPointerLeave={() => setHover(null)} onClick={(event) => onSelect(days[nearest(event)])}>
      {scale.ticks.map((tick) => <g key={tick}><line className="tr-grid" x1={plot.left} x2={plot.right} y1={y(tick / scale.top)} y2={y(tick / scale.top)} /><text className="tr-axis" x={plot.left - font * 0.7} y={y(tick / scale.top)} dy=".35em" textAnchor="end">{number(tick)}</text></g>)}
      {ticks.map((tick) => <text key={tick.index} className="tr-axis" x={x(tick.index)} y={height - font * 0.4} textAnchor="middle">{tick.label}</text>)}
      {runs.map((run) => <g key={days[run[0]]}>
        <path className="tr-area" d={`M${x(run[0])},${plot.bottom}L${points(run)}L${x(run[run.length - 1])},${plot.bottom}Z`} />
        <path className="tr-line" d={`M${points(run)}`} style={{ strokeWidth: stroke }} />
        {dot > 0 && run.map((index) => <circle key={index} className="tr-day" cx={x(index)} cy={y(shown[index])} r={dot} />)}
      </g>)}
      {focus >= 0 && <><line className="tr-cursor" x1={x(focus)} x2={x(focus)} y1={plot.top} y2={plot.bottom} /><circle className="tr-dot" cx={x(focus)} cy={y(shown[focus])} r={dot + 2.5} /></>}
    </svg>
    {hover !== null && focus >= 0 && <Tooltip tip={{ x: x(focus) / width, y: Math.max(0.3, y(shown[focus]) / height), label: full.format(dateOf(days[focus])), value: `${number(values[focus])} ${unit}` }} />}
  </div>;
}
