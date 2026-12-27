// The test version at /try: sorting has no clock, then three fast questions, each with a secret twist.
// It has its own puzzles and saves nothing, so it can't affect the live game.
import { TRIALS } from './puzzles.js';
import { norm, puzzleFor, cardsFor, matchGroup, judge, score } from './game.js';
import { twistsFor, clue } from './twist.js';

// Returns the reply, or null if there is no such thing.
export function trial(path, b) {
  const n = b?.puzzle;
  if (!Number.isInteger(n) || n < 1 || n > TRIALS.length) return null;
  const day = -n, groups = puzzleFor(day), reveal = i => ({ group: i, name: groups[i].name, cards: groups[i].cards });
  if (path === 'puzzle') return { puzzle: n, of: TRIALS.length, cards: cardsFor(day) };
  if (path === 'check') {
    const i = Array.isArray(b.cards) ? matchGroup(day, b.cards) : -1;
    return i < 0 ? { ok: false } : { ok: true, ...reveal(i) };
  }
  if (path === 'hint') {
    const i = groups.findIndex((_, g) => !(Array.isArray(b.solved) && b.solved.includes(g)));
    return i < 0 ? null : reveal(i);
  }
  if (path === 'recap') return twistsFor(day).map(t => ({ twist: t.text, count: t.answers.length, rare: [...t.answers].sort((x, y) => y.tier - x.tier).slice(0, 3).map(e => e.name) }));
  if (!groups[b.group]) return null;
  const twist = twistsFor(day)[b.group];
  if (path === 'twist') return { twist: twist.text };
  if (path === 'clue') return { clue: clue(day, b.group) };
  if (path === 'fifth') {
    const pick = judge(day, b.group, b.answer ?? '');
    if (pick.error) return { ok: false, message: pick.error.replace('today’s', 'the') };
    if (!twist.fits(norm(pick.name))) return { ok: false, message: `${pick.name} ${twist.miss}. Try another.` };
    return { ok: true, name: pick.name, ...score(pick.tier) };
  }
  return null;
}
