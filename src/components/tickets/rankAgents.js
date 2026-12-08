const START = Date.UTC(2016, 0, 1); // First day in tickets.bin
const dayNumber = (year, month) => (Date.UTC(year, month, 1) - START) / 86400000;

// DAX's RANKX: ties share a place and the next one is skipped (1, 2, 2, 4).
const rankIn = (values, value, order) => 1 + values.filter((other) => order === 'asc' ? other < value : other > value).length;

// The report's measures for one month. "Rank Final" ranks the sum of the three partial ranks,
// always among all the agents, whatever the slicers show.
export function rankAgents(tickets, agentCount, year, month) {
  const from = dayNumber(year, month);
  const to = dayNumber(year, month + 1);
  const sums = Array.from({ length: agentCount }, (_, agent) => ({ agent, total: 0, rating: 0, open: 0 }));
  for (let i = 0; i < tickets.count; i++) {
    if (tickets.day[i] < from || tickets.day[i] >= to) continue;
    const sum = sums[tickets.agent[i]];
    sum.total++;
    sum.rating += tickets.rating[i];
    sum.open += tickets.open[i];
  }
  const agents = sums.map(({ agent, total, rating, open }) => ({ agent, total, satisfaction: total ? rating / total : 0, daysOpen: total ? open / total : 0 }));
  const column = (key) => agents.map((item) => item[key]);
  const [totals, satisfactions, daysOpen] = [column('total'), column('satisfaction'), column('daysOpen')];
  const ranked = agents.map((item) => {
    const rankTickets = rankIn(totals, item.total, 'desc');
    const rankSatisfaction = rankIn(satisfactions, item.satisfaction, 'desc');
    const rankDays = rankIn(daysOpen, item.daysOpen, 'asc');
    return { ...item, rankTickets, rankSatisfaction, rankDays, rankTotal: rankTickets + rankSatisfaction + rankDays };
  });
  const rankTotals = ranked.map((item) => item.rankTotal);
  return ranked.map((item) => ({ ...item, rank: rankIn(rankTotals, item.rankTotal, 'asc') }));
}

// "Primeros lugares" shows places 1 to 3 and lists the rest; "Últimos lugares" starts from place 50.
export function splitRanking(ranking, order) {
  const last = ranking.length;
  const places = order === 'first' ? [1, 2, 3] : [last, last - 1, last - 2];
  const rest = ranking.filter(({ rank }) => order === 'first' ? rank > 3 : rank < last - 2);
  // Agents come in alphabetical order, and the sort keeps it for those who tie.
  return {
    podium: places.map((place) => ({ place, agents: ranking.filter(({ rank }) => rank === place) })),
    rest: rest.sort((a, b) => order === 'first' ? a.rank - b.rank : b.rank - a.rank),
  };
}
