// The test version at /try: four groups. Matching a group starts a 30-second clock to name one rare fifth.
// It has its own puzzles and saves only refused answers (see index.js), so it can't affect the live game.
// With twist: true, each fifth also has a condition that is revealed when its clock starts.
import { TRIALS } from './puzzles.js';
import { norm, puzzleFor, cardsFor, matchGroup, judge, score } from './game.js';
import { twistsFor, openFor, clue } from './twist.js';

// Returns the reply, or null if there is no such thing.
export function trial(path, b) {
  const n = b?.puzzle, twisted = b?.twist === true;
  if (!Number.isInteger(n) || n < 1 || n > TRIALS.length) return null;
  const day = -n, groups = puzzleFor(day), twists = twisted ? twistsFor(day) : [];
  const reveal = i => ({ group: i, name: groups[i].name, cards: groups[i].cards, twist: twists[i]?.text });
  if (path === 'puzzle') return { puzzle: n, of: TRIALS.length, cards: cardsFor(day) };
  if (path === 'check') {
    const i = Array.isArray(b.cards) ? matchGroup(day, b.cards) : -1;
    return i < 0 ? { ok: false } : { ok: true, ...reveal(i) };
  }
  if (path === 'hint') {
    const i = groups.findIndex((_, g) => !(Array.isArray(b.solved) && b.solved.includes(g)));
    return i < 0 ? null : reveal(i);
  }
  if (path === 'recap') return groups.map((_, i) => ({ rare: [...(twists[i]?.answers ?? openFor(day, i))].sort((x, y) => y.tier - x.tier).slice(0, 3).map(e => e.name) }));
  if (!groups[b.group]) return null;
  if (path === 'clue') return { clue: clue(day, b.group, twisted) };
  if (path === 'fifth') {
    const pick = judge(day, b.group, b.answer ?? '', b.late === true), t = twists[b.group];
    if (pick.error) return { ok: false, message: pick.error.replace('today’s', 'the'), maybe: pick.maybe, refused: pick.rejected ? groups[b.group].id : undefined };
    if (t && !t.fits(norm(pick.name))) return { ok: false, message: `${pick.name} ${t.miss}. Try another.` };
    return { ok: true, name: pick.name, ...score(pick.tier) };
  }
  return null;
}
