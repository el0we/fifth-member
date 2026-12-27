import { CATEGORIES } from './categories.js';
import { PUZZLES, START } from './puzzles.js';
import { LISTS, puzzleFor, POINTS } from './game.js';

export const KEEP_DAYS = 30; // how long rejected answers are kept
export const TABLES = [
  'CREATE TABLE IF NOT EXISTS plays (day INTEGER, player TEXT, solved INTEGER, wrong INTEGER, hints INTEGER, timeouts INTEGER, passes INTEGER, sort INTEGER, total INTEGER, done INTEGER, PRIMARY KEY (day, player)) WITHOUT ROWID',
  'CREATE TABLE IF NOT EXISTS rejects (day INTEGER, topic TEXT, answer TEXT, n INTEGER, PRIMARY KEY (day, topic, answer)) WITHOUT ROWID',
  'CREATE TABLE IF NOT EXISTS feedback (id INTEGER PRIMARY KEY, day INTEGER, text TEXT)',
];

const whole = (v, max) => Math.min(max, Math.max(0, Math.trunc(Number(v)) || 0));

// Reports can arrive late or out of order, so counts only ever move forward.
export function saveProgress(db, day, player, b) {
  return db.prepare(`INSERT INTO plays VALUES (?,?,?,?,?,?,?,?,?,?) ON CONFLICT DO UPDATE SET
    solved=MAX(solved,excluded.solved), wrong=MAX(wrong,excluded.wrong), hints=MAX(hints,excluded.hints), timeouts=MAX(timeouts,excluded.timeouts),
    passes=MAX(passes,excluded.passes), sort=MIN(sort,excluded.sort), total=CASE WHEN excluded.done>=done THEN excluded.total ELSE total END, done=MAX(done,excluded.done)`)
    .bind(day, player, whole(b.solved, 4), whole(b.wrong, 500), whole(b.hints, 4), whole(b.timeouts, 4), whole(b.passes, 4), whole(b.sort, 100), whole(b.total, 500), b.done === true ? 1 : 0).run();
}

// At most 500 different rejected answers per topic per day.
export function saveReject(db, day, topic, text) {
  const answer = String(text).trim().toLowerCase().replace(/\s+/g, ' ').slice(0, 40);
  return db.prepare(`INSERT INTO rejects SELECT ?1,?2,?3,1 WHERE (SELECT COUNT(*) FROM rejects WHERE day=?1 AND topic=?2)<500
    OR EXISTS (SELECT 1 FROM rejects WHERE day=?1 AND topic=?2 AND answer=?3) ON CONFLICT DO UPDATE SET n=n+1`).bind(day, topic, answer).run();
}

// At most 200 messages a day, stored without the player's ID.
export const saveFeedback = (db, day, text) => db.prepare('INSERT INTO feedback (day, text) SELECT ?1,?2 WHERE (SELECT COUNT(*) FROM feedback WHERE day=?1)<200').bind(day, text).run();

export const cleanUp = (db, now) => db.prepare('DELETE FROM rejects WHERE day<?').bind(now - KEEP_DAYS).run();

export async function report(db, now, day) {
  const back = (gap, span) => db.prepare(`WITH f AS (SELECT player, MIN(day) d FROM plays GROUP BY player)
    SELECT COUNT(*) players, COALESCE(SUM(EXISTS (SELECT 1 FROM plays p WHERE p.day BETWEEN f.d+1 AND f.d+?1 AND p.player=f.player)),0) back FROM f WHERE f.d<=?2`).bind(span, now - gap);
  const [days, people, next, week, quits, picks, rejects, feedback] = (await db.batch([
    db.prepare(`SELECT day, COUNT(*) started, SUM(done) finished, AVG(CASE WHEN done THEN total END) score, AVG(CASE WHEN done THEN wrong END) wrong,
      AVG(CASE WHEN done THEN hints END) hints, SUM(timeouts) timeouts, SUM(passes) passes, SUM(solved) bands FROM plays GROUP BY day ORDER BY day DESC LIMIT 60`),
    db.prepare('SELECT COUNT(DISTINCT player) n FROM plays'),
    back(2, 1), back(8, 7),
    db.prepare('SELECT solved, COUNT(*) n FROM plays WHERE day=? AND done=0 GROUP BY solved').bind(day),
    db.prepare('SELECT grp, answer, n FROM counts WHERE day=? ORDER BY n DESC, answer').bind(day),
    db.prepare('SELECT topic, answer, SUM(n) n FROM rejects WHERE day>=? GROUP BY topic, answer ORDER BY n DESC, answer LIMIT 200').bind(now - KEEP_DAYS),
    db.prepare('SELECT day, text FROM feedback ORDER BY id DESC LIMIT 50'),
  ])).map(r => r.results);
  return {
    today: now, day, start: START, puzzles: PUZZLES.length, repeats: PUZZLES.length + 1,
    days, people: people[0].n, next: next[0], week: week[0],
    quits: Array.from({ length: puzzleFor(day).length + 1 }, (_, s) => quits.find(q => q.solved === s)?.n ?? 0),
    groups: puzzleFor(day).map((g, i) => ({ name: g.name, cards: g.cards, answers: picks.filter(p => p.grp === i).map(p => ({ answer: p.answer, n: p.n, estimate: POINTS[LISTS[g.id].find(e => e.name === p.answer)?.tier] ?? null })) })),
    feedback,
    rejects: rejects.map(r => ({ ...r, topic: CATEGORIES[r.topic]?.name ?? r.topic })),
  };
}
