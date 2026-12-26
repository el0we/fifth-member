import { today, puzzleFor, cardsFor, matchGroup, judge, score, rareAnswers } from './game.js';
import { TABLES, saveProgress, saveReject, cleanUp, report } from './stats.js';
import { allowed } from './access.js';

const json = (data, status = 200) => Response.json(data, { status, headers: { 'cache-control': 'no-store' } });
const fail = (error, status = 400) => json({ error }, status);

let ready; // create the tables once per running copy of the Worker
const setup = db => ready ??= db.batch([
  db.prepare('CREATE TABLE IF NOT EXISTS picks (day INTEGER, grp INTEGER, player TEXT, answer TEXT, tier INTEGER, points INTEGER, PRIMARY KEY (day, grp, player)) WITHOUT ROWID'),
  db.prepare('CREATE TABLE IF NOT EXISTS counts (day INTEGER, grp INTEGER, answer TEXT, n INTEGER, PRIMARY KEY (day, grp, answer)) WITHOUT ROWID'),
  ...TABLES.map(t => db.prepare(t)),
]).catch(e => { ready = undefined; throw e; });

// A player's first valid answer is the one that counts.
async function record(db, day, group, player, pick) {
  await setup(db);
  const mine = () => db.prepare('SELECT answer AS name, tier, points FROM picks WHERE day=? AND grp=? AND player=?').bind(day, group, player).first();
  const before = await mine();
  if (before) return before;
  const c = await db.prepare('SELECT COALESCE(SUM(n),0) AS total, COALESCE(SUM(CASE WHEN answer=? THEN n END),0) AS same FROM counts WHERE day=? AND grp=?').bind(pick.name, day, group).first();
  const s = score(pick.tier, c.same, c.total);
  const [put] = await db.batch([
    db.prepare('INSERT OR IGNORE INTO picks VALUES (?,?,?,?,?,?)').bind(day, group, player, pick.name, s.tier, s.points),
    db.prepare('INSERT INTO counts SELECT ?,?,?,1 WHERE changes()>0 ON CONFLICT DO UPDATE SET n=n+1').bind(day, group, pick.name),
  ]);
  return put.meta.changes ? { name: pick.name, ...s } : mine();
}

// Statistics never hold up or break the game.
const quietly = (env, ctx, work) => ctx.waitUntil(setup(env.DB).then(work).catch(e => console.error('Statistics not saved:', e)));
const isPlayer = p => typeof p === 'string' && /^[\w-]{8,64}$/.test(p);

async function stats(request, env, params) {
  if (!await allowed(request, env)) return fail('Sign in to see this.', 403);
  await setup(env.DB);
  const now = today(), day = Number(params.get('day') ?? now);
  return Number.isInteger(day) && day >= 1 && day <= now ? json(await report(env.DB, now, day)) : fail('No such day');
}

async function api(request, env, ctx, path) {
  const now = today();
  if (request.method === 'GET' && path === 'puzzle') return json({ day: now, cards: cardsFor(now) });
  if (request.method !== 'POST') return fail('Not found', 404);
  let b;
  try { b = await request.json(); } catch { return fail('Bad request'); }
  const day = b?.day;
  // Yesterday still works, so nobody is cut off at midnight. Later days stay secret.
  if (day !== now && day !== now - 1 || day < 1) return fail('This puzzle has ended. Reload for today’s.', 410);
  const groups = puzzleFor(day);
  const reveal = i => ({ group: i, name: groups[i].name, cards: groups[i].cards });

  if (path === 'check') {
    if (!Array.isArray(b.cards)) return fail('Bad request');
    const i = matchGroup(day, b.cards);
    return json(i < 0 ? { ok: false } : { ok: true, ...reveal(i) });
  }
  if (path === 'hint') {
    const solved = Array.isArray(b.solved) ? b.solved : [];
    const i = groups.findIndex((_, g) => !solved.includes(g));
    return i < 0 ? fail('Nothing left to show') : json(reveal(i));
  }
  if (path === 'progress') {
    if (!isPlayer(b.player)) return fail('Bad request');
    quietly(env, ctx, () => saveProgress(env.DB, day, b.player, b));
    return json({ ok: true });
  }
  if (path === 'recap') return json(groups.map((g, i) => ({ name: g.name, rare: rareAnswers(day, i) })));
  if (path === 'fifth') {
    if (!groups[b.group] || !isPlayer(b.player)) return fail('Bad request');
    const pick = judge(day, b.group, b.answer ?? '');
    if (pick.error) {
      if (pick.rejected) quietly(env, ctx, () => saveReject(env.DB, day, groups[b.group].id, b.answer));
      return json({ ok: false, message: pick.error });
    }
    try {
      return json({ ok: true, ...await record(env.DB, day, b.group, b.player, pick) });
    } catch (e) {
      console.error('Database problem, used the estimated score:', e);
      return json({ ok: true, name: pick.name, ...score(pick.tier) });
    }
  }
  return fail('Not found', 404);
}

export default {
  async fetch(request, env, ctx) {
    const { pathname, searchParams } = new URL(request.url);
    if (pathname === '/stats/data') return stats(request, env, searchParams);
    return pathname.startsWith('/api/') ? api(request, env, ctx, pathname.slice(5)) : new Response('Not found', { status: 404 });
  },
  // Once a day, delete old rejected answers.
  async scheduled(event, env) {
    await setup(env.DB);
    await cleanUp(env.DB, today());
  },
};
