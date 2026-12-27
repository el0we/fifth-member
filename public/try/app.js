const TIER = ['Everyone says it', 'Well known', 'Nicely done', 'Rare', 'One of a kind'];
const SIZE = { 0: 150, 10: 150, 30: 190, 50: 240, 75: 310, 100: 430 }, SMALL = { 0: 46, 10: 46, 30: 54, 50: 62, 75: 74, 100: 86 };
const SECONDS = 30, GROUPS = 4, MAX = 100 + 100 * GROUPS, VIEWS = ['guide', 'board', 'ready', 'ask', 'pick', 'res', 'end'];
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
const api = (path, body) => post('try/' + path, { puzzle: S.puzzle, ...body });
const problem = e => e instanceof TypeError || e instanceof SyntaxError ? 'Couldn’t connect. Try again.' : e.message;

// solved: [{ group, name, cards, twist, pick }]. at: which fast question is on.
let S, timer, busy = false, guide = false;
const now = () => S.solved[S.at], fifths = () => S.solved.reduce((n, g) => n + (g.pick?.points ?? 0), 0), total = () => S.sort + fifths();
const open = () => S.cards.filter(c => !S.solved.some(g => g.cards.includes(c)));

function draw() {
  save('try', S);
  const view = guide ? 'guide' : S.phase;
  document.body.dataset.view = view;
  for (const v of VIEWS) $(v).hidden = v !== view;
  $('score').textContent = guide ? '' : ['ask', 'pick', 'res'].includes(view) ? `${S.at + 1} of ${GROUPS}` : `Test ${S.puzzle} of ${S.of}`;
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
  } else if (view === 'ready') {
    $('list').innerHTML = S.solved.map(g => `<li><b>${esc(g.name)}</b>${esc(g.cards.join(', '))}</li>`).join('');
  } else if (view === 'ask') {
    $('cat').textContent = `A fifth for ${now().name}`; $('twist').textContent = now().twist ?? '';
    $('clue').textContent = now().clue ?? ''; $('nudge').disabled = !S.ends || !!now().clue;
    const mine = now().names ?? [];
    $('got').textContent = mine.length ? `${mine.length} so far` : 'Name a fifth';
    $('mine').innerHTML = [...mine].reverse().map(n => `<span>${esc(n)}</span>`).join('');
  } else if (view === 'pick') {
    $('choices').innerHTML = now().names.map((n, i) => `<button data-i="${i}">${esc(n)}</button>`).join('');
  } else if (view === 'res') {
    const p = now().pick, n = p?.points ?? 0;
    $('hit').style.setProperty('--d', SIZE[n] + 'px'); $('hit').className = n ? '' : 'none';
    $('pts').textContent = n; $('what').textContent = p?.name ?? ''; const o = now().others ?? [], best = o[0];
    $('msg2').textContent = !best ? '' : best.points > n ? `${best.name} was rarer, worth ${best.points}.` : best.points === n ? `Good call. Nothing you named was rarer.` : `Good call. That was your rarest of ${o.length + 1}.`;
    $('tier').textContent = p ? TIER[p.tier] : 'No fifth this time';
    $('next').textContent = S.at < GROUPS - 1 ? `Next clock: ${S.solved[S.at + 1].name}` : 'See my score';
  } else if (view === 'end') {
    $('total').textContent = total(); $('split').textContent = `out of ${MAX}, with ${S.sort} for sorting`;
    $('sum').innerHTML = S.solved.map(g => {
      const p = g.pick?.points ?? 0, r = S.recap?.[g.group], rare = (r?.rare ?? []).filter(x => x !== g.pick?.name && !g.others?.some(o => o.name === x)).slice(0, 2);
      return `<div><i class="${p ? '' : 'none'}" style="--d:${SMALL[p]}px">${esc(p)}</i><div><b>${esc(g.pick?.name ?? 'No fifth')}</b><p>${esc(g.name)}, ${esc(g.twist)}</p>${g.others?.length ? `<p>You also had ${esc(g.others.map(x => `${x.name} (${x.points})`).join(', '))}</p>` : ''}${r ? `<p class="r">${r.count} answers fit${rare.length ? `, including ${esc(rare.join(' and '))}` : ''}</p>` : ''}</div></div>`;
    }).join('');
    $('again').textContent = S.puzzle < S.of ? 'Play the next test puzzle' : 'Start again from the first';
  }
}

async function send(work, show) {
  if (busy) return;
  busy = true;
  try { await work(); } catch (e) { show(problem(e)); } finally { busy = false; }
}
const say = t => { S.say = t; draw(); };
function solve(g) {
  S.solved.push({ ...g, pick: null }); S.sel = [];
  if (S.solved.length === GROUPS) { S.phase = 'ready'; draw(); scrollTo(0, 0); return $('begin').focus({ preventScroll: true }); }
  if (S.solved.length === GROUPS - 1) S.sel = open();
  say(`Yes: ${g.name}`);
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
    if (r.ok) return solve({ group: r.group, name: r.name, cards: r.cards });
    S.tried.push(key); S.sort = Math.max(0, S.sort - 20); say(`Not four of a kind. Sorting score: ${S.sort}`);
  }, say);
};

// The twist is fetched only once the player starts, and the clock starts when it arrives.
function question(i) {
  if (busy) return;
  const back = [S.phase, S.at];
  S.at = i; S.phase = 'ask'; S.ends = 0; now().names = [];
  $('ans').value = ''; $('msg').textContent = ''; $('left').textContent = ''; $('bar').style.strokeDasharray = '100 100';
  draw(); $('ans').focus({ preventScroll: true }); scrollTo(0, 0); // focus now, or phones won't open the keyboard
  send(async () => { now().twist = (await api('twist', { group: now().group })).twist; S.ends = Date.now() + SECONDS * 1000; draw(); tick(); },
    t => { [S.phase, S.at] = back; draw(); if (back[0] === 'res') $('msg2').textContent = t; else alert(t); });
}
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
// Whatever is typed when the clock runs out still counts if it's valid.
async function timeUp() {
  clearInterval(timer);
  const answer = $('ans').value.trim();
  if (answer) await send(async () => { const r = await api('name', { group: now().group, answer, names: now().names }); if (r.ok) now().names.push(r.name); }, () => {});
  const { names } = now();
  $('ans').blur(); $('msg3').textContent = '';
  if (!names.length) return finish(null);
  S.phase = 'pick'; draw(); scrollTo(0, 0);
  if (names.length === 1) choose(names[0]);
}
const choose = choice => send(async () => { const r = await api('choose', { group: now().group, names: now().names, choice }); finish(r.pick, r.others); }, t => { $('msg3').textContent = t; });
$('choices').onclick = e => { const i = e.target.dataset.i; if (i) choose(now().names[i]); };
function finish(pick, others = []) { clearInterval(timer); now().pick = pick; now().others = others; S.phase = 'res'; draw(); scrollTo(0, 0); $('next').focus({ preventScroll: true }); }
$('begin').onclick = () => question(0);
$('form').onsubmit = e => {
  e.preventDefault();
  if (S.phase !== 'ask' || !S.ends) return;
  send(async () => {
    const r = await api('name', { group: now().group, answer: $('ans').value, names: now().names });
    if (r.ok) { now().names.push(r.name); $('ans').value = ''; $('msg').textContent = ''; draw(); } else { $('msg').textContent = r.message; $('ans').select(); }
    $('ans').focus({ preventScroll: true });
  }, t => { $('msg').textContent = t; });
};
$('nudge').onclick = () => { if (S.phase === 'ask' && S.ends) send(async () => { now().clue = (await api('clue', { group: now().group, names: now().names })).clue; draw(); $('ans').focus({ preventScroll: true }); }, t => { $('msg').textContent = t; }); };
$('pass').onclick = () => { if (!busy && S.ends) timeUp(); };
$('next').onclick = () => { if (S.at < GROUPS - 1) return question(S.at + 1); S.phase = 'end'; draw(); scrollTo(0, 0); recap(); };
async function recap() { if (!S.recap) try { S.recap = await api('recap'); draw(); } catch {} }
$('again').onclick = () => begin(S.puzzle < S.of ? S.puzzle + 1 : 1);
$('play').onclick = () => { save('trySeen', 1); guide = false; draw(); scrollTo(0, 0); };
$('noteForm').onsubmit = e => {
  e.preventDefault();
  const text = $('text').value.trim();
  if (!text) { $('noteMsg').textContent = 'Write something first.'; return; }
  send(async () => { await post('feedback', { text: `[Test version] ${text}` }); $('text').value = ''; $('noteMsg').textContent = 'Sent. Thank you!'; }, t => { $('noteMsg').textContent = t; });
};

async function begin(n) {
  await send(async () => {
    const p = await post('try/puzzle', { puzzle: n });
    S = { ...p, sel: [], solved: [], sort: 100, tried: [], phase: 'board', say: '', ends: 0, at: 0 };
    $('noteMsg').textContent = ''; draw(); scrollTo(0, 0);
  }, t => { if (S) $('noteMsg').textContent = t; else { $('board').hidden = false; $('say').textContent = 'Couldn’t load the puzzle. Reload to try again.'; } });
}
const old = load('try', null);
guide = !load('trySeen', 0);
if (old?.cards?.length === GROUPS * 4 && old.solved) {
  S = old; S.solved.forEach(g => { g.names ??= []; }); // games saved by the earlier test
  if (S.phase === 'ask' && !S.ends) S.phase = S.at ? 'res' : 'ready', S.at = Math.max(0, S.at - 1); // left before the twist arrived
  draw(); tick(); if (S.phase === 'end') recap();
} else begin(1);
