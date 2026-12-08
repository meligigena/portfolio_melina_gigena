import test from 'node:test';
import assert from 'node:assert/strict';
import { rankAgents, splitRanking } from '../../src/components/tickets/rankAgents.js';

// Each row: [day since 2016-01-01, agent, rating, days open].
const build = (rows) => ({ count: rows.length, day: rows.map((row) => row[0]), agent: rows.map((row) => row[1]), rating: rows.map((row) => row[2]), open: rows.map((row) => row[3]) });

test('the final place ranks the sum of the three partial places', () => {
  const ranking = rankAgents(build([[0, 0, 5, 1], [1, 0, 4, 2], [2, 1, 5, 4], [3, 2, 1, 9]]), 3, 2016, 0);
  assert.deepEqual(ranking.map(({ total, satisfaction, daysOpen }) => [total, satisfaction, daysOpen]), [[2, 4.5, 1.5], [1, 5, 4], [1, 1, 9]]);
  assert.deepEqual(ranking.map(({ rankTickets, rankSatisfaction, rankDays }) => [rankTickets, rankSatisfaction, rankDays]), [[1, 2, 1], [2, 1, 2], [2, 3, 3]]);
  assert.deepEqual(ranking.map(({ rank }) => rank), [1, 2, 3]);
});

test('only the tickets of the chosen month count', () => {
  const tickets = build([[30, 0, 5, 1], [31, 1, 5, 1], [59, 1, 5, 1], [60, 0, 5, 1]]);
  assert.deepEqual(rankAgents(tickets, 2, 2016, 1).map(({ total }) => total), [0, 2]);
});

test('ties share a place, skip the next one and nobody is left out', () => {
  const ranking = [1, 1, 3, 4, 5, 5, 7].map((rank, agent) => ({ agent, rank }));
  const ids = (agents) => agents.map(({ agent }) => agent);
  const first = splitRanking(ranking, 'first');
  assert.deepEqual(first.podium.map(({ place, agents }) => [place, ids(agents)]), [[1, [0, 1]], [2, []], [3, [2]]]);
  assert.deepEqual(ids(first.rest), [3, 4, 5, 6]);
  const last = splitRanking(ranking, 'last');
  assert.deepEqual(last.podium.map(({ place, agents }) => [place, ids(agents)]), [[7, [6]], [6, []], [5, [4, 5]]]);
  assert.deepEqual(ids(last.rest), [3, 2, 0, 1]);
});
