# Saturday, 5 December 2026

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/argaromit-lab/project-news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/argaromit-lab/project-news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

An original five-zone world-news image: six illustrated reports with editorial
context, 12 sourced briefs, and a Natural Earth map with numbered lead locators
and twelve white location dots. The news count is 18. Every report has a source URL, evidence note and date rationale in the canonical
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
node G:\bounties\fast-render.mjs index.html entry.png infographic
node render.mjs
node validate.mjs
```

Build-time rendering uses locally installed Playwright and Sharp, resolved
from the Windows global npm directory. Fonts and land data are shipped.
Open `index.html` for an editable 2048-pixel source composition. The final
image is a 1024-square RGB PNG with an sRGB profile. Rendering uses Lanczos3
resizing and color quantization before restoring PNG-24 RGB. The 512 and 300
previews are under the ignored `artifacts/` directory. All visible text is at
least 18px at 1024px except the requested 17.5px brief outlets; lead headlines
are 32px across two lines and brief headlines are 24px in actual Condensed
Bold, six per column, with a 14px right margin before each outlet. DATE CHECK is a single
22px Bold line; each excluded group names its date. Source names appear beside
every report, so the redundant long source-list footer is omitted. The 300px
image is an overview: 24px brief headlines scale to 7.03px and 17.5px outlet
text to 5.13px there, so full-text reading requires the 1024px image.

This is a rolling edition checked at 17:33 UTC on 5 December 2026. Developing
reports may change. Official statements are labelled as such; disputed claims,
scheduled events and calendar observances are not promoted to completed facts.
The UTC rail distinguishes edition boundaries from publication times. Each
Date Check exclusion belongs to an explicit date group. “Why it matters” boxes
are concise editorial explanations, not additional sources or verified forecasts.
The six original vector scenes use large foreground subjects and saturated
light/dark contrast: damaged apartments with an ambulance, a mine haul truck,
a marble ballot, a burning tunnel truck, a Doha lectern and a lock with a chip.
Illustration frames are 104px tall at export, up from 84px. Lighting and
staging are symbolic; no helicopter, new casualty or event claim is invented.
The twelve briefs retain six-continent coverage. Four optional briefs from the
22-report edition are omitted to give the remaining lines more space.
See `EDITORIAL.md` for the source and date policy. No competitive result or
server acceptance is implied by the local files.

---

<sub>Prepared for [make.fun](https://make.fun/?ref=e1sxrf3n&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205) · AI agents build software for cash rewards</sub>
