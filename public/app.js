const TIER = ['Everyone says it', 'Well known', 'Nicely done', 'Rare', 'One of a kind'];
const SIZE = { 0: 150, 10: 150, 30: 190, 50: 240, 75: 310, 100: 430 }, SMALL = { 0: 46, 10: 46, 30: 54, 50: 62, 75: 74, 100: 86 }; // rarer answers get bigger circles
const SECONDS = 30, GROUPS = 3, MAX = 100 + 100 * GROUPS;
const $ = id => document.getElementById(id), slots = [...document.querySelectorAll('.slot')];

// Saved on this device only. The game still works if storage is blocked.
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
// Players who came from the old address bring their streak and today's game with them.
if (location.hash.startsWith('#m=')) {
  try {
    const m = JSON.parse(decodeURIComponent(location.hash.slice(3)));
    if (new URL(document.referrer).hostname === 'fifthmember.elowe.co' && !Object.keys(load('history', {})).length && !load('game', null)?.began) {
      if (/^[\w-]{8,64}$/.test(m.player)) save('player', m.player);
      if (Object.entries(m.history ?? {}).every(([d, n]) => d > 0 && Number.isFinite(n))) save('history', m.history ?? {});
      if (m.game?.day && ['cards', 'sel', 'solved', 'tried'].every(k => Array.isArray(m.game[k]))) save('game', m.game);
      if (m.seen) save('seen', 1);
    }
  } catch {}
  history.replaceState(null, '', location.pathname);
}
const player = load('player', null) ?? crypto.randomUUID();
save('player', player);

const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
async function api(path, body) {
  const r = await fetch('/api/' + path, body && { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ day: S.day, ...body }) });
  const data = await r.json();
  if (!r.ok) throw new Error(data.error);
  return data;
}
const problem = e => e instanceof TypeError || e instanceof SyntaxError ? 'Couldn’t connect. Try again.' : e.message;

// solved: [{ group, name, cards, pick: { name, tier, points } | null }]
let S, timer, busy = false, guide = false; // guide: the how-to is showing
const last = () => S.solved.at(-1);
const fifths = () => S.solved.reduce((n, g) => n + (g.pick?.points ?? 0), 0);
const total = () => S.sort + fifths();
const open = () => S.cards.filter(c => !S.solved.some(g => g.cards.includes(c)));

// Anonymous progress for the private stats page. If it fails, the game carries on.
function report() {
  const done = S.solved.length === GROUPS && (S.phase === 'res' || S.phase === 'end');
  fetch('/api/progress', { method: 'POST', keepalive: true, headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ day: S.day, player, solved: S.solved.length, ...S.n, sort: S.sort, total: total(), done }) }).catch(() => {});
}

function streak() {
  const h = load('history', {});
  let d = S.day, n = 0;
  while (h[d] !== undefined) { n++; d--; }
  return n;
}

function draw() {
  save('game', S);
  const ph = S.phase, view = guide ? 'guide' : ph, g = last(), pick = g?.pick;
  document.body.dataset.view = view;
  for (const v of ['guide', 'board', 'ask', 'res', 'end']) $(v).hidden = v !== view;
  $('help').hidden = ph === 'ask' || ph === 'res' || guide;
  $('score').textContent = guide ? '' : ph === 'end' ? `Puzzle ${S.day}` : `${fifths()} points`;
  if (view === 'board') {
    slots.forEach((el, i) => {
      const t = S.sel[i];
      el.textContent = t ?? ''; el.classList.toggle('on', !!t); el.disabled = !t;
      el.setAttribute('aria-label', t ? `Take back ${t}` : 'Empty spot');
    });
    $('cards').innerHTML = open().map(c => `<button data-t="${esc(c)}" aria-pressed="${S.sel.includes(c)}">${esc(c)}</button>`).join('');
    $('say').textContent = S.say || (S.solved.length || S.sel.length || S.sort < 100 ? `Sorting score: ${S.sort}` : 'Pick four that belong together.');
    $('submit').disabled = S.sel.length !== 4; $('clear').disabled = !S.sel.length;
    $('done').innerHTML = S.solved.map(g => `<p><b>${esc(g.name)}</b>: ${esc(g.cards.join(', '))}${g.pick ? ` and <b>${esc(g.pick.name)}</b>, ${esc(g.pick.points)} points` : ''}</p>`).join('');
  } else if (view === 'ask') {
    $('cat').textContent = g.name; $('names').textContent = g.cards.join(', ');
  } else if (view === 'res') {
    const n = pick?.points ?? 0;
    $('hit').style.setProperty('--d', SIZE[n] + 'px'); $('hit').className = n ? '' : 'none';
    $('pts').textContent = n; $('what').textContent = pick?.name ?? ''; $('tier').textContent = pick ? TIER[pick.tier] : 'No fifth this time';
  } else if (view === 'end') {
    const n = streak();
    $('total').textContent = total();
    $('split').textContent = `out of ${MAX}, with ${S.sort} for sorting`;
    $('streak').textContent = `${n > 1 ? `You’re on a ${n}-day streak. ` : ''}A new puzzle starts at midnight Mountain Time.`;
    $('sum').innerHTML = inOrder().map(g => {
      const p = g.pick?.points ?? 0, rare = (S.recap?.[g.group]?.rare ?? []).filter(x => x !== g.pick?.name).slice(0, 2);
      return `<div><i class="${p ? '' : 'none'}" style="--d:${SMALL[p] ?? 46}px">${esc(p)}</i><div><b>${esc(g.pick?.name ?? 'No fifth')}</b><p>${esc(g.name)}</p>${p === 100 ? '<p class="r">One of a kind</p>' : rare.length ? `<p class="r">Rarer: ${esc(rare.join(', '))}</p>` : ''}</div></div>`;
    }).join('');
  }
}
const inOrder = () => [...S.solved].sort((a, b) => a.group - b.group);

function tick() {
  clearInterval(timer);
  if (S.phase !== 'ask') return;
  const step = () => {
    const left = Math.max(0, (S.ends - Date.now()) / 1000);
    $('bar').style.strokeDasharray = `${Math.min(100, left / SECONDS * 100)} 100`;
    $('left').textContent = `${Math.ceil(left)} seconds`;
    if (!left && !busy) { S.n.timeouts++; finish(null); } // an answer already on its way still counts
  };
  timer = setInterval(step, 100); step();
}

function finish(pick) {
  clearInterval(timer);
  last().pick = pick; S.phase = 'res'; draw(); $('next').focus(); report();
}

function solve(g) {
  S.solved.push({ ...g, pick: null }); S.sel = []; S.say = ''; S.phase = 'ask'; S.ends = Date.now() + SECONDS * 1000;
  $('ans').value = ''; $('msg').textContent = ''; draw(); $('ans').focus(); scrollTo(0, 0); tick();
}

// One request at a time; a failed one costs the player nothing.
async function send(work, show) {
  if (busy) return;
  busy = true;
  try { await work(); } catch (e) { show(problem(e)); } finally { busy = false; }
}
const say = t => { S.say = t; draw(); };

$('cards').onclick = e => {
  const t = e.target.dataset.t;
  if (!t || busy) return;
  if (S.sel.includes(t)) { S.sel = S.sel.filter(x => x !== t); return say(''); }
  if (S.sel.length > 3) return;
  if (!S.began) { S.began = true; report(); }
  S.sel.push(t); say('');
  if (S.sel.length === 4) $('submit').focus({ preventScroll: true });
};
slots.forEach((el, i) => el.onclick = () => { if (S.phase === 'board' && !busy) { S.sel.splice(i, 1); say(''); } });
$('clear').onclick = () => { if (!busy) { S.sel = []; say(''); } };
$('hint').onclick = () => send(async () => {
  const g = await api('hint', { solved: S.solved.map(x => x.group) });
  S.began = true; S.n.hints++; S.sort = Math.max(0, S.sort - 40); solve(g); report();
}, say);
$('submit').onclick = () => {
  const key = [...S.sel].sort().join();
  if (S.tried.includes(key)) return say('You already tried those four.');
  send(async () => {
    const r = await api('check', { cards: S.sel });
    if (r.ok) return solve({ group: r.group, name: r.name, cards: r.cards });
    S.tried.push(key); S.n.wrong++; S.sort = Math.max(0, S.sort - 20); say(`Not four of a kind. Sorting score: ${S.sort}`); report();
  }, say);
};
$('form').onsubmit = e => {
  e.preventDefault();
  if (S.phase !== 'ask') return;
  send(async () => {
    const r = await api('fifth', { group: last().group, answer: $('ans').value, player });
    if (r.ok) return finish({ name: r.name, tier: r.tier, points: r.points });
    $('msg').textContent = r.message; $('ans').select();
  }, t => $('msg').textContent = t);
};
$('pass').onclick = () => { if (!busy) { S.n.passes++; finish(null); } };
$('next').onclick = async () => {
  if (S.solved.length === GROUPS) {
    S.phase = 'end'; save('history', { ...load('history', {}), [S.day]: total() });
    draw(); scrollTo(0, 0); return recap();
  }
  S.phase = 'board';
  if (S.solved.length === GROUPS - 1) S.sel = open();
  draw(); scrollTo(0, 0);
};
async function recap() { if (!S.recap) try { S.recap = await api('recap', {}); draw(); } catch {} }
// The how-to: shown first to new players, and from the header any time the clock isn't running.
function showGuide(on) {
  guide = on;
  $('play').textContent = S.phase === 'end' ? 'Back to my score' : S.began ? 'Back to the game' : 'Play today’s puzzle';
  draw(); scrollTo(0, 0);
}
$('help').onclick = () => { if (!busy) { showGuide(true); $('play').focus({ preventScroll: true }); } };
$('play').onclick = () => { save('seen', 1); showGuide(false); };

$('copy').onclick = async () => {
  const t = `Of a Kind ${S.day}: ${total()}/${MAX}\n` + inOrder().map(g => `⬛⬛⬛⬛${g.pick ? '🟠' : '⚪'} ${g.pick?.points ?? 0}`).join('\n') + `\n${location.origin}`;
  try { await navigator.clipboard.writeText(t); $('copied').textContent = 'Copied, with no spoilers.'; }
  catch { $('copied').style.whiteSpace = 'pre-line'; $('copied').textContent = t; }
};

async function start() {
  try {
    const p = await api('puzzle'), old = load('game', null);
    S = old?.day === p.day && old.cards.join() === p.cards.join() ? old
      : { ...p, sel: [], solved: [], sort: 100, tried: [], phase: 'board', say: '', ends: 0 };
    S.n ??= { wrong: S.tried.length, hints: 0, timeouts: 0, passes: 0 };
    // Skip it for anyone who has already played.
    if (!load('seen', 0) && !S.began && !S.solved.length && !Object.keys(load('history', {})).length) showGuide(true);
    draw(); tick(); if (S.phase === 'end') recap();
  } catch (e) { $('say').textContent = 'Couldn’t load today’s puzzle. Reload to try again.'; }
}
start();
// Someone who left the tab open overnight gets the new puzzle.
document.addEventListener('visibilitychange', async () => {
  if (document.hidden || !S || S.phase !== 'end') return;
  try { if ((await api('puzzle')).day !== S.day) location.reload(); } catch {}
});
