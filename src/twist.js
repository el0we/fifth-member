// The secret condition on a fifth, such as "with an O in the name". The same for everyone.
import { CATEGORIES } from './categories.js';
import { LISTS, norm, puzzleFor, cardsFor } from './game.js';

const AN = 'aefhilmnorsx';
const a = l => `${AN.includes(l) ? 'an' : 'a'} ${l.toUpperCase()}`;
const letters = [...'abcdefghijklmnopqrstuvwxyz'];
const TWISTS = [
  ...letters.map(l => ({ kind: 'has', text: `with ${a(l)} in the name`, miss: `has no ${l.toUpperCase()}`, fits: k => k.includes(l) })),
  ...[...'aeiorsnt'].map(l => ({ kind: 'without', text: `with no ${l.toUpperCase()} in the name`, miss: `has ${a(l)}`, fits: k => !k.includes(l) })),
  ...['al', 'am', 'ap', 'cp', 'ds', 'hz', 'mz', 'nz'].map(([x, y]) => ({ kind: 'starts', text: `starting with ${x.toUpperCase()} to ${y.toUpperCase()}`, miss: `doesn’t start with ${x.toUpperCase()} to ${y.toUpperCase()}`, fits: k => k[0] >= x && k[0] <= y })),
];
const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822507); return (h ^ h >>> 13) >>> 0; };

// Every answer still open for a group: { name, tier }.
const openFor = (day, group) => {
  const board = new Set(cardsFor(day).map(norm)), seen = new Set();
  return LISTS[puzzleFor(day)[group].id].filter(e => !board.has(norm(e.name)) && !seen.has(e.name) && seen.add(e.name));
};

// Loose on purpose: about half the list or more still fits, so it stays a wide-open question.
export function fair(open, t) {
  const m = open.filter(e => t.fits(norm(e.name)));
  return m.length >= open.length * 0.45 && m.length <= open.length * 0.75 && m.filter(e => e.tier < 2).length >= 4 && m.filter(e => e.tier > 2).length >= 2;
}

export function twistsFor(day) {
  const kinds = new Set(), used = new Set();
  return puzzleFor(day).map((g, i) => {
    const open = openFor(day, i), order = TWISTS.map(t => [hash(`${day}/${g.id}/${t.text}`), t]).sort((x, y) => x[0] - y[0]).map(x => x[1]).filter(t => fair(open, t));
    const t = order.find(t => !kinds.has(t.kind)) ?? order.find(t => !used.has(t.text)) ?? order[0];
    if (!t) throw new Error(`No fair twist for ${CATEGORIES[g.id].name}`);
    kinds.add(t.kind); used.add(t.text);
    return { ...t, answers: open.filter(e => t.fits(norm(e.name))) };
  });
}

// A nudge toward one well-known answer: "Co_____". It scores low by itself, so a hint needs no penalty.
export function clue(day, group, taken = []) {
  const all = twistsFor(day)[group].answers, left = all.filter(e => !taken.includes(e.name)), answers = left.length ? left : all, easy = Math.min(...answers.map(e => e.tier)), pool = answers.filter(e => e.tier === easy);
  const name = pool[hash(`${day}/${group}/clue`) % pool.length].name, show = norm(name).length > 4 ? 2 : 1;
  let n = 0;
  return name.replace(/[\p{L}\p{N}]/gu, c => n++ < show ? c : '_');
}
