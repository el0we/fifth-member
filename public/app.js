const TIER = ['Headliner', 'Regular', 'B-side', 'Deep cut', 'Rare pressing'];
const SECONDS = 30, GROUPS = 3, MAX = 100 + 100 * GROUPS;
const $ = id => document.getElementById(id), slots = [...document.querySelectorAll('.slot')];

// Saved on this device only. The game still works if storage is blocked.
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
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
  const ph = S.phase, ask = ph === 'ask' || ph === 'res', g = last();
  const up = ask ? g.cards : ph === 'board' ? S.sel : [], pick = ph === 'res' ? g.pick : null;
  $('board').hidden = ph !== 'board'; $('ask').hidden = !ask; $('end').hidden = ph !== 'end';
  $('help').hidden = ask || guide; $('guide').hidden = !guide; $('stage').hidden = guide;
  if (guide) $('board').hidden = $('end').hidden = true;
  $('score').textContent = ph === 'end' ? `Puzzle ${S.day}` : `${fifths()} points`;
  slots.forEach((el, i) => {
    const t = i < 4 ? up[i] : pick?.name;
    el.classList.toggle('on', ph === 'end' ? i < 4 || fifths() > 0 : !!t);
    el.querySelector('span').textContent = t || (i === 4 && ph !== 'end' ? '?' : '');
    if (i < 4) { el.disabled = ph !== 'board' || !t; el.setAttribute('aria-label', t ? `Take ${t} off stage` : 'Empty spot'); }
  });
  if (ph === 'board') {
    $('how').hidden = S.solved.length > 0;
    $('cards').innerHTML = open().filter(c => !S.sel.includes(c)).map(c => `<button data-t="${esc(c)}">${esc(c)}</button>`).join('');
    $('say').textContent = S.say || `Sorting score: ${S.sort}`;
    $('submit').disabled = S.sel.length !== 4; $('clear').disabled = !S.sel.length;
    $('done').innerHTML = S.solved.map(g => `<p><b>${esc(g.name)}</b>: ${esc(g.cards.join(', '))}${g.pick ? ` and <b>${esc(g.pick.name)}</b>, ${g.pick.points} points` : ''}</p>`).join('');
  } else if (ph === 'end') {
    const n = streak();
    $('total').textContent = `${total()} / ${MAX}`;
    $('split').textContent = `Sorting ${S.sort} of 100, fifth members ${fifths()} of ${100 * GROUPS}.`;
    $('streak').textContent = `${n > 1 ? `You’re on a ${n}-day streak. ` : ''}A new puzzle starts at midnight Mountain Time.`;
    $('sum').innerHTML = [...S.solved].sort((a, b) => a.group - b.group).map(g => {
      const rare = (S.recap?.[g.group].rare ?? []).filter(x => x !== g.pick?.name);
      return `<div><b>${esc(g.name)}</b><p>${g.pick ? `You added <b>${esc(g.pick.name)}</b> for ${g.pick.points}.` : 'No fifth member.'}${rare.length ? ` Rare answers include ${esc(rare.join(', '))}.` : ''}</p></div>`;
    }).join('');
  } else {
    const r = ph === 'res';
    $('cat').textContent = g.name; $('form').hidden = r; $('res').hidden = !r;
    if (r) { $('pts').textContent = pick ? '+' + pick.points : '0'; $('what').textContent = pick ? `${pick.name}: ${TIER[pick.tier]}` : 'No fifth member this time.'; }
  }
}

function tick() {
  clearInterval(timer);
  if (S.phase !== 'ask') return;
  const bar = document.querySelector('#bar i');
  const step = () => {
    const left = Math.max(0, (S.ends - Date.now()) / 1000);
    bar.style.width = Math.min(100, left / SECONDS * 100) + '%';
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
  if (!t || busy || S.sel.length > 3) return;
  if (!S.began) { S.began = true; report(); }
  S.sel.push(t); say('');
  if (S.sel.length === 4) $('submit').focus({ preventScroll: true });
};
slots.slice(0, 4).forEach((el, i) => el.onclick = () => { if (S.phase === 'board' && !busy) { S.sel.splice(i, 1); say(''); } });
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
    S.tried.push(key); S.n.wrong++; S.sort = Math.max(0, S.sort - 20); say(`They don’t play together. Sorting score: ${S.sort}`); report();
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
const demo = $('stage').cloneNode(true);
demo.removeAttribute('id'); demo.className = 'stage'; demo.inert = true;
demo.querySelectorAll('.slot').forEach((el, i) => { el.classList.add('on'); el.querySelector('span').textContent = ['Beagle', 'Poodle', 'Boxer', 'Pug', 'Basenji'][i]; });
$('demo').append(demo);
function showGuide(on) {
  guide = on;
  $('play').textContent = S.phase === 'end' ? 'Back to my score' : S.began ? 'Back to the game' : 'Play today’s puzzle';
  draw(); scrollTo(0, 0);
}
$('help').onclick = () => { if (!busy) { showGuide(true); $('play').focus({ preventScroll: true }); } };
$('play').onclick = () => { save('seen', 1); showGuide(false); };

$('copy').onclick = async () => {
  const t = `Fifth Member ${S.day}: ${total()}/${MAX}\nSorting: ${S.sort}\n` + [...S.solved].sort((a, b) => a.group - b.group).map((g, i) => `Band ${i + 1}: ${g.pick ? `${TIER[g.pick.tier]} (${g.pick.points})` : 'no fifth'}`).join('\n') + `\n${location.origin}`;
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
