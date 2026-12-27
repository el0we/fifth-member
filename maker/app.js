import { CATEGORIES } from '../src/categories.js';
import { PUZZLES } from '../src/puzzles.js';
import { norm } from '../src/game.js';
import { entries, decoys, problems, generate } from '../src/make.js';

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const LABEL = ['Obvious (10 points)', 'Well known (30)', 'Takes a moment (50)', 'Hard (75)', 'Rare (100)'];
let topics = {}, puzzles = {}; // saved by this page: id -> data
let S = { ids: [], groups: [], draft: null, topic: '', ideas: [] };
const library = () => ({ ...topics, ...CATEGORIES });
const uid = () => crypto.randomUUID().slice(0, 8);
const has = ids => ids.length === 4 && ids.every(i => library()[i]);

/* The puzzle */
function draw() {
  const lib = library();
  if (!has(S.ids)) return;
  const names = Object.entries(lib).sort((a, b) => a[1].name.localeCompare(b[1].name));
  $('stage').innerHTML = S.ids.map((id, i) => `<div><select class="topic" data-g="${i}" aria-label="Topic ${i + 1}">${names.map(([k, t]) => `<option value="${esc(k)}"${k === id ? ' selected' : ''}>${esc(t.name)}</option>`).join('')}</select><div class="four">${
    S.groups[i].map((c, k) => `<select data-g="${i}" data-k="${k}" aria-label="Card ${k + 1}">${entries(lib[id]).map(e => e.name).sort().map(n => `<option${n === c ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select>`).join('')}</div></div>`).join('');
  check();
}
function check() {
  const t = S.ids.map(i => library()[i]), bad = problems(t, S.groups);
  const d = bad.length ? [] : decoys(t, S.groups);
  $('check').textContent = bad.length ? bad.join(' ') : 'One solution. ' + (d.length ? 'Decoys: ' + d.map(x => `${x.card} also fits ${x.topic}`).join('; ') + '.' : 'No decoys, so this is an easy one.');
  $('save').disabled = bad.length > 0;
}
function make(want) {
  const g = generate(library(), want);
  if (g) { Object.assign(S, g); draw(); } else $('check').textContent = 'Couldn’t make a puzzle with one solution from those topics. Try swapping one.';
}
$('gen').onclick = () => make();
$('recard').onclick = () => make(S.ids);
$('stage').onchange = e => {
  const { g, k } = e.target.dataset;
  if (k !== undefined) { S.groups[g][k] = e.target.value; return check(); }
  const want = [...S.ids]; want[g] = e.target.value;
  if (new Set(want).size < 4) { draw(); $('check').textContent = 'That topic is already in this puzzle.'; return; }
  make(want); if (S.ids[g] !== want[g]) { const m = $('check').textContent; draw(); $('check').textContent = m; }
};

/* Saving. Without the database, things last until the page closes. */
let db = null;
async function put(kind, id, data) {
  (kind === 'topics' ? topics : puzzles)[id] = data; lists();
  if (db) await db.doc(`${kind}/${id}`).set(data);
}
async function remove(kind, id) {
  delete (kind === 'topics' ? topics : puzzles)[id]; lists();
  if (db) await db.doc(`${kind}/${id}`).delete();
}
const failed = el => () => { $(el).textContent = 'That didn’t save. Check your connection and try again.'; };

$('save').onclick = () => {
  const key = g => g.flat().map(norm).sort().join();
  if ([...Object.values(puzzles).map(p => p.groups.map(g => g.cards)), ...PUZZLES.map(p => Object.values(p))].some(g => key(g) === key(S.groups))) { $('check').textContent = 'You already have this puzzle.'; return; }
  const n = Object.keys(puzzles).length + 1;
  put('puzzles', uid(), { at: Date.now(), groups: S.ids.map((topic, i) => ({ topic, cards: S.groups[i] })) }).then(() => { $('check').textContent = `Saved. You have ${n} saved puzzle${n > 1 ? 's' : ''}.`; }, failed('check'));
};
const mine = () => Object.entries(puzzles).sort((a, b) => a[1].at - b[1].at);
function lists() {
  $('saved').innerHTML = mine().map(([id, p]) => `<div class="item"><p>${p.groups.map(g => `<b>${esc(library()[g.topic]?.name ?? 'Missing topic')}</b>: ${esc(g.cards.join(', '))}`).join('<br>')}</p><button data-del="${esc(id)}">Remove</button></div>`).join('') || '<p>None yet.</p>';
  $('copy').disabled = !mine().length;
  $('lib').innerHTML = Object.entries(library()).map(([id, t]) => { const e = entries(t); return `<div class="item"><p><b>${esc(t.name)}</b><br>${e.length} answers, such as ${esc(e.slice(0, 3).map(x => x.name).join(', '))}</p>${topics[id] && !CATEGORIES[id] ? `<button data-edit="${esc(id)}">Edit</button>` : '<span>In the game</span>'}</div>`; }).join('');
}
$('saved').onclick = e => { const id = e.target.dataset.del; if (id) remove('puzzles', id).catch(failed('copied')); };
$('lib').onclick = e => { const id = e.target.dataset.edit; if (id) { S.draft = { id, name: topics[id].name, lastName: !!topics[id].lastName, tiers: topics[id].tiers.map(t => t.split('|').filter(Boolean).join(', ')) }; form(); $('draft').scrollIntoView(); } };
$('copy').onclick = async () => {
  const used = [...new Set(mine().flatMap(([, p]) => p.groups.map(g => g.topic)))].filter(i => topics[i] && !CATEGORIES[i]);
  const q = JSON.stringify;
  const text = [...(used.length ? ['// src/categories.js', ...used.map(i => `  ${q(i)}: { name: ${q(topics[i].name)},${topics[i].lastName ? ' lastName: true,' : ''} tiers: ${q(topics[i].tiers)} },`), ''] : []), '// src/puzzles.js', ...mine().map(([, p]) => `  { ${p.groups.map(g => `${q(g.topic)}: ${q(g.cards)}`).join(', ')} },`)].join('\n');
  try { await navigator.clipboard.writeText(text); $('copied').textContent = 'Copied.'; } catch { $('copied').style.whiteSpace = 'pre-wrap'; $('copied').textContent = text; }
};

/* New topics */
let sample = null, working = false;
async function ask(prompt, label) {
  if (working) return;
  if (!sample) { $('ai').textContent = 'Claude isn’t available here. Open this page while signed in to Claude, or start a blank list.'; return; }
  working = true; $('write').disabled = $('ideas').disabled = true; $('ai').textContent = label;
  try { const r = await sample.json(prompt, { modelTier: 'complex', cache: false }); $('ai').textContent = ''; return r; }
  catch (e) { $('ai').textContent = e?.code === 'rate_limited' ? 'You’ve hit a usage limit. Try again later.' : e?.code === 'not_granted' ? 'Claude needs your permission to write lists.' : 'That didn’t work. Try again, or try a narrower topic.'; }
  finally { working = false; $('write').disabled = $('ideas').disabled = false; }
}
const known = () => Object.values(library()).map(t => t.name).join('; ');
$('topic').oninput = e => { S.topic = e.target.value; };
$('ideas').onclick = async () => {
  const r = await ask(`Suggest 8 topics for a general-knowledge game. Players sort name cards into topics, then name another member, scoring more for rare ones. A good topic has a fixed, checkable list of 20 to 150 short names that most US adults know part of, does not change often, and shares some names with an existing topic so it makes decoys. Existing topics: ${known()}.${S.topic.trim() ? ` Lean toward this theme: ${JSON.stringify(S.topic.trim())}.` : ''} Avoid the existing topics and anything about private people. Reply with only a JSON array of {"topic": string, "overlap": string}, where overlap is a few words such as "shares Phoenix with state capitals". Only claim overlaps you are sure of.`, 'Thinking of topics…');
  if (Array.isArray(r)) { S.ideas = r.filter(x => x?.topic).slice(0, 8).map(x => ({ topic: String(x.topic).slice(0, 80), overlap: String(x.overlap ?? '').slice(0, 120) })); chips(); }
};
function chips() { $('chips').innerHTML = S.ideas.map((x, i) => `<button data-i="${i}" title="${esc(x.overlap)}">${esc(x.topic)}</button>`).join(''); }
$('chips').onclick = e => { const x = S.ideas[e.target.dataset.i]; if (x) { S.topic = $('topic').value = x.topic; $('ai').textContent = x.overlap; $('write').focus(); } };
$('write').onclick = async () => {
  const t = S.topic.trim();
  if (!t) { $('ai').textContent = 'Type a topic first.'; return; }
  const r = await ask(`Write the answer list for a trivia topic: ${JSON.stringify(t)}. A player names one member and scores more for rarer ones. Include every correct member if there are 150 or fewer, otherwise the 150 best known. Only include members you are sure are correct. Sort them into five tiers by how likely a typical US adult is to think of them, tier 1 most obvious to tier 5 rarest, with something in each tier. Each member is a short name, listed once. Where another spelling or common name should count, join it with =, such as "Sulfur=Sulphur". Reply with only JSON: {"name": short plural topic name, "lastName": true if members are people known by last name (then list last names only), "tiers": [[string], [string], [string], [string], [string]]}`, 'Writing the list. This can take a minute…');
  if (!r) return;
  if (!Array.isArray(r.tiers)) { $('ai').textContent = 'That didn’t come back as a list. Try again.'; return; }
  S.draft = { id: null, name: String(r.name || t).slice(0, 60), lastName: r.lastName === true, tiers: LABEL.map((_, i) => (Array.isArray(r.tiers[i]) ? r.tiers[i] : []).map(x => String(x).replace(/[|,]/g, ' ').trim()).filter(Boolean).join(', ')) };
  form(); $('draft').scrollIntoView();
};
$('blank').onclick = () => { S.draft = { id: null, name: S.topic.trim(), lastName: false, tiers: LABEL.map(() => '') }; form(); };
function form() {
  $('draft').hidden = !S.draft; $('draftMsg').textContent = '';
  if (!S.draft) return;
  $('name').value = S.draft.name;
  $('tiers').innerHTML = LABEL.map((l, i) => `<label for="t${i}">${l}</label><textarea id="t${i}" data-i="${i}">${esc(S.draft.tiers[i])}</textarea>`).join('');
}
$('name').oninput = e => { S.draft.name = e.target.value; };
$('tiers').oninput = e => { S.draft.tiers[e.target.dataset.i] = e.target.value; };
$('drop').onclick = () => { S.draft = null; form(); };
$('draft').onsubmit = e => {
  e.preventDefault();
  const d = S.draft, name = d.name.trim(), seen = new Set(), repeats = [];
  if (!name) { $('draftMsg').textContent = 'Give the topic a name.'; return; }
  const tiers = d.tiers.map(t => t.split(/[,\n|]/).map(x => x.trim()).filter(x => norm(x)).filter(x => {
    const k = x.split('=').map(norm).filter(Boolean);
    if (k.some(y => seen.has(y))) { repeats.push(x); return false; }
    k.forEach(y => seen.add(y)); return true;
  }).join('|'));
  if (entries({ tiers }).length < 12) { $('draftMsg').textContent = 'A topic needs at least 12 answers: four cards and eight possible fifths.'; return; }
  if (Object.entries(library()).some(([i, t]) => i !== d.id && norm(t.name) === norm(name))) { $('draftMsg').textContent = 'There’s already a topic with that name.'; return; }
  const id = d.id ?? `${norm(name).slice(0, 24) || 'topic'}_${uid().slice(0, 4)}`;
  put('topics', id, { name, lastName: d.lastName, tiers, at: Date.now() }).then(() => {
    S.draft = null; S.topic = $('topic').value = ''; form();
    $('ai').textContent = `Saved ${name}.${repeats.length ? ` Skipped repeats: ${repeats.join(', ')}.` : ''} The puzzle above now uses it.`;
    make([id, '', '', '']); 
  }, failed('draftMsg'));
};

/* Start */
function start(d) {
  if (d?.ids) S = d;
  $('topic').value = S.topic; form(); chips(); lists();
  if (has(S.ids)) draw(); else make();
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => S);
hot?.ready ? hot.ready(start) : start(hot?.data);
(async () => {
  sample = await window.claude?.use?.('sample') ?? null;
})();
(async () => {
  db = await window.claude?.use?.('db') ?? null;
  if (!db) { $('savedNote').textContent = 'Saving isn’t available here, so copy your puzzles before you close this page.'; return; }
  const watch = (kind, set) => db.collection(kind).onSnapshot(s => { set(Object.fromEntries(s.docs.map(d => [d.id, structuredClone(d.data())]))); lists(); if (kind === 'topics' && has(S.ids)) draw(); }, () => { $('savedNote').textContent = 'Couldn’t load your saved puzzles. Reload to try again.'; });
  watch('topics', x => { topics = x; }); watch('puzzles', x => { puzzles = x; });
})();
