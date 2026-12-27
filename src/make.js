// Puzzle building and checking, shared by the tests and the puzzle maker page.
import { norm } from './game.js';

// Topic { name, tiers: ['A|B=Bee', ...] } -> [{ name, keys, tier }]
export const entries = topic => topic.tiers.flatMap((line, tier) => line.split('|').map(s => s.trim()).filter(Boolean)
  .map(s => { const f = s.split('=').map(x => x.trim()); return { name: f[0], keys: f.map(norm), tier }; }));

// How many ways the cards split into the topics, four each.
export function solutions(topics, groups) {
  const keys = topics.map(t => new Set(entries(t).flatMap(e => e.keys)));
  const fits = groups.flat().map(c => keys.flatMap((k, i) => k.has(norm(c)) ? [i] : [])).sort((a, b) => a.length - b.length);
  const room = groups.map(() => 4);
  const count = k => k === fits.length ? 1 : fits[k].reduce((n, i) => {
    if (!room[i]) return n;
    room[i]--; const r = count(k + 1); room[i]++; return n + r;
  }, 0);
  return count(0);
}

// Cards that also fit another topic in the puzzle.
export const decoys = (topics, groups) => groups.flatMap((g, i) => g.flatMap(c => topics.flatMap((t, j) =>
  j !== i && entries(t).some(e => e.keys.includes(norm(c))) ? [{ card: c, topic: t.name }] : [])));

export function problems(topics, groups) {
  const out = [], cards = groups.flat();
  if (new Set(topics.map(t => t.name)).size < groups.length) out.push('Pick a different topic for each group.');
  if (cards.length !== groups.length * 4 || new Set(cards.map(norm)).size < cards.length) out.push('Every card has to be different.');
  if (out.length) return out;
  const n = solutions(topics, groups);
  if (n !== 1) out.push(`This can be solved ${n} ways. Change a card.`);
  topics.forEach(t => { const left = entries(t).filter(e => !cards.some(c => norm(c) === norm(e.name))).length; if (left < 8) out.push(`${t.name} has only ${left} possible fifths left.`); });
  return out;
}

const pick = a => a[Math.floor(Math.random() * a.length)];
const mix = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);

// library: { id: topic }. want: one id per group, '' for any. Tries many combinations and keeps the trickiest valid one.
export function generate(library, want = ['', '', '', ''], tries = 250) {
  const cache = Object.fromEntries(Object.entries(library).map(([id, t]) => [id, entries(t)]));
  let best = null;
  for (let n = 0; n < tries; n++) {
    const ids = [...want];
    for (let i = 0; i < ids.length; i++) if (!ids[i]) ids[i] = pick(Object.keys(library).filter(id => !ids.includes(id)));
    if (new Set(ids).size < ids.length || ids.some(i => !i)) continue;
    const topics = ids.map(id => library[id]), used = new Set();
    const groups = ids.map((id, i) => {
      const others = new Set(ids.flatMap((o, j) => j === i ? [] : cache[o].flatMap(e => e.keys)));
      // Cards come from the more familiar tiers, so the rare names stay available as fifths.
      const pool = mix(cache[id].filter(e => e.tier < 4 && !used.has(norm(e.name))));
      const shared = pool.filter(e => e.keys.some(k => others.has(k))).slice(0, Math.floor(Math.random() * 4));
      const four = [...shared, ...pool.filter(e => !shared.includes(e))].slice(0, 4).map(e => e.name);
      four.forEach(c => used.add(norm(c)));
      return mix(four);
    });
    if (groups.some(g => g.length < 4) || problems(topics, groups).length) continue;
    const value = Math.min(decoys(topics, groups).length, 5) + Math.random();
    if (!best || value > best.value) best = { ids, groups, value };
  }
  return best && { ids: best.ids, groups: best.groups };
}
