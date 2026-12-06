# Saturday 5 December 2026: 33 stories in six bands

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/argaromit-lab/project-news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/argaromit-lab/project-news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

An original square world-news broadsheet: 33 sourced items across six inhabited
continents, thirteen newly drawn SVG panels, a Natural Earth locator map and
20 one-line briefs. The six bands are the charcoal date masthead,
linked key numbers, three leads, ten medium cards, integrated map/digest and
the two-part date/evidence footer.

## Offline competition runtime

```sh
node main.ts
```

The Node standard-library entrypoint writes the committed `entry.png` to
`/output/entry.png`, or to `MAKEFUN_OUTPUT_DIR` when specified. It uses no
network, dependencies, fonts or browser at runtime. Both isolated runs must
produce byte-identical images.

## Build and inspect

```sh
node build.mjs
node G:\bounties\fast-render.mjs index.html entry.png infographic
node sixband/export.mjs entry.png entry.png
node validate.mjs
node "C:\Users\RYZEN 7\.config\opencode\scripts\news-infographic-quality-gate.mjs" --input index.html
```

On PowerShell, quote the quality-gate path containing a space. `node render.mjs`
also runs the renderer and RGB/sRGB export in sequence. Build-time Playwright
and Sharp are resolved from the existing shared Windows installation, never
installed in the competition runtime.

`sixband/edition.mjs` is the canonical source ledger. `sixband/build.mjs` exports
it to `sixband/data.js` with geographic data for the locally openable HTML.
All markup, CSS and illustrations were written anew. The prior edition is
preserved in Git at `7196ce7` and in the ignored local backup archive.

## Reading and evidence policy

The edition window is Saturday 5 December, 00:00–24:00 UTC. Sources were checked
through 6 December at 12:30 UTC; a retrospective report may corroborate a
documented Saturday event. Unknown event clock times stay unknown. The footer
distinguishes Friday announcements and the Tuesday Naoero order from new
Saturday developments. An official statement is an authority's own word;
it is not independent verification of every assertion in that statement.

The user confirmed compact 1024 mode after a full-size three-font trial
required a taller page. Playfair Display Bold carries the date and all thirteen
card headlines; Oswald Bold carries figures, categories, location pills and
evidence ribbons; Inter carries the remaining copy, with real SemiBold for
briefs. Final sizes are 58px for the date, 30px for lead headlines, 19px for
medium headlines, 14px for summaries, 17px for briefs and 13px for their
right-aligned outlets and the footer. Source lines sit 4–5px above card bases.
All 33 news records and the visible wording were preserved. The twenty briefs
remain in two columns of ten. Pictures are 78px and 52px high. The digest is
intended for 1024px reading; 300px preserves the hierarchy and scenes. The
shared gate's 14px supporting-text floor remains an explicit compact-profile
limitation, not a claim that every brief is readable at thumbnail size.

Technical rendering, canonical consistency, visible bindings and editorial
judgment are separate checks. The shared gate expects repeated literal status
words and captions in briefs; this edition intentionally uses evidence-color
squares and a one-line digest, which `sixband/audit.mjs` verifies directly.
Shared-gate limitations and independent critic scores are recorded honestly
in the local review report. No leaderboard result is implied by a local test.

The official recording command is unavailable for this bounty (HTTP 400,
`transcripts_witnessed=false`). The actual OpenCode store remains the source
for the ordinary transcript bundle. Nothing is pushed or submitted by the
build, render or validation commands.

MIT licensed; see `assets/PROVENANCE.md` and `EDITORIAL.md`.
