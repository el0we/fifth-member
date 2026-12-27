import { CATEGORIES } from './categories.js';
import { PUZZLES, THREES, TRIALS, START, TIME_ZONE } from './puzzles.js';

export const POINTS = [10, 30, 50, 75, 100];
// Real player data takes over from the estimated tiers once a group has this many answers.
export const MIN_ANSWERS = 30;

export const norm = s => String(s).normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g, '');

// key -> { key, name, tier } for every category
export const LISTS = Object.fromEntries(Object.entries(CATEGORIES).map(([id, c]) => [id,
  c.tiers.flatMap((line, tier) => line.split('|').flatMap(entry => {
    const forms = entry.split('=');
    return forms.map(f => ({ key: norm(f), name: forms[0], tier }));
  }))]));

export function today(now = new Date()) {
  const date = new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE }).format(now);
  return Math.round((Date.parse(date) - Date.parse(START)) / 864e5) + 1;
}

export function puzzleFor(day) {
  const p = day < 0 ? TRIALS[-day - 1] : PUZZLES[day <= PUZZLES.length ? day - 1 : THREES + (day - 1 - PUZZLES.length) % (PUZZLES.length - THREES)];
  return Object.entries(p).map(([id, cards]) => ({ id, name: CATEGORIES[id].name, cards }));
}

// The same order for everyone, without giving the groups away.
export function cardsFor(day) {
  let seed = day * 2654435761 >>> 0;
  const rand = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const a = puzzleFor(day).flatMap(g => g.cards);
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

export function matchGroup(day, names) {
  const want = new Set(names);
  return want.size === 4 ? puzzleFor(day).findIndex(g => g.cards.every(c => want.has(c))) : -1;
}

function distance(a, b) {
  let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const q = [i];
    for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1]));
    p = q;
  }
  return p[b.length];
}

// Returns { name, tier } or { error }.
export function judge(day, group, text) {
  text = String(text).trim().slice(0, 60);
  const extra = CATEGORIES[puzzleFor(day)[group].id].drop;
  if (extra) text = text.replace(extra, '');
  const key = norm(text);
  if (!key) return { error: 'Type an answer first.' };
  const { id } = puzzleFor(day)[group], list = LISTS[id];
  const board = new Set(cardsFor(day).map(norm));
  const accept = e => board.has(norm(e.name)) ? { error: 'That one is already in today’s puzzle.' } : { name: e.name, tier: e.tier };

  const exact = list.find(e => e.key === key);
  if (exact) return accept(exact);
  if (CATEGORIES[id].lastName && /\s/.test(text)) {
    const words = text.split(/\s+/);
    for (let i = 1; i < words.length; i++) {
      const hit = list.find(e => e.key === norm(words.slice(i).join(' ')));
      if (hit) return accept(hit);
    }
  }
  const limit = key.length >= 8 ? 2 : key.length >= 5 ? 1 : 0;
  let best = limit, hits = [];
  if (limit) for (const e of list) {
    const d = distance(key, e.key);
    if (d < best) { best = d; hits = [e]; } else if (d === best) hits.push(e);
  }
  const names = new Set(hits.map(e => e.name));
  if (names.size === 1) return accept(hits[0]);
  return { error: names.size ? 'Close. Check the spelling.' : 'Not on our list. Try another.', rejected: true };
}

// same = earlier players who gave this answer, total = all earlier answers for the group.
export function score(tier, same = 0, total = 0) {
  if (total < MIN_ANSWERS) return { points: POINTS[tier], tier };
  const share = same / total;
  const t = share >= .2 ? 0 : share >= .1 ? 1 : share >= .04 ? 2 : share >= .01 ? 3 : 4;
  return { points: POINTS[t], tier: t };
}

export function rareAnswers(day, group, n = 3) {
  const board = new Set(cardsFor(day));
  const all = CATEGORIES[puzzleFor(day)[group].id].tiers.at(-1).split('|').map(e => e.split('=')[0]).filter(x => !board.has(x));
  return Array.from({ length: Math.min(n, all.length) }, (_, i) => all[(day * 7 + i * Math.ceil(all.length / n)) % all.length]).filter((x, i, a) => a.indexOf(x) === i);
}
