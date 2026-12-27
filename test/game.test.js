import test from 'node:test';
import assert from 'node:assert/strict';
import { CATEGORIES } from '../src/categories.js';
import { PUZZLES, TRIALS, START } from '../src/puzzles.js';
import { twistsFor, clue } from '../src/twist.js';
import { DRAFTS } from '../src/drafts.js';
import { trial } from '../src/try.js';
import { problems, solutions, generate } from '../src/make.js';
import { LISTS, norm, today, puzzleFor, cardsFor, matchGroup, judge, score, rareAnswers } from '../src/game.js';

test('category lists have no repeats, and the closed ones are complete', () => {
  for (const [id, l] of Object.entries(LISTS)) assert.equal(new Set(l.map(e => e.key)).size, l.length, `${id} repeats a name`);
  const size = id => new Set(LISTS[id].map(e => e.name)).size;
  assert.deepEqual(['presidents', 'capitals', 'states', 'constellations', 'elements', 'nfl', 'greek', 'nato', 'parks', 'nhl', 'nba'].map(size), [40, 50, 50, 88, 118, 32, 24, 26, 64, 32, 30]);
});

test('every puzzle has 12 different cards and exactly one solution', () => {
  PUZZLES.forEach((p, n) => {
    const ids = Object.keys(p), cards = Object.values(p).flat();
    assert.equal(ids.length, 3); assert.equal(new Set(cards.map(norm)).size, 12, `puzzle ${n + 1}`);
    for (const id of ids) { assert.ok(CATEGORIES[id], id); for (const c of p[id]) assert.ok(LISTS[id].some(e => e.name === c), `${c} is not in ${id}`); }
    assert.deepEqual(problems(ids.map(id => CATEGORIES[id]), Object.values(p)), [], `puzzle ${n + 1}`);
  });
});

test('days roll over at midnight in Denver', () => {
  assert.equal(today(new Date(`${START}T07:00:00Z`)), 1);
  assert.equal(today(new Date('2026-12-27T06:59:00Z')), 1);
  assert.equal(today(new Date('2026-12-27T07:01:00Z')), 2);
  assert.deepEqual(puzzleFor(1), puzzleFor(1 + PUZZLES.length));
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
  for (let d = 1; d <= PUZZLES.length; d++) for (let g = 0; g < 3; g++) for (const r of rareAnswers(d, g)) assert.ok(!judge(d, g, r).error, r);
});

test('extra words around an answer are fine', () => {
  const ask = (id, text) => { const d = PUZZLES.findIndex(p => p[id]) + 1; return judge(d, puzzleFor(d).findIndex(g => g.id === id), text).name; };
  assert.equal(ask('parks', 'Zion National Park'), 'Zion');
  assert.equal(ask('painters', 'Vincent van Gogh'), 'Van Gogh');
  assert.equal(ask('nhl', 'Boston Bruins'), 'Bruins');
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
    const t = twistsFor(-n)[group], ask = answer => trial('name', { puzzle: n, group, answer });
    for (const e of t.answers) assert.ok(ask(e.name).ok, `${e.name}: ${ask(e.name).message}`);
    const c = clue(-n, group); assert.ok(t.answers.some(e => e.tier < 2 && e.name.length === c.length && [...c].every((x, i) => x === '_' || x === e.name[i])), c);
    const names = [t.answers[0].name, t.answers.at(-1).name], r = trial('choose', { puzzle: n, group, names, choice: names[1] });
    assert.equal(r.pick.name, names[1]); assert.deepEqual(r.others.map(x => x.name), [names[0]]);
    assert.equal(ask(names[0]).points, undefined);
    assert.equal(trial('choose', { puzzle: n, group, names: ['Nonsense'], choice: 'Nonsense' }), null);
    assert.match(trial('name', { puzzle: n, group, answer: names[0], names }).message, /already have/);
    const bad = LISTS[puzzleFor(-n)[group].id].find(e => !t.fits(norm(e.name)) && !cardsFor(-n).includes(e.name));
    assert.match(ask(bad.name).message, /Try another/);
  }
  assert.equal(trial('puzzle', { puzzle: 99 }), null);
  assert.equal(trial('name', { puzzle: 1, group: 9 }), null);
});

test('drafts have one solution and names from their lists', () => DRAFTS.forEach((p, n) => {
  assert.equal(Object.keys(p).length, 4);
  for (const id of Object.keys(p)) for (const c of p[id]) assert.ok(LISTS[id].some(e => e.name === c), `${c} is not in ${id}`);
  assert.deepEqual(problems(Object.keys(p).map(id => CATEGORIES[id]), Object.values(p)), [], `draft ${n + 1}`);
}));
