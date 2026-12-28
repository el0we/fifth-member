# Of a Kind

Live at https://playofakind.com. The old addresses, `ofakind.elowe.co` and `fifthmember.elowe.co`, forward there and bring each player's saved results along, so keep them connected. The game used to be called Fifth Member. The repo, the Worker and its database keep the name `fifth-member`, because renaming the Worker would start a new, empty database. `fifthmember.elowe.co` forwards to the new address and brings each player's streak along.

A daily puzzle. Sort 16 names into four groups of four. Each match starts a 30-second clock to name a fifth. Rarer answers score more.

## Put it online

1. In the Cloudflare dashboard, open **Workers & Pages**, choose **Create application**, then **GitHub**, and pick this repo.
2. Keep the project name `fifth-member`. It has to match `name` in `wrangler.jsonc`.
3. Leave the build command empty, or use `npm test` so a broken puzzle can't go live. The deploy command is `npx wrangler deploy`.
4. Choose **Save and Deploy**.

The database is created on the first deploy, and the game creates its own tables. Every push to `main` then goes live.

## Run it on your computer

```
npm install
npm run dev
npm test
```

## Add a puzzle

Append a line to `src/puzzles.js`: four categories, four names each. Run `npm test`, which fails if a puzzle has more than one solution. Add new puzzles to the end, because reordering them changes today's puzzle. After the last one, the game starts over from the first one with four groups.

Categories and their answers are in `src/categories.js`. The gods and car brands lists are open-ended, so add any valid answers players report.

### Puzzle maker

`maker.html` and `maker/app.js` are a private authoring page that runs as a Claude artifact. It is not part of the public site. It builds puzzles with the same code the tests use (`src/make.js`), and Claude can write new topic lists there. Check those lists before using them.

## The last group

The last four names need no sorting, so their clock starts by itself a few seconds after the third result. That leaves no untimed moment to look up an answer. A player can still work out an earlier group and look it up before checking it.

## How scoring works

- Sorting starts at 100. A wrong group costs 20 and a hint costs 40.
- A fifth scores 10, 30, 50, 75 or 100.
- Scores use the estimated tiers until 30 people have answered that group that day. After that, they use the share of earlier players who gave the same answer. The threshold is `MIN_ANSWERS` in `src/game.js`.
- Small typing slips are fixed (`src/spell.js`). Bigger ones ask "Did you mean...?", and a clear best guess counts if the clock runs out. The tests check that random typing almost never lands.
- A player's first valid answer is final. Its score doesn't change later.

## Awards and saved streaks

Awards are worked out in `public/awards.js` from finished daily games. Clean Sort and Four for Four need four groups.

Save my streak stores a player's results in the `saves` table under their random ID, and their private link is `/#s=<that ID>`. Opening it on another device shows the saved streak and asks before changing anything. After that, both devices add new results to the same copy. The first result saved for a day stays. This only happens for players who create a link.

## Archive

Players can open any earlier day from the menu. Those games send `past: true`: they are scored, but don't touch streaks, answer counts or player numbers. Rejected answers from archive games are still collected.

## Test version

`/try` is a trial of the next rules: four groups, and matching one starts a 30-second clock to name a single rare fifth, with a free hint. `/try/?twist` adds a condition to each fifth, revealed when the clock starts. It uses the seven puzzles in `TRIALS`, a week that gets harder from Monday to Sunday with one to three topics from `src/abstract.js` each. It saves no plays, only refused answers (they show on the stats page), and isn't linked from the game. Feedback sent there starts with `[Test version]` on the stats page. Its files are `public/try/`, `src/try.js` and `src/twist.js`.

## Stats page

`/stats` shows players, finish and return rates, puzzle difficulty, popular answers, rejected answers and player feedback. Only people allowed by the `fifthmember` application in Cloudflare Access can open it. To set that up again:

1. In Cloudflare, open **Zero Trust > Access controls > Applications**, choose **Create new application**, then **Self-hosted and private**.
2. Add a public hostname: domain `playofakind.com`, path `stats`.
3. Add an Allow policy with your own email address only.
4. Copy the application's **AUD tag** into `ACCESS_AUD` in `wrangler.jsonc`, and your team address (`https://<team>.cloudflareaccess.com`, no slash at the end) into `ACCESS_TEAM_URL`. Push.

If the game moves to another domain, update `routes` in `wrangler.jsonc` and add that domain with the path `stats` to the same application.

## What is stored

`/about` and `/privacy` describe this to players. Update `public/privacy.html` whenever it changes.

A random ID kept in the player's browser, with that player's progress, score and valid answers for each day. Rejected answers are stored without the ID and deleted after 30 days. Feedback messages are stored without the ID and kept until you delete them from the `feedback` table. For players who create a saved link, their daily scores, awards data and last finished game, kept until you delete them. No names, emails or IP addresses.

## Known limits

- The timer and sorting score run in the browser, so a determined player could cheat. Fix this before adding a leaderboard.
- There is no rate limiting yet, so someone could skew the answer counts. Add a Cloudflare rate limiting rule on `/api/*` before promoting the game widely.
- Results sent by Save my streak come from the browser, so awards could be faked. They are only shown to the player.
- A saved link can't be cancelled, and anyone who has it can use it. To remove a saved copy, delete its row from the `saves` table.

## Topics from Wikidata

1. The "Collect topics" action runs `tools/fetch-topics.mjs` and saves raw lists with yearly Wikipedia views to the `topic-data` branch.
2. `node tools/clean-topics.mjs <topic-data folder> <output folder>` drops wrong answers, fixes names, adds well-known answers Wikidata missed and sets the five rarity tiers. The two easiest tiers are chosen by hand.
3. The results go into the puzzle maker to be reviewed. Nothing reaches the game until a topic is added to `src/categories.js` and used in an approved puzzle.
