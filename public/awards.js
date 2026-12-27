// Awards are worked out from a player's finished daily games, so nothing extra has to be stored.
// days: { [puzzle number]: { t: total, o: 100-point fifths, clean, all } }
const list = [
  ...[3, 7, 14, 30, 50, 100, 365].map(n => ({ set: 'Days in a row', mark: n, name: `${n} days in a row`, goal: n, by: 'best' })),
  ...[1, 10, 25, 50, 100].map(n => ({ set: 'One of a kind answers', mark: n, name: n === 1 ? 'Your first one of a kind' : `${n} one of a kind answers`, goal: n, by: 'ones' })),
  { set: 'Great games', mark: '4/4', name: 'Four for Four', about: 'A fifth in every group', by: 'all', goal: 1 },
  { set: 'Great games', mark: '100', name: 'Clean Sort', about: 'No mistakes or hints', by: 'clean', goal: 1 },
  ...[[400, '400 Club', 'Score 400'], [450, '450 Club', 'Score 450'], [500, 'Perfect 500', 'Score 500']].map(([n, name, about]) => ({ set: 'Great games', mark: n, name, about, by: 'top', goal: n })),
];

export function bestStreak(days) {
  let best = 0, run = 0, prev;
  for (const d of Object.keys(days).map(Number).sort((a, b) => a - b)) { run = d === prev + 1 ? run + 1 : 1; prev = d; best = Math.max(best, run); }
  return best;
}
export function awards(days) {
  const all = Object.values(days), have = {
    best: bestStreak(days), ones: all.reduce((n, d) => n + (d.o ?? 0), 0), top: Math.max(0, ...all.map(d => d.t)),
    clean: all.filter(d => d.clean).length, all: all.filter(d => d.all).length,
  };
  return list.map(a => ({ ...a, earned: have[a.by] >= a.goal }));
}
// Awards that this day's game brought.
export function newAwards(days, day) {
  const { [day]: _, ...before } = days, had = awards(before);
  return awards(days).filter((a, i) => a.earned && !had[i].earned);
}
// "2 more days to your 7-day award", from the current streak.
export function nextStreak(days, streak) {
  const a = awards(days).find(a => a.by === 'best' && !a.earned);
  return a && { goal: a.goal, left: a.goal - streak };
}
