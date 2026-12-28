const TIER = ['Everyone says it', 'Well known', 'Nicely done', 'Rare', 'One of a kind'];
const SIZE = { 0: 150, 10: 150, 30: 190, 50: 240, 75: 310, 100: 430 }, SMALL = { 0: 46, 10: 46, 30: 54, 50: 62, 75: 74, 100: 86 };
const SECONDS = 30, GROUPS = 4, MAX = 100 + 100 * GROUPS, VIEWS = ['guide', 'board', 'ask', 'res', 'end'];
const TWIST = new URLSearchParams(location.search).has('twist'), KEY = TWIST ? 'tryWeekTwist' : 'tryWeek'; // /try/?twist adds a condition to each fifth
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], dayName = n => DAYS[n - 1] ?? `Test ${n}`;
const $ = id => document.getElementById(id), slots = [...document.querySelectorAll('.slot')];
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
async function post(path, body) {
  const r = await fetch('/api/' + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  const d = await r.json();
  if (!r.ok) throw new Error(d.error);
  return d;
}
const api = (path, body) => post('try/' + path, { puzzle: S.puzzle, twist: TWIST, ...body });
const problem = e => e instanceof TypeError || e instanceof SyntaxError ? 'Couldn’t connect. Try again.' : e.message;

// solved: [{ group, name, cards, twist, clue, pick }]. The last one is on screen.
let S, timer, busy = false, guide = false;
const now = () => S.solved.at(-1), fifths = () => S.solved.reduce((n, g) => n + (g.pick?.points ?? 0), 0), total = () => S.sort + fifths();
const open = () => S.cards.filter(c => !S.solved.some(g => g.cards.includes(c)));

function draw() {
  save(KEY, S);
  const view = guide ? 'guide' : S.phase;
  document.body.dataset.view = view;
  for (const v of VIEWS) $(v).hidden = v !== view;
  $('score').textContent = guide ? '' : view === 'end' || !S.solved.length ? `${dayName(S.puzzle)} test` : `${fifths()} points`;
  if (view === 'board') {
    slots.forEach((el, i) => {
      const t = S.sel[i];
      el.textContent = t ?? ''; el.classList.toggle('on', !!t); el.disabled = !t;
      el.setAttribute('aria-label', t ? `Take back ${t}` : 'Empty spot');
    });
    $('cards').innerHTML = open().map(c => `<button style="--w:${Math.max(...c.split(' ').map(w => w.length))}" data-t="${esc(c)}" aria-pressed="${S.sel.includes(c)}">${esc(c)}</button>`).join('');
    $('say').textContent = S.say || (S.sel.length || S.sort < 100 ? `Sorting score: ${S.sort}` : 'Pick four that belong together.');
    $('submit').disabled = S.sel.length !== 4; $('clear').disabled = !S.sel.length;
    $('done').innerHTML = S.solved.map(g => `<p><b>${esc(g.name)}</b>: ${esc(g.cards.join(', '))}</p>`).join('');
  } else if (view === 'ask') {
    $('cat').textContent = now().name; $('names').textContent = now().cards.join(', ');
    $('twist').textContent = now().twist ? `Your fifth: ${now().twist}` : '';
    $('clue').textContent = now().clue ?? ''; $('nudge').disabled = !!now().clue;
  } else if (view === 'res') {
    const p = now().pick, n = p?.points ?? 0;
    $('hit').style.setProperty('--d', SIZE[n] + 'px'); $('hit').className = n ? '' : 'none';
    $('pts').textContent = n; $('what').textContent = p?.name ?? ''; $('tier').textContent = p ? TIER[p.tier] : 'No fifth this time';
    $('next').textContent = S.solved.length < GROUPS ? 'Find the next four' : 'See my score';
  } else if (view === 'end') {
    $('total').textContent = total(); $('split').textContent = `out of ${MAX}, with ${S.sort} for sorting`;
    $('sum').innerHTML = S.solved.map(g => {
      const p = g.pick?.points ?? 0, rare = (S.recap?.[g.group]?.rare ?? []).filter(x => x !== g.pick?.name).slice(0, 2);
      return `<div><i class="${p ? '' : 'none'}" style="--d:${SMALL[p]}px">${esc(p)}</i><div><b>${esc(g.pick?.name ?? 'No fifth')}</b><p>${esc(g.name)}${g.twist ? `, ${esc(g.twist)}` : ''}</p>${p === 100 ? '<p class="r">One of a kind</p>' : rare.length ? `<p class="r">Rarer: ${esc(rare.join(', '))}</p>` : ''}</div></div>`;
    }).join('');
    $('again').textContent = S.puzzle < S.of ? `Play ${dayName(S.puzzle + 1)}` : 'Start again from Monday';
  }
}

async function send(work, show) {
  if (busy) return;
  busy = true;
  try { await work(); } catch (e) { show(problem(e)); } finally { busy = false; }
}
const say = t => { S.say = t; draw(); };
// Matching a group starts its clock at once.
function solve(g) {
  S.solved.push({ ...g, pick: null }); S.sel = []; S.say = ''; S.phase = 'ask'; S.ends = Date.now() + SECONDS * 1000;
  $('ans').value = ''; $('msg').textContent = ''; maybe = null; draw(); $('ans').focus({ preventScroll: true }); scrollTo(0, 0); tick();
}
$('cards').onclick = e => {
  const t = e.target.dataset.t;
  if (!t || busy) return;
  if (S.sel.includes(t)) S.sel = S.sel.filter(x => x !== t);
  else if (S.sel.length > 3) return;
  else S.sel.push(t);
  say('');
  if (S.sel.length === 4) $('submit').focus({ preventScroll: true });
};
slots.forEach((el, i) => el.onclick = () => { if (!busy) { S.sel.splice(i, 1); say(''); } });
$('clear').onclick = () => { if (!busy) { S.sel = []; say(''); } };
$('hint').onclick = () => send(async () => { const g = await api('hint', { solved: S.solved.map(x => x.group) }); S.sort = Math.max(0, S.sort - 40); solve(g); }, say);
$('submit').onclick = () => {
  const key = [...S.sel].sort().join();
  if (S.tried.includes(key)) return say('You already tried those four.');
  send(async () => {
    const r = await api('check', { cards: S.sel });
    if (r.ok) return solve({ group: r.group, name: r.name, cards: r.cards, twist: r.twist });
    S.tried.push(key); S.sort = Math.max(0, S.sort - 20); say(`Not four of a kind. Sorting score: ${S.sort}`);
  }, say);
};

function tick() {
  clearInterval(timer);
  if (S.phase !== 'ask') return;
  const step = () => {
    const left = Math.max(0, (S.ends - Date.now()) / 1000);
    $('bar').style.strokeDasharray = `${Math.min(100, left / SECONDS * 100)} 100`; $('left').textContent = `${Math.ceil(left)} seconds`;
    if (!left && !busy) timeUp();
  };
  timer = setInterval(step, 100); step();
}
function finish(pick) { clearInterval(timer); now().pick = pick; S.phase = 'res'; draw(); scrollTo(0, 0); $('next').focus({ preventScroll: true }); countDown(); }
const lock = (show, late) => send(async () => {
  const r = await api('fifth', { group: now().group, answer: $('ans').value, late });
  if (r.ok) finish({ name: r.name, tier: r.tier, points: r.points }); else show(r);
}, message => show({ message }));
// Whatever is typed when the clock runs out still counts if it's valid.
async function timeUp() {
  clearInterval(timer);
  if ($('ans').value.trim()) await lock(() => {}, true);
  if (S.phase === 'ask') finish(null);
}
// Close but not certain: offer the names. Pressing Enter again on the same text takes the first one.
let maybe = null;
function answer(r) {
  if (r.maybe?.length) {
    maybe = { typed: $('ans').value, names: r.maybe };
    $('msg').innerHTML = `Did you mean ${r.maybe.map(n => `<button type="button" data-name="${esc(n)}">${esc(n)}?</button>`).join('')}`;
    $('ans').focus({ preventScroll: true });
  } else { maybe = null; $('msg').textContent = r.message; $('ans').select(); }
}
$('msg').onclick = e => { const n = e.target.dataset.name; if (n && S.phase === 'ask') { $('ans').value = n; lock(answer); } };
$('ans').oninput = () => { if (maybe && $('ans').value !== maybe.typed) { maybe = null; $('msg').textContent = ''; } };
$('form').onsubmit = e => {
  e.preventDefault();
  if (S.phase !== 'ask') return;
  if (maybe?.typed === $('ans').value) $('ans').value = maybe.names[0];
  lock(answer);
};
$('nudge').onclick = () => { if (S.phase === 'ask') send(async () => { now().clue = (await api('clue', { group: now().group })).clue; draw(); $('ans').focus({ preventScroll: true }); }, t => { $('msg').textContent = t; }); };
$('pass').onclick = () => { if (!busy) finish(null); };
// The last four need no sorting, so their clock starts by itself. Otherwise there'd be time to look up an answer.
let count;
const lastNext = () => S.phase === 'res' && S.solved.length === GROUPS - 1;
function countDown() {
  clearInterval(count);
  if (!lastNext()) return;
  let n = 4;
  const step = () => { if (!lastNext()) return clearInterval(count); if (!n) { clearInterval(count); return lastFour(); } $('next').textContent = `Last four in ${n--}…`; };
  count = setInterval(step, 1000); step();
}
function lastFour() {
  clearInterval(count);
  send(async () => { const r = await api('check', { cards: open() }); if (lastNext()) solve({ group: r.group, name: r.name, cards: r.cards, twist: r.twist }); }, () => { $('next').textContent = 'Couldn’t connect. Try again'; });
}
$('next').onclick = () => {
  if (lastNext()) return lastFour();
  if (S.solved.length === GROUPS) { S.phase = 'end'; draw(); scrollTo(0, 0); return recap(); }
  S.phase = 'board';
  if (S.solved.length === GROUPS - 1) S.sel = open();
  draw(); scrollTo(0, 0);
};
async function recap() { if (!S.recap) try { S.recap = await api('recap'); draw(); } catch {} }
$('again').onclick = () => begin(S.puzzle < S.of ? S.puzzle + 1 : 1);
$('play').onclick = () => { save('trySeen3', 1); guide = false; draw(); scrollTo(0, 0); };
$('noteForm').onsubmit = e => {
  e.preventDefault();
  const text = $('text').value.trim();
  if (!text) { $('noteMsg').textContent = 'Write something first.'; return; }
  send(async () => { await post('feedback', { text: `[Test version${TWIST ? ' with twist' : ''}, ${dayName(S.puzzle)}] ${text}` }); $('text').value = ''; $('noteMsg').textContent = 'Sent. Thank you!'; }, t => { $('noteMsg').textContent = t; });
};

async function begin(n) {
  await send(async () => {
    const p = await post('try/puzzle', { puzzle: n });
    S = { ...p, sel: [], solved: [], sort: 100, tried: [], phase: 'board', say: '', ends: 0 };
    $('noteMsg').textContent = ''; draw(); scrollTo(0, 0);
  }, t => { if (S) $('noteMsg').textContent = t; else { $('board').hidden = false; $('say').textContent = 'Couldn’t load the puzzle. Reload to try again.'; } });
}
const old = load(KEY, null);
guide = !load('trySeen3', 0);
if (old?.cards?.length === GROUPS * 4 && old.solved) { S = old; draw(); tick(); countDown(); if (S.phase === 'end') recap(); } else begin(1);
