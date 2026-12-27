// The secret condition on a fifth, such as "with an O in the name". The same for everyone.
import { CATEGORIES } from './categories.js';
import { LISTS, norm, puzzleFor, cardsFor } from './game.js';

const AN = 'aefhilmnorsx';
const a = l => `${AN.includes(l) ? 'an' : 'a'} ${l.toUpperCase()}`;
const letters = [...'abcdefghijklmnopqrstuvwxyz'];
const TWISTS = [
  ...letters.map(l => ({ kind: 'has', text: `with ${a(l)} in the name`, miss: `has no ${l.toUpperCase()}`, fits: k => k.includes(l) })),
  ...[...'aeiorsnt'].map(l => ({ kind: 'without', text: `with no ${l.toUpperCase()} in the name`, miss: `has ${a(l)}`, fits: k => !k.includes(l) })),
  ...letters.map(l => ({ kind: 'ends', text: `ending in ${l.toUpperCase()}`, miss: `doesn’t end in ${l.toUpperCase()}`, fits: k => k.endsWith(l) })),
  ...['ag', 'ah', 'al', 'hp', 'mz', 'nz', 'sz'].map(([x, y]) => ({ kind: 'starts', text: `starting with ${x.toUpperCase()} to ${y.toUpperCase()}`, miss: `doesn’t start with ${x.toUpperCase()} to ${y.toUpperCase()}`, fits: k => k[0] >= x && k[0] <= y })),
];
const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822507); return (h ^ h >>> 13) >>> 0; };

// Every answer still open for a group: { name, tier }.
const openFor = (day, group) => {
  const board = new Set(cardsFor(day).map(norm)), seen = new Set();
  return LISTS[puzzleFor(day)[group].id].filter(e => !board.has(norm(e.name)) && !seen.has(e.name) && seen.add(e.name));
};

// Fair: enough answers, some of them well known and at least one rare, but fewer than 60% of the list.
export function fair(open, t) {
  const m = open.filter(e => t.fits(norm(e.name)));
  return m.length >= 5 && m.length <= open.length * 0.6 && m.filter(e => e.tier < 2).length >= 2 && m.some(e => e.tier > 2);
}

export function twistsFor(day) {
  const kinds = new Set();
  return puzzleFor(day).map((g, i) => {
    const open = openFor(day, i), order = TWISTS.map(t => [hash(`${day}/${g.id}/${t.text}`), t]).sort((x, y) => x[0] - y[0]).map(x => x[1]).filter(t => fair(open, t));
    const t = order.find(t => !kinds.has(t.kind)) ?? order[0];
    if (!t) throw new Error(`No fair twist for ${CATEGORIES[g.id].name}`);
    kinds.add(t.kind);
    return { ...t, answers: open.filter(e => t.fits(norm(e.name))) };
  });
}
