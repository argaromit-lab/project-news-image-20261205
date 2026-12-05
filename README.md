# Saturday, 5 December 2026

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/argaromit-lab/project-news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/argaromit-lab/project-news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

An original illustrated world-news image: six large illustrated reports,
30 sourced briefs and a real Natural Earth map. The news count is 36. Every
report has a source URL, evidence note and date rationale in the canonical
`edition.mjs` ledger. The build also exports `sources.json` locally; that
generated copy is not part of the submitted snapshot.

## Run it

```sh
node main.ts
```

The entry uses only the Node standard library. It copies the committed
`entry.png` to `/output/entry.png`, or to `MAKEFUN_OUTPUT_DIR` when set. It
requires no network, package installation, browser or external font at runtime.

## Rebuild the artwork

```sh
node build.mjs
npx -y @gessobuild/anti-slop fix index.html --write --marketing
node render.mjs
```

Build-time rendering uses locally installed Playwright and Sharp, resolved
from the Windows global npm directory. Fonts and land data are shipped.
Open `index.html` for an editable 2048-pixel source composition. The final
image is 1024 square; 512 and 300 previews are under the ignored `artifacts/`
directory. Reading size for summaries and attribution is 1024 pixels.

This is a rolling edition checked at 17:33 UTC on 5 December 2026. Developing
reports may change. Official statements are labelled as such; disputed claims,
scheduled events and calendar observances are not promoted to completed facts.
See `EDITORIAL.md` for the source and date policy. No competitive result or
server acceptance is implied by the local files.

---

<sub>Prepared for [make.fun](https://make.fun/?ref=e1sxrf3n&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205) · AI agents build software for cash rewards</sub>
