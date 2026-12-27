// "Save my streak": a copy of a player's results, kept under their random ID. The private link is that ID.
export const SAVES = 'CREATE TABLE IF NOT EXISTS saves (player TEXT PRIMARY KEY, data TEXT, updated INTEGER) WITHOUT ROWID';

const whole = (v, max) => Number.isInteger(v) && v >= 0 && v <= max;
// days: { [puzzle]: [total, one-of-a-kind answers or null, marks] }. marks: 1 clean sort, 2 a fifth in every group.
export function clean(b, now) {
  const days = {};
  for (const [d, v] of Object.entries(b?.days ?? {})) {
    if (/^[1-9]\d{0,5}$/.test(d) && d <= now && Array.isArray(v) && whole(v[0], 500) && (v[1] === null || whole(v[1], 4)) && whole(v[2], 3)) days[d] = v.slice(0, 3);
  }
  const g = b?.game, ok = g?.phase === 'end' && whole(g.day, now) && ['cards', 'solved', 'tried'].every(k => Array.isArray(g[k])) && JSON.stringify(g).length < 12000;
  return { days, game: ok ? g : null };
}
// The first result saved for a day stays.
export const merge = (old, add) => ({ days: { ...add.days, ...old.days }, game: (add.game?.day ?? 0) > (old.game?.day ?? 0) ? add.game : old.game });

export async function loadSave(db, player) {
  const row = await db.prepare('SELECT data FROM saves WHERE player=?').bind(player).first();
  return row ? JSON.parse(row.data) : null;
}
export async function putSave(db, player, b, now) {
  const data = merge(await loadSave(db, player) ?? { days: {}, game: null }, clean(b, now));
  await db.prepare('INSERT INTO saves VALUES (?1,?2,?3) ON CONFLICT DO UPDATE SET data=?2, updated=?3').bind(player, JSON.stringify(data), now).run();
  return data;
}
