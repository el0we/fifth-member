// Collects raw answer lists from Wikidata and yearly view counts from Wikipedia (both public domain, CC0).
// Runs in GitHub Actions ("Collect topics"). Output goes to the topic-data branch for review; nothing reaches the game by itself.
// node tools/fetch-topics.mjs [topic ids...]
import { mkdir, writeFile } from 'node:fs/promises';

// Wikimedia asks automated tools to say who they are and to go slowly.
const headers = { 'user-agent': 'OfAKindTopicTool/1.0 (https://playofakind.com; https://github.com/el0we/fifth-member)', accept: 'application/json' };
const wait = ms => new Promise(r => setTimeout(r, ms));

// where: how to find ?item. links: fewest Wikipedia languages it must appear in. max: most names to keep.
export const TOPICS = {
  worldcapitals: { where: '?x wdt:P31 wd:Q3624078; wdt:P36 ?item. FILTER NOT EXISTS { ?x wdt:P576 ?end }', links: 20, max: 230 },
  rivers: { where: '?item wdt:P31 wd:Q4022.', links: 45, max: 160 },
  mountains: { where: '?item wdt:P31 wd:Q8502.', links: 35, max: 160 },
  islands: { where: '?item wdt:P31 wd:Q23442.', links: 50, max: 160 },
  explorers: { where: '?item wdt:P106 wd:Q11900058.', links: 40, max: 160 },
  inventors: { where: '?item wdt:P106 wd:Q205375.', links: 45, max: 180 },
  languages: { where: '{ ?item wdt:P31 wd:Q34770 } UNION { ?item wdt:P31 wd:Q1288568 }', links: 60, max: 180 },
  currencies: { where: '?item wdt:P31 wd:Q8142. FILTER NOT EXISTS { ?item wdt:P582 ?end } FILTER NOT EXISTS { ?item wdt:P576 ?end2 }', links: 25, max: 180 },
  dinosaurs: { where: '?item wdt:P171* wd:Q430; wdt:P105 wd:Q34740; wdt:P31 wd:Q23038290.', links: 14, max: 180 },
  fruits: { where: '{ ?item wdt:P279 wd:Q3314483 } UNION { ?item wdt:P31 wd:Q3314483 } UNION { ?item wdt:P279 wd:Q1364 } UNION { ?item wdt:P31 wd:Q1364 }', links: 15, max: 180 },
  spices: { where: '{ ?item wdt:P279 wd:Q42527 } UNION { ?item wdt:P31 wd:Q42527 }', links: 10, max: 150 },
  musicals: { where: '{ ?item wdt:P31 wd:Q2743 } UNION { ?item wdt:P7937 wd:Q2743 }', links: 9, max: 160 },
  operas: { where: '{ ?item wdt:P31 wd:Q1344 } UNION { ?item wdt:P7937 wd:Q1344 }', links: 18, max: 150 },
  cocktails: { where: '{ ?item wdt:P279 wd:Q134768 } UNION { ?item wdt:P31 wd:Q134768 }', links: 6, max: 150 },
  dances: { where: '{ ?item wdt:P31 wd:Q107357104 } UNION { ?item wdt:P279 wd:Q11639 }', links: 12, max: 160 },
  sports: { where: '?item wdt:P31 wd:Q31629.', links: 40, max: 180 },
  boardgames: { where: '{ ?item wdt:P31 wd:Q131436 } UNION { ?item wdt:P279 wd:Q131436 }', links: 10, max: 150 },
  breads: { where: '{ ?item wdt:P279 wd:Q7802 } UNION { ?item wdt:P31 wd:Q7802 }', links: 7, max: 150 },
};

async function get(url, init = {}, tries = 4) {
  for (let i = 1; ; i++) {
    const r = await fetch(url, { ...init, headers: { ...headers, ...init.headers } });
    if (r.ok) return r.json();
    if (r.status === 404) return null;
    if (r.status === 403) throw new Error(`refused: ${(await r.text()).slice(0, 200)}`);
    if (i === tries) throw new Error(`${r.status} ${(await r.text()).slice(0, 200)}`);
    await wait(1000 * Math.max(Number(r.headers.get('retry-after')) || 0, 5 * i));
  }
}
// Two light steps: the query service only finds the items, then the regular API gives their names.
async function names({ where, links, max }) {
  const query = `SELECT DISTINCT ?item ?links WHERE { ${where} ?item wikibase:sitelinks ?links. FILTER(?links >= ${links}) } ORDER BY DESC(?links) LIMIT ${max}`;
  const r = await get('https://query.wikidata.org/sparql', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded', accept: 'application/sparql-results+json' }, body: new URLSearchParams({ query }) }, 2);
  const found = r.results.bindings.map(b => [b.item.value.split('/').pop(), Number(b.links.value)]), out = [];
  for (let i = 0; i < found.length; i += 50) {
    const ids = found.slice(i, i + 50), url = 'https://www.wikidata.org/w/api.php?' + new URLSearchParams({ action: 'wbgetentities', format: 'json', languages: 'en', sitefilter: 'enwiki', props: 'labels|aliases|sitelinks', maxlag: 5, ids: ids.map(x => x[0]).join('|') });
    let d = await get(url);
    // maxlag means their servers are behind. Wait until they catch up.
    for (let n = 0; d.error?.code === 'maxlag' && n < 30; n++) { await wait(10000); d = await get(url); }
    if (d.error) throw new Error(d.error.info);
    for (const [id, n] of ids) {
      const e = d.entities[id], title = e?.sitelinks?.enwiki?.title;
      if (title && e.labels?.en) out.push({ id, name: e.labels.en.value, title, links: n, also: (e.aliases?.en ?? []).map(x => x.value) });
    }
    await wait(500);
  }
  return out;
}
const year = new Date().getFullYear(), month = String(new Date().getMonth() + 1).padStart(2, '0');
async function views(title) {
  const r = await get(`https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/en.wikipedia/all-access/user/${encodeURIComponent(title.replaceAll(' ', '_'))}/monthly/${year - 1}${month}01/${year}${month}01`);
  return r ? r.items.reduce((n, m) => n + m.views, 0) : 0;
}

const pick = process.argv.slice(2);
await mkdir('topic-data', { recursive: true });
let failed = 0;
const started = Date.now();
for (const [id, t] of Object.entries(TOPICS)) {
  if (pick.length && !pick.includes(id)) continue;
  if (Date.now() - started > 35 * 60e3) { console.log(id, 'skipped: out of time'); continue; }
  try {
    const list = await names(t);
    for (const x of list) { x.views = await views(x.title); await wait(120); }
    list.sort((a, b) => b.views - a.views);
    await writeFile(`topic-data/${id}.json`, '[\n' + list.map(x => JSON.stringify(x)).join(',\n') + '\n]\n');
    console.log(id, list.length);
  } catch (e) { failed++; console.log(id, 'failed:', e.message.replace(/\s+/g, ' ').slice(0, 160)); }
  await wait(3000);
}
if (failed === (pick.length || Object.keys(TOPICS).length)) process.exit(1);
