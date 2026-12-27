// The test version at /try: sorting has no clock, then three fast questions, each with a secret twist.
// Players name as many as they can, then pick the one they think is rarest. Only that one scores.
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
  // A valid name for this question, or why not.
  const read = text => {
    const pick = judge(day, b.group, text ?? '');
    if (pick.error) return { message: pick.error.replace('today’s', 'the') };
    return twist.fits(norm(pick.name)) ? { pick } : { message: `${pick.name} ${twist.miss}. Try another.` };
  };
  const names = Array.isArray(b.names) ? b.names.slice(0, 60) : [];
  if (path === 'clue') return { clue: clue(day, b.group, names) };
  // No points here, so players have to judge for themselves which is the rarest.
  if (path === 'name') {
    const { pick, message } = read(b.answer);
    if (!pick) return { ok: false, message };
    return names.includes(pick.name) ? { ok: false, message: `You already have ${pick.name}.` } : { ok: true, name: pick.name };
  }
  // The player's choice is final: show what every name was worth.
  if (path === 'choose') {
    const list = names.flatMap(n => { const { pick } = read(n); return pick?.name === n ? [{ name: n, ...score(pick.tier) }] : []; });
    const pick = list.find(x => x.name === b.choice);
    return pick ? { pick, others: list.filter(x => x !== pick).sort((x, y) => y.points - x.points) } : null;
  }
  return null;
}
