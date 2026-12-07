import dataURL from '../../assets/projects/tickets/tickets.bin?url';

export const DAYS = 1827; // 2016-01-01 to 2020-12-31
export const AGENTS = 50;
const START = Date.UTC(2016, 0, 1);
export const dateOf = (day) => new Date(START + day * 86400000);
export const yearOf = Uint16Array.from({ length: DAYS }, (_, day) => dateOf(day).getUTCFullYear());
export const monthOf = Uint8Array.from({ length: DAYS }, (_, day) => dateOf(day).getUTCMonth());

// Same buckets as the report's "Días Abierto Grupo": 0-1, 2-5, 6-9 and +10 days.
export const dayGroup = (days) => days <= 1 ? 0 : days <= 5 ? 1 : days <= 9 ? 2 : 3;

// Format written by scripts/build-tickets-data.py.
export function decode(buffer) {
  const perDay = new DataView(buffer, 0, DAYS * 2);
  const bytes = new Uint8Array(buffer, DAYS * 2);
  const count = bytes.length / 2;
  const tickets = { count, day: new Uint16Array(count), agent: new Uint8Array(count), category: new Uint8Array(count), open: new Uint8Array(count), rating: new Uint8Array(count) };
  let index = 0;
  for (let day = 0; day < DAYS; day++) {
    for (let left = perDay.getUint16(day * 2, true); left > 0; left--, index++) {
      tickets.day[index] = day;
      tickets.agent[index] = bytes[index * 2] >> 2;
      tickets.category[index] = bytes[index * 2] & 3;
      tickets.open[index] = bytes[index * 2 + 1] >> 3;
      tickets.rating[index] = bytes[index * 2 + 1] & 7;
    }
  }
  return tickets;
}

export async function loadTickets(signal) {
  const response = await fetch(dataURL, { signal });
  if (!response.ok) throw new Error(`Tickets: HTTP ${response.status}`);
  return decode(await response.arrayBuffer());
}

// Slicers: { year, month, agents, ratings }; null or an empty list means "all".
// selection: the mark clicked on a chart ({ chart, value }), which filters the other charts.
export function summarize(tickets, { year, month, agents, ratings }, selection) {
  const result = { total: 0, positive: 0, ratingSum: 0, openSum: 0, agents: 0, date: new Array(DAYS).fill(0), category: [0, 0, 0, 0], group: [0, 0, 0, 0], satisfaction: [0, 0, 0, 0, 0] };
  const agentOn = new Uint8Array(AGENTS).fill(agents.length ? 0 : 1);
  agents.forEach((agent) => { agentOn[agent] = 1; });
  const ratingOn = new Uint8Array(6).fill(ratings.length ? 0 : 1);
  ratings.forEach((rating) => { ratingOn[rating] = 1; });
  const seen = new Uint8Array(AGENTS);
  for (let i = 0; i < tickets.count; i++) {
    const day = tickets.day[i];
    const rating = tickets.rating[i];
    if (!agentOn[tickets.agent[i]] || !ratingOn[rating]) continue;
    if ((year !== null && yearOf[day] !== year) || (month !== null && monthOf[day] !== month)) continue;
    const category = tickets.category[i];
    const group = dayGroup(tickets.open[i]);
    const satisfaction = 5 - rating; // 0 = Excelente (5 stars) … 4 = Decepcionante (1 star)
    if (selection) {
      const mark = { date: day, category, group, satisfaction }[selection.chart];
      if (mark !== selection.value) continue;
    }
    result.total++;
    if (rating >= 4) result.positive++;
    result.ratingSum += rating;
    result.openSum += tickets.open[i];
    if (!seen[tickets.agent[i]]) { seen[tickets.agent[i]] = 1; result.agents++; }
    result.date[day]++;
    result.category[category]++;
    result.group[group]++;
    result.satisfaction[satisfaction]++;
  }
  return result;
}
