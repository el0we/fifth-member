const TIER = ['Everyone says it', 'Well known', 'Nicely done', 'Rare', 'One of a kind'];
const SIZE = { 0: 150, 10: 150, 30: 190, 50: 240, 75: 310, 100: 430 }, SMALL = { 0: 46, 10: 46, 30: 54, 50: 62, 75: 74, 100: 86 }; // rarer answers get bigger circles
const SECONDS = 30, GROUPS = () => S.cards.length / 4, MAX = () => 100 + 100 * GROUPS(); // the first two days had three groups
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
  const r = await fetch('/api/' + path, body && { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ day: S.day, past: S.past, ...body }) });
  const data = await r.json();
  if (!r.ok) throw new Error(data.error);
  return data;
}
const problem = e => e instanceof TypeError || e instanceof SyntaxError ? 'Couldn’t connect. Try again.' : e.message;

// solved: [{ group, name, cards, pick: { name, tier, points } | null }]
let S, T, FIRST, timer, busy = false, panel = ''; // S: the game on screen. T: today's puzzle number. panel: guide, menu, mine, past or note
const PANELS = ['guide', 'menu', 'mine', 'past', 'note'];
const last = () => S.solved.at(-1);
const fifths = () => S.solved.reduce((n, g) => n + (g.pick?.points ?? 0), 0);
const total = () => S.sort + fifths();
const open = () => S.cards.filter(c => !S.solved.some(g => g.cards.includes(c)));

// Anonymous progress for the private stats page. If it fails, the game carries on.
function report() {
  if (S.past) return;
  const done = S.solved.length === GROUPS() && (S.phase === 'res' || S.phase === 'end');
  fetch('/api/progress', { method: 'POST', keepalive: true, headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ day: S.day, player, solved: S.solved.length, ...S.n, sort: S.sort, total: total(), done }) }).catch(() => {});
}

function streak() {
  const h = load('history', {});
  let d = h[T] === undefined ? T - 1 : T, n = 0; // today still counts as open
  while (h[d] !== undefined) { n++; d--; }
  return n;
}

function draw() {
  save(S.past ? 'past' : 'game', S);
  const ph = S.phase, view = panel || ph, g = last(), pick = g?.pick;
  document.body.dataset.view = view; document.body.dataset.n = GROUPS();
  for (const v of [...PANELS, 'board', 'ask', 'res', 'end']) $(v).hidden = v !== view;
  $('bars').hidden = !panel && (ph === 'ask' || ph === 'res') || panel === 'guide' && !load('seen', 0); // no menu while the clock runs
  $('bars').setAttribute('aria-label', panel ? 'Close' : 'Menu');
  $('bars').querySelector('path').setAttribute('d', panel ? 'M5 5L19 19M19 5L5 19' : 'M3 6H21M3 12H21M3 18H21');
  $('score').textContent = panel ? '' : ph === 'end' || S.past && !S.solved.length ? `Puzzle ${S.day}` : `${fifths()} points`;
  if (view === 'guide') { $('times').textContent = GROUPS() === 4 ? 'four' : 'three'; $('free').hidden = GROUPS() < 4; }
  if (view === 'board') {
    slots.forEach((el, i) => {
      const t = S.sel[i];
      el.textContent = t ?? ''; el.classList.toggle('on', !!t); el.disabled = !t;
      el.setAttribute('aria-label', t ? `Take back ${t}` : 'Empty spot');
    });
    $('cards').innerHTML = open().map(c => `<button style="--w:${Math.max(...c.split(' ').map(w => w.length))}" data-t="${esc(c)}" aria-pressed="${S.sel.includes(c)}">${esc(c)}</button>`).join('');
    $('say').textContent = S.say || (S.solved.length || S.sel.length || S.sort < 100 ? `Sorting score: ${S.sort}` : 'Pick four that belong together.');
    $('submit').disabled = S.sel.length !== 4; $('clear').disabled = !S.sel.length;
    $('done').innerHTML = S.solved.map(g => `<p><b>${esc(g.name)}</b>: ${esc(g.cards.join(', '))}${g.pick ? ` and <b>${esc(g.pick.name)}</b>, ${esc(g.pick.points)} points` : ''}</p>`).join('');
  } else if (view === 'ask') {
    $('cat').textContent = g.name; $('names').textContent = g.cards.join(', ');
    $('clue').textContent = g.clue ?? ''; $('nudge').hidden = GROUPS() < 4; $('nudge').disabled = !!g.clue;
  } else if (view === 'res') {
    const n = pick?.points ?? 0;
    $('next').textContent = 'Continue';
    $('hit').style.setProperty('--d', SIZE[n] + 'px'); $('hit').className = n ? '' : 'none';
    $('pts').textContent = n; $('what').textContent = pick?.name ?? ''; $('tier').textContent = pick ? TIER[pick.tier] : 'No fifth this time';
  } else if (view === 'end') {
    const n = streak();
    $('total').textContent = total();
    $('split').textContent = `out of ${MAX()}, with ${S.sort} for sorting`;
    $('back').hidden = !S.past;
    $('streak').textContent = S.past ? 'Archive games don’t change your streak.' : `${n > 1 ? `You’re on a ${n}-day streak. ` : ''}A new puzzle starts at midnight Mountain Time.`;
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
    if (!left && !busy) timeUp(); // an answer already on its way still counts
  };
  timer = setInterval(step, 100); step();
}

function finish(pick) {
  clearInterval(timer);
  last().pick = pick; S.phase = 'res'; draw(); $('next').focus(); report(); countDown();
}

// Whatever is typed when the clock runs out still counts if it's valid.
async function timeUp() {
  clearInterval(timer);
  if ($('ans').value.trim()) await lock(() => {});
  if (S.phase === 'ask') { S.n.timeouts++; finish(null); }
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
const lock = show => send(async () => {
  const r = await api('fifth', { group: last().group, answer: $('ans').value, player });
  if (r.ok) finish({ name: r.name, tier: r.tier, points: r.points }); else show(r.message);
}, show);
$('form').onsubmit = e => { e.preventDefault(); if (S.phase === 'ask') lock(t => { $('msg').textContent = t; $('ans').select(); }); };
$('nudge').onclick = () => { if (S.phase === 'ask') send(async () => { last().clue = (await api('clue', { group: last().group })).clue; draw(); $('ans').focus({ preventScroll: true }); }, t => $('msg').textContent = t); };
$('pass').onclick = () => { if (!busy) { S.n.passes++; finish(null); } };
// The last four need no sorting, so their clock starts by itself. Otherwise there'd be time to look up an answer.
let count;
const lastNext = () => S.phase === 'res' && S.solved.length === GROUPS() - 1 && GROUPS() === 4;
function countDown() {
  clearInterval(count);
  if (!lastNext()) return;
  let n = 4;
  const step = () => { if (!lastNext()) return clearInterval(count); if (!n) { clearInterval(count); return lastFour(); } $('next').textContent = `Last four in ${n--}…`; };
  count = setInterval(step, 1000); step();
}
function lastFour() {
  clearInterval(count);
  send(async () => { const r = await api('check', { cards: open() }); if (lastNext()) solve({ group: r.group, name: r.name, cards: r.cards }); }, () => { $('next').textContent = 'Couldn’t connect. Try again'; });
}
$('next').onclick = async () => {
  if (lastNext()) return lastFour();
  if (S.solved.length === GROUPS()) {
    S.phase = 'end';
    if (S.past) save('pastScores', { ...load('pastScores', {}), [S.day]: total() });
    else { save('history', { ...load('history', {}), [S.day]: total() }); countOnes(); }
    draw(); scrollTo(0, 0); return recap();
  }
  S.phase = 'board';
  if (S.solved.length === GROUPS() - 1) S.sel = open();
  draw(); scrollTo(0, 0);
};
async function recap() { if (!S.recap) try { S.recap = await api('recap', {}); draw(); } catch {} }
$('copy').onclick = async () => {
  const t = `Of a Kind ${S.day}: ${total()}/${MAX()}\n` + inOrder().map(g => `⬛⬛⬛⬛${g.pick ? '🟠' : '⚪'} ${g.pick?.points ?? 0}`).join('\n') + `\n${location.origin}`;
  try { await navigator.clipboard.writeText(t); $('copied').textContent = 'Copied, with no spoilers.'; }
  catch { $('copied').style.whiteSpace = 'pre-line'; $('copied').textContent = t; }
};

// How many 100-point answers each finished game had.
function countOnes() { save('ones', { ...load('ones', {}), [S.day]: S.solved.filter(g => g.pick?.points === 100).length }); }
const date = d => new Date(Date.parse(FIRST) + (d - 1) * 864e5).toLocaleDateString('en-US', { timeZone: 'UTC', weekday: 'short', month: 'short', day: 'numeric' });
const fresh = p => ({ ...p, sel: [], solved: [], sort: 100, tried: [], phase: 'board', say: '', ends: 0, n: { wrong: 0, hints: 0, timeouts: 0, passes: 0 } });

function show(p) {
  if (busy) return;
  panel = p;
  if (p === 'guide') $('play').textContent = S.phase === 'end' ? 'Back to my score' : S.began ? 'Back to the game' : 'Play today’s puzzle';
  if (p === 'menu') { $('today').hidden = !S.past; $('menuMsg').textContent = ''; }
  if (p === 'mine') drawMine();
  if (p === 'past') drawPast();
  if (p === 'note') $('noteMsg').textContent = '';
  draw(); scrollTo(0, 0);
}
function drawMine() {
  const h = load('history', {}), days = Object.keys(h).map(Number).sort((a, b) => a - b), all = days.map(d => h[d]);
  let best = 0, run = 0;
  days.forEach((d, i) => { run = d === days[i - 1] + 1 ? run + 1 : 1; best = Math.max(best, run); });
  const ones = Object.values(load('ones', {})).reduce((a, b) => a + b, 0), avg = all.length ? Math.round(all.reduce((a, b) => a + b, 0) / all.length) : 0;
  $('nums').innerHTML = [[streak(), 'day streak'], [best, 'best streak'], [all.length, 'games played'], [avg, 'average score'], [Math.max(0, ...all), 'best score'], [ones, 'one of a kind']].map(([n, l]) => `<div><b>${esc(n)}</b>${l}</div>`).join('');
  $('scores').innerHTML = days.reverse().slice(0, 14).map(d => `<p><span>${esc(date(d))}</span><b>${esc(h[d])}</b></p>`).join('') || '<p>Finish a puzzle to see your scores here.</p>';
}
function drawPast() {
  const h = load('history', {}), p = load('pastScores', {});
  $('pastMsg').textContent = '';
  $('days').innerHTML = Array.from({ length: T - 1 }, (_, i) => T - 1 - i).map(d => `<button data-d="${d}"><span>${esc(date(d))}</span><b>${esc(h[d] ?? p[d] ?? 'Play')}</b></button>`).join('') || '<p>Today’s puzzle is the first one. It joins the archive tomorrow.</p>';
}
$('bars').onclick = () => show(panel ? '' : 'menu');
document.addEventListener('keydown', e => { if (e.key === 'Escape' && panel && !$('bars').hidden) show(''); });
$('menu').onclick = e => { if (e.target.dataset.p) show(e.target.dataset.p); };
$('play').onclick = () => { save('seen', 1); show(''); };
$('days').onclick = e => {
  const d = Number(e.target.closest('button')?.dataset.d);
  if (d) send(async () => {
    const old = load('past', null);
    S = old?.day === d && old.phase !== 'end' ? old : { ...fresh(await api(`puzzle?day=${d}`)), past: true };
    panel = ''; draw(); tick(); countDown(); scrollTo(0, 0);
  }, t => { $('pastMsg').textContent = t; });
};
function toToday() { S = load('game', null); if (S?.day !== T) return location.reload(); panel = ''; draw(); tick(); countDown(); scrollTo(0, 0); }
$('today').onclick = $('back').onclick = toToday;
$('share').onclick = async () => {
  try {
    if (navigator.share) return await navigator.share({ title: 'Of a Kind', text: 'Find four of a kind, then add one of a kind.', url: location.origin });
    await navigator.clipboard.writeText(location.origin); $('menuMsg').textContent = 'Link copied.';
  } catch (e) { if (e?.name !== 'AbortError') $('menuMsg').textContent = location.origin; }
};
$('noteForm').onsubmit = e => {
  e.preventDefault();
  send(async () => { await api('feedback', { text: $('text').value }); $('text').value = ''; $('noteMsg').textContent = 'Sent. Thank you!'; }, t => { $('noteMsg').textContent = t; });
};

async function start() {
  try {
    const p = await api('puzzle'), old = load('game', null);
    T = p.day; FIRST = p.start;
    S = old?.day === p.day && old.cards.join() === p.cards.join() ? old : fresh(p);
    S.n ??= { wrong: S.tried.length, hints: 0, timeouts: 0, passes: 0 };
    // Skip it for anyone who has already played.
    if (!load('seen', 0) && !S.began && !S.solved.length && !Object.keys(load('history', {})).length) panel = 'guide';
    if (S.phase === 'end') countOnes();
    draw(); tick(); countDown(); if (S.phase === 'end') recap();
  } catch (e) { $('say').textContent = 'Couldn’t load today’s puzzle. Reload to try again.'; }
}
start();
// Someone who left the tab open overnight gets the new puzzle.
document.addEventListener('visibilitychange', async () => {
  if (document.hidden || !S || S.phase !== 'end') return;
  try { if ((await api('puzzle')).day !== T) location.reload(); } catch {}
});
