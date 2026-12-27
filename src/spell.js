// Forgives rushed typing without rewarding random keys.
// Small slips are fixed. Bigger ones come back as "Did you mean...?", so the player decides.
const ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'], near = new Set();
ROWS.forEach((row, r) => [...row].forEach((k, i) => {
  if (row[i + 1]) near.add(k + row[i + 1]);
  for (const j of [i - 1, i]) if (ROWS[r + 1]?.[j]) near.add(k + ROWS[r + 1][j]);
}));
const vowel = c => 'aeiouy'.includes(c), SOUND = new Set(['ck', 'cs', 'sz', 'fv', 'gj', 'kq', 'dt', 'mn', 'bp']);
const pair = (set, a, b) => set.has(a + b) || set.has(b + a);
// Neighboring keys, vowels and letters that sound alike are half a mistake.
const swap = (a, b) => a === b ? 0 : vowel(a) && vowel(b) || pair(near, a, b) || pair(SOUND, a, b) ? .5 : 1;
// So is missing or adding a vowel, a silent h, a final s, or one of a double letter.
const skip = (s, i) => vowel(s[i]) || s[i] === 'h' || s[i] === s[i - 1] || s[i] === s[i + 1] || s[i] === 's' && i === s.length - 1 ? .5 : 1;

export function cost(a, b) {
  const A = [...a].map((_, i) => skip(a, i)), B = [...b].map((_, j) => skip(b, j));
  let before, prev = [0];
  for (let j = 1; j <= b.length; j++) prev[j] = prev[j - 1] + B[j - 1];
  for (let i = 1; i <= a.length; i++) {
    const row = [prev[0] + A[i - 1]];
    for (let j = 1; j <= b.length; j++) {
      let c = Math.min(prev[j] + A[i - 1], row[j - 1] + B[j - 1], prev[j - 1] + swap(a[i - 1], b[j - 1]));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c = Math.min(c, before[j - 2] + .5);
      row[j] = c;
    }
    before = prev; prev = row;
  }
  return prev[b.length];
}
// Skips the full comparison when too many letters differ to be close.
const bits = s => { let m = 0; for (const c of s) m |= 1 << (c.charCodeAt(0) % 32); return m; };
const count = m => { let n = 0; for (; m; m &= m - 1) n++; return n; };
const within = (a, b, max) => Math.max(count(a.bits & ~b.bits), count(b.bits & ~a.bits), Math.abs(a.s.length - b.s.length)) * .5 > max ? Infinity : cost(a.s, b.s);
const form = s => ({ s, bits: bits(s) }), forms = new Map();
const both = s => { let f = forms.get(s); if (!f) forms.set(s, f = [form(s), form(sound(s))]); return f; };
const sound = s => s.replace(/ph/g, 'f').replace(/tch|sch/g, 'ch').replace(/ck|q/g, 'k').replace(/^kn/, 'n').replace(/^ts?z/, 'z').replace(/x/g, 'ks').replace(/(.)\1/g, '$1');

// How much a word of this length can be off.
const fixes = n => n < 4 ? 0 : n < 7 ? .5 : n < 10 ? 1 : 1.5;
const asks = n => n < 4 ? .5 : n < 7 ? 1 : n < 10 ? 2 : 3;

// keys: what the player may have meant (the whole answer, or just a last name). list: { key, name }.
// Returns { fix: entry } or { ask: [entries], at most two }. clear: the first is a good enough guess when time has run out.
export function closest(keys, list) {
  const best = new Map();
  for (const k of keys) { const raw = form(k), said = form(sound(k)); for (const e of list) {
    const n = Math.max(k.length, e.key.length), max = asks(n), [eRaw, eSaid] = both(e.key);
    let c = within(raw, eRaw, max);
    if (c > fixes(n)) c = Math.min(c, within(said, eSaid, max) + .5);
    const start = swap(k[0], e.key[0]) < 1 || k[0] === e.key[1] && k[1] === e.key[0];
    // The start of a long name, cut off by the clock.
    const cut = k.length >= 4 && k.length >= e.key.length * .5 && e.key.startsWith(k);
    if (cut) c = Math.min(c, max);
    if (c > max) continue;
    const old = best.get(e.name);
    if (!old || c < old.c) best.set(e.name, { e, c, sure: start && c <= fixes(n), likely: cut || start && c <= fixes(n) + .5 });
  } }
  const all = [...best.values()].sort((a, b) => a.c - b.c);
  if (!all.length) return { ask: [] };
  if (all[0].sure && !(all[1]?.c < all[0].c + .5)) return { fix: all[0].e };
  return { ask: all.filter(x => x.c <= all[0].c + .5).slice(0, 2).map(x => x.e), clear: all[0].likely && !(all[1]?.c < all[0].c + .5) };
}
