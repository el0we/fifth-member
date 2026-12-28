import test from 'node:test';
import assert from 'node:assert/strict';
import { CATEGORIES } from '../src/categories.js';
import { PUZZLES, THREES, TRIALS, START } from '../src/puzzles.js';
import { twistsFor, openFor, clue } from '../src/twist.js';
import { awards, newAwards, nextStreak, bestStreak } from '../public/awards.js';
import { clean, merge } from '../src/saves.js';
import { trial } from '../src/try.js';
import { problems, solutions, generate } from '../src/make.js';
import { LISTS, norm, today, puzzleFor, cardsFor, matchGroup, judge, score, rareAnswers } from '../src/game.js';

test('category lists have no repeats, and the closed ones are complete', () => {
  for (const [id, l] of Object.entries(LISTS)) assert.equal(new Set(l.map(e => e.key)).size, l.length, `${id} repeats a name`);
  const size = id => new Set(LISTS[id].map(e => e.name)).size;
  assert.deepEqual(['presidents', 'capitals', 'states', 'constellations', 'elements', 'nfl', 'greek', 'nato', 'parks', 'nhl', 'nba'].map(size), [40, 50, 50, 88, 118, 32, 24, 26, 64, 32, 30]);
});

test('every puzzle has different cards and exactly one solution', () => {
  PUZZLES.forEach((p, n) => {
    const ids = Object.keys(p), cards = Object.values(p).flat();
    assert.equal(ids.length, n < THREES ? 3 : 4); assert.equal(new Set(cards.map(norm)).size, ids.length * 4, `puzzle ${n + 1}`);
    for (const id of ids) { assert.ok(CATEGORIES[id], id); for (const c of p[id]) assert.ok(LISTS[id].some(e => e.name === c), `${c} is not in ${id}`); }
    assert.deepEqual(problems(ids.map(id => CATEGORIES[id]), Object.values(p)), [], `puzzle ${n + 1}`);
  });
});

test('days roll over at midnight in Denver', () => {
  assert.equal(today(new Date(`${START}T07:00:00Z`)), 1);
  assert.equal(today(new Date('2026-12-27T06:59:00Z')), 1);
  assert.equal(today(new Date('2026-12-27T07:01:00Z')), 2);
  for (const lap of [1, 2]) assert.deepEqual(puzzleFor(THREES + 1), puzzleFor(1 + THREES + lap * (PUZZLES.length - THREES)));
  for (let d = THREES + 1; d < 60; d++) assert.equal(cardsFor(d).length, 16);
});

test('groups and answers are judged', () => {
  const day = 1, i = puzzleFor(day).findIndex(g => g.id === 'presidents');
  assert.equal(matchGroup(day, [...puzzleFor(day)[i].cards].reverse()), i);
  assert.equal(matchGroup(day, cardsFor(day).slice(0, 3)), -1);
  assert.equal(judge(day, i, 'james k. polk').name, 'Polk');
  assert.equal(judge(day, i, 'Millard Filmore').name ?? judge(day, i, 'Filmore').name, 'Fillmore');
  assert.equal(judge(day, i, 'Martin Van Buren').name, 'Van Buren');
  assert.match(judge(day, i, 'Andrew Jackson').error, /already/);
  assert.match(judge(day, i, 'Franklin').error, /Not on/);
  assert.match(judge(day, i, ' ').error, /Type/);
  for (let d = 1; d <= PUZZLES.length; d++) for (let g = 0; g < puzzleFor(d).length; g++) for (const r of rareAnswers(d, g)) assert.ok(!judge(d, g, r).error, r);
});

test('extra words around an answer are fine', () => {
  const ask = (id, text) => { const d = PUZZLES.findIndex(p => p[id]) + 1; return judge(d, puzzleFor(d).findIndex(g => g.id === id), text).name; };
  assert.equal(ask('parks', 'Acadia National Park'), 'Acadia');
  assert.equal(ask('painters', 'Vincent van Gogh'), 'Van Gogh');
  assert.equal(ask('nfl', 'Denver Broncos'), 'Broncos');
  assert.equal(ask('bones', 'Frontal bone'), 'Frontal');
  assert.equal(ask('composers', 'Antonin Dvorak'), 'Dvořák');
});

test('scores use estimates first, then real answers', () => {
  assert.equal(score(4, 5, 10).points, 100);
  assert.equal(score(4, 50, 100).points, 10);
  assert.equal(score(0, 0, 100).points, 100);
});

test('the maker spots ambiguous puzzles and builds valid ones', () => {
  const t = ['nato', 'greek', 'states'].map(i => CATEGORIES[i]);
  assert.equal(solutions(t, [['Golf', 'Echo', 'Kilo', 'Delta'], ['Beta', 'Sigma', 'Omicron', 'Alpha'], ['Ohio', 'Utah', 'Maine', 'Iowa']]), 2);
  { const g = generate(CATEGORIES); assert.equal(g.groups.length, 4); assert.deepEqual(problems(g.ids.map(x => CATEGORIES[x]), g.groups), []); }
  for (let i = 0; i < 20; i++) { const g = generate(CATEGORIES, ['', 'romans', ''], 60); assert.equal(g.ids[1], 'romans'); assert.deepEqual(problems(g.ids.map(x => CATEGORIES[x]), g.groups), []); }
});

test('the test version: valid puzzles, fair twists, and answers held to them', () => {
  TRIALS.forEach((p, n) => assert.deepEqual(problems(Object.keys(p).map(id => CATEGORIES[id]), Object.values(p)), [], `trial ${n + 1}`));
  const days = [...TRIALS.map((_, i) => -i - 1), ...PUZZLES.map((_, i) => i + 1)];
  for (const d of days) { const t = twistsFor(d); assert.equal(new Set(t.map(x => x.kind)).size, 3, `day ${d}`); assert.equal(new Set(t.map(x => x.text)).size, t.length, `day ${d}`); }
  for (let n = 1; n <= TRIALS.length; n++) for (let group = 0; group < 4; group++) {
    const t = twistsFor(-n)[group], ask = (answer, twist) => trial('fifth', { puzzle: n, group, answer, twist });
    for (const e of t.answers) assert.ok(ask(e.name, true).ok, `${e.name}: ${ask(e.name, true).message}`);
    for (const twisted of [false, true]) { const c = clue(-n, group, twisted); assert.ok((twisted ? t.answers : openFor(-n, group)).some(e => e.tier < 2 && e.name.length === c.length && [...c].every((x, i) => x === '_' || x === e.name[i])), c); }
    const bad = LISTS[puzzleFor(-n)[group].id].find(e => !t.fits(norm(e.name)) && !cardsFor(-n).includes(e.name));
    assert.match(ask(bad.name, true).message, /Try another/); assert.ok(ask(bad.name).points);
    const { cards } = puzzleFor(-n)[group];
    assert.equal(trial('check', { puzzle: n, cards }).twist, undefined); assert.equal(trial('check', { puzzle: n, cards, twist: true }).twist, t.text);
  }
  assert.equal(trial('puzzle', { puzzle: 99 }), null);
  assert.equal(trial('fifth', { puzzle: 1, group: 9 }), null);
});

test('awards come from finished games', () => {
  const day = (t, o = 0, x = {}) => ({ t, o, ...x }), names = l => l.map(a => a.name);
  assert.equal(awards({}).length, 17); assert.equal(awards({}).filter(a => a.earned).length, 0);
  const days = { 1: day(200), 2: day(250, 1), 4: day(300), 5: day(410), 6: day(500, 4, { clean: true, all: true }) };
  assert.equal(bestStreak(days), 3);
  assert.deepEqual(names(newAwards(days, 6)), ['3 days in a row', 'Four for Four', 'Clean Sort', '450 Club', 'Perfect 500']);
  assert.deepEqual(names(newAwards({ 1: day(200), 2: day(410) }, 2)), ['400 Club']);
  assert.deepEqual(nextStreak(days, 3), { goal: 7, left: 4 });
  assert.deepEqual(nextStreak({}, 1), { goal: 3, left: 2 });
});

test('saved streaks keep the first result and drop bad data', () => {
  const game = { day: 5, phase: 'end', cards: [], solved: [], tried: [] };
  const c = clean({ days: { 1: [300, 1, 3], 2: [999, 0, 0], 9: [100, 0, 0], x: [1, 0, 0], 3: [200, null, 0], 4: ['<b>', 0, 0] }, game }, 5);
  assert.deepEqual(c, { days: { 1: [300, 1, 3], 3: [200, null, 0] }, game });
  assert.equal(clean({ game: { ...game, phase: 'ask' } }, 5).game, null); assert.equal(clean({ game: { ...game, day: 6 } }, 5).game, null); assert.deepEqual(clean(null, 5).days, {});
  assert.deepEqual(merge({ days: { 1: [100, 0, 0] }, game: null }, c).days, { 1: [100, 0, 0], 3: [200, null, 0] });
  assert.equal(merge({ days: {}, game }, { days: {}, game: { ...game, other: 1 } }).game, game);
});

test('rushed typing is forgiven, random typing is not', () => {
  const ask = (id, text, late) => { const d = [...PUZZLES.keys()].map(i => i + 1).find(d => PUZZLES[d - 1][id]); return judge(d, puzzleFor(d).findIndex(g => g.id === id), text, late); };
  for (const [id, typed, name] of [['presidents', 'Milard Filmore', 'Fillmore'], ['presidents', 'Pokl', 'Polk'], ['countries', 'Phillipines', 'Philippines'], ['dogs', 'Golden retreiver', 'Golden Retriever'],
    ['romans', 'Vertumn', 'Vertumnus'], ['elements', 'Flourine', 'Fluorine'], ['instruments', 'Ukelele', 'Ukulele'], ['philosophers', 'Kirkegard', 'Kierkegaard'], ['states', 'Conneticut', 'Connecticut']]) assert.equal(ask(id, typed).name, name, typed);
  assert.deepEqual(ask('composers', 'Dvorcek').name ?? ask('composers', 'Shostakov').maybe, ['Shostakovich']);
  assert.equal(ask('presidents', 'Carver').name, undefined);
  assert.match(ask('presidents', 'Hamilton').error, /Not on/); assert.equal(ask('presidents', 'Hamilton', true).name, undefined);
  assert.equal(ask('states', 'Okla', true).name, 'Oklahoma'); assert.deepEqual(ask('states', 'Okla').maybe, ['Oklahoma']);
  assert.equal(ask('elements', 'Magn', true).name, undefined); // too little of the name
  let seed = 7, landed = 0, asked = 0, n = 0; const rand = k => (seed = (seed * 1103515245 + 12345) % 2147483648) % k;
  for (const id of ['presidents', 'elements', 'birds', 'philosophers', 'countries']) for (let i = 0; i < 100; i++) {
    const r = ask(id, Array.from({ length: 4 + i % 6 }, () => 'asdfghjklqwertyuiopzxcvbnm'[rand(26)]).join(''), true); n++; landed += !!r.name; asked += !!r.maybe;
  }
  assert.ok(landed / n < .01, `${landed} of ${n} random answers were accepted`); assert.ok(asked / n < .03, `${asked} of ${n} got a suggestion`);
});

test('every listed spelling is accepted as itself', () => {
  for (let d = 1; d <= PUZZLES.length; d++) puzzleFor(d).forEach((g, i) => {
    const board = new Set(cardsFor(d).map(norm));
    for (const line of CATEGORIES[g.id].tiers) for (const e of line.split('|')) { const [name, ...more] = e.split('='); if (!board.has(norm(name))) for (const f of [name, ...more]) assert.equal(judge(d, i, f).name, name, `${g.id}: ${f}`); }
  });
});

test('abstract topics accept every listed answer, with or without the extra word', () => {
  TRIALS.forEach((p, n) => puzzleFor(-n - 1).forEach((g, i) => {
    const board = new Set(cardsFor(-n - 1).map(norm));
    for (const line of CATEGORIES[g.id].tiers) for (const e of line.split('|')) { const [name, ...more] = e.split('='); if (!board.has(norm(name))) for (const f of [name, ...more]) assert.equal(judge(-n - 1, i, f).name, name, `${g.id}: ${f}`); }
  }));
  const ask = (n, id, text) => judge(-n, puzzleFor(-n).findIndex(g => g.id === id), text);
  for (const [n, id, typed, name] of [[5, 'ball', 'basketball', 'Basket'], [5, 'board', 'surf board', 'Surf'], [7, 'pairs', 'a pair of shoes', 'Shoes'], [6, 'catching', 'the flu bug', undefined], [5, 'withteeth', 'dogs', 'Dog']]) assert.equal(ask(n, id, typed).name, name, typed);
  assert.equal(trial('fifth', { puzzle: 5, group: 2, answer: 'table' }).refused, 'withteeth');
});
