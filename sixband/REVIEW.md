# Local rebuild review

## Current three-font typography revision

Final `entry.png`: SHA-256
`671ce88b2ab3bcb0611b2db2ae4e659f3ebf8f5e3607e5a9991862ffa7aa6caa`,
340,963 bytes, 1024 by 1024. The user explicitly chose the compact square
after the exact requested type-scale trial measured 2048 by 3653.39.

Only three font families load: Playfair Display Bold for the date and all
thirteen card titles; Oswald Bold for figures, categories, pills, ribbons and
map labels; Inter for prose, sources, briefs and the footer. Inter SemiBold is
an authentic variable-font weight, with font synthesis disabled. Final sizes:
date 58px, lead 30px, medium 19px, summary 14px, brief 17px, outlet/footer 13px.
Headline leading remains 1.08 and 1.12; summaries and briefs use 1.25.

Cards now follow their content instead of fixed headline/source tracks. All
thirteen headlines fit two lines. Sources align near card bases, with exactly
5px clearance for leads and 4px for medium cards. All twenty digest outlets
align to the right edge of their respective column. The top gold rule remains.

News integrity: `edition.mjs`, `data.js`, `sources.json`, `page.js` and `art.js`
match the hashes captured before this task. Removing style blocks from the
before/after HTML yields byte-identical markup and wording. No news, claim,
source, time, number, map coordinate or illustration was rewritten.

Executed checks: `node render.mjs`, `node validate.mjs`, the focused actual-ink
audit in `.makefun-kit/typography-ink.mjs`, a fresh independent renderer/export,
and two local `node main.ts` runtime executions. Direct project audit PASS;
zero detected actual-ink overlaps or SVG label clipping; all font checks true;
zero browser/network errors. Both exported renders and both runtime copies
match the final SHA-256. Final full-size and 512/300 previews were inspected.
The initial runtime executions were Windows runs. During the authorized
submission preflight, two additional isolated Linux runs used the competition's
pinned Node image, no network, a read-only root/repository, one CPU, 512 MB,
64 processes and user 65534. Both exited 0 and produced the final image hash;
evidence is in `.makefun-kit/typography-submit-runtime.json`.

The unmodified shared quality gate remains FAIL / REVIEW_REQUIRED: 171 text
fragments are below its 14px support floor; 14 essential-scroll-height, seven
range-overlap and one SVG ancestor warnings remain. Separate painted-glyph
measurements found zero overlaps or clipping. Canonical data validation PASS;
the established generic one-line brief binding mismatch remains. This is an
explicit compact-profile limitation, not a clean shared-gate result. At 300px,
the image communicates hierarchy and scenes; all prose is intended for 1024px.

Anti-slop PASS, severity 0, zero gating hits, two advisories, no external
stylesheets.

| Guard | Hits | Action | Reason |
| --- | ---: | --- | --- |
| `safe-green-default` | 1 | Retained | Established CONFIRMED evidence color |
| `overused-font-stack` | 1 | Retained | User explicitly requested Inter |

External critics reviewed the preceding `8c3915ee...` candidate before the
final six-pixel authoring-space header clearance: Groq 62/100, Gemini 88/100.
Groq's missing-font and truncated-headline allegations conflict with loaded
font evidence and visible complete titles. Gemini's duplicate-date premise
is absent from the image; pin colors preserve their evidence meaning. Both
critics' density concerns remain relevant. These are not scores for the final
artifact, and neither a unanimous critic pass nor a leaderboard improvement
is claimed. No new source-truth research or full competition upgrade cycle was
performed. Work remains local, with the pre-existing working-tree changes
preserved. Backup: `.makefun-kit/typography-before/`.

## Earlier 20-brief readability revision

Current `entry.png`: SHA-256 `81c1f93f14173cf33392134fed50399c3dac885516b675f8c17784358f51d6a3`,
334,754 bytes. The edition now shows 33 items total: three leads, ten pictured
reports and twenty briefs in two columns of ten. Four lower-priority forum
remarks were removed. The digest switches to local Roboto Medium/SemiBold,
uses 47px authoring rows, 16.5px export headlines and 14px source labels.

Inspected `entry.png` plus the 400px and 300px previews. `node build.mjs`,
`node render.mjs` and `node validate.mjs` pass; the custom audit reports zero
geometry errors, six-continent coverage and 13 pin labels. The official
technical gate passes with deterministic reload and canonical data checks;
its generic visible-binding check still fails on the one-line brief profile.
The anti-slop detector passes with one advisory; no independent critic review
or fresh source-content verification was performed in this narrow update.
`node main.ts` produces bytes identical to `entry.png`. The local result has
not been pushed or submitted.

## Current local map refinement

Current PNG SHA-256: `0d7064796a0b75780b175e8614abbfd1c0d73b7ec9efaed5a374eff71ffba3e3`;
349,256 bytes. The world map and Middle East inset now use deep blue water,
saturated gold land, dark coastlines and white locator leader lines. The
thirteen pin coordinates, numbers and status colors are unchanged. Comparison
of unquantized renders finds zero changed pixels outside the map. Technical
gate, direct project audit and anti-slop check pass, with zero detected
geometry issues and identical reload renders. Inspected 1024px and 512px PNGs.
This remains local; the submitted b827974 artwork has not been replaced.

## Black-digest trial at d0d8524

Black-digest PNG SHA-256: `c45dcf11eec0466ee657fa268b44ae4a1357ce7cdb1c3360eec6d9631d4828b3`;
345,779 bytes. Briefs 14–37 now use a near-black background, white report copy,
gold numbers and light-gray source names. The four original evidence colors
remain, with a light outline for separation from black. CSS contrast ratios
are 17.59:1 for copy, 12.85:1 for numbers and 12.52:1 for sources. Comparison
against the b827974 unquantized render finds zero changed pixels outside the
brief digest. Technical gate, direct project audit and anti-slop check pass;
the generic binding limitation remains. Inspected 1024px and 512px exports.
This is a local styling trial only. The submission at b827974 is unchanged;
earlier external critic scores belong to the base artwork, not this variant.

## Micro correction at b827974

Micro-correction PNG SHA-256: `377b7d5093cd175243aff28eb353391f48b8bc36802a88f9b10dc1210a3ecddb`;
335,557 bytes. Only DAY IN NUMBERS references 4 and 5 were moved beside their
respective values 7 and 12. A comparison of the unquantized 2048px renders
finds zero changed pixels outside those two statistic cells. The final PNG's
global palette optimization may shift individual color values elsewhere.
Technical gate and direct project audit pass with zero detected geometry
issues. The user confirmed that 05:19/12:04 UTC were example times, so neither
was inserted; the verified 19:17 UTC on story 3 remains. The following critic
and runtime review applies to the base rebuild, not a new critic evaluation.

## Base rebuild at 6a122e3

Final artwork SHA-256: `8140e5eb9090eff03ab7f8407145e658c9e9023c783ad16d354cab201b6a7547`.
Edition: Saturday 5 December 2026. Format: 37 stories, six inhabited continents,
thirteen original pictured panels, twenty-four briefs, six bands.

## Confirmed execution evidence

- `node build.mjs`: exports 37 records, thirteen map anchors and 38 source records.
- `node G:\bounties\fast-render.mjs index.html entry.png infographic`: 2048-to-1024
  Lanczos3 render; no browser failures or out-of-canvas text.
- `node sixband/export.mjs entry.png entry.png`: RGB, sRGB-profiled PNG-24,
  335,756 bytes, below the 350,000-byte target.
- `node validate.mjs`: PASS, including rendered story copy, source references,
  all evidence colors, map number-disc separation, SVG `getBBox`, HTML
  `getBoundingClientRect`, fonts and six-band geometry.
- Unmodified shared `news-infographic-quality-gate.mjs --input index.html`:
  technical PASS; canonical consistency PASS; zero detected geometry/asset
  issues, zero browser errors, zero pin overlaps and equal fresh-reload hashes.
- Independent full renderer/export run produced the identical final SHA-256.
- Two fresh `node:22.23.4` Linux containers, with no network, read-only root and
  repository, one CPU, 512 MB, 64 processes and user 65534: both exited 0 and
  wrote exactly the committed image bytes.
- Final 1024, 512 and 300 PNGs were visually inspected. Dense digest text is
  intended for 1024px reading; the 300px output preserves overview hierarchy.

## Four sequential editorial perspectives

These are reviews by the primary operator, not four independent people.
The separate external vision critiques below provide independent opinions.

1. Editorial: checked the original report extracts, publication metadata and
   date rationale in the canonical ledger. Retained attribution for deaths,
   official statements, future plans and unverified military assertions.
   Excluded the Friday browser, Papua, Stellantis and Bolivia developments,
   plus the November worm release. Naoero is Saturday criticism of a Tuesday
   policy. Qualified unknown event clock times rather than inventing them.
2. Information design: verified the 3 + 10 + 24 count, six-band order, six
   linked numbers, two columns of twelve briefs, date footer and evidence
   legend. The user-approved compact profile is essential to fitting 1024px.
3. Art direction: inspected all thirteen new illustrations and three output
   scales. Repositioned the truck and ambulance focal objects above ribbons,
   improved amber-ribbon contrast, and separated close Gulf locators in a
   labelled inset. Drawings are symbolic, not incident photographs.
4. Competition perspective: compared the refreshed public #1 artifact with
   this original composition. The candidate has broader numbered coverage and
   thirteen distinct drawings. Its weak point is digest/medium-panel density;
   no claim is made about the contest judge's future verdict.

## Measured external critic loop

| Artifact | Groq | Gemini | Main change |
|---|---:|---:|---|
| H0 baseline | 38 | 88 | Initial new composition |
| H1 | 58 | 68 | Header/footer clearance, source fit, visible medium status |
| H2 | 58 | 82 | More digest leading and larger map zone |
| H3 | 62 | 85 | Dark amber-ribbon text, optical brief alignment, thicker legend |
| H4 retained | 92 | 88 | Geographically projected Middle East inset and separated labels |

Mistral was attempted but supplied no live vision model matching the official
pricing table, so it has no score. The four permitted improvement passes are
complete. H4 has the best combined active-critic score and passes technical QA.
Gemini remains below the requested greater-than-90 threshold: the critic gate
is **not fully cleared**. Do not describe this as unanimous critic approval.

## Critique disposition

- H0 Groq proposed a color palette, clean vectors and stronger type after
  describing a monochrome dithered image. The actual inspected PNG was colored
  and vector-based; that premise was rejected. Header/type/footers were still
  measured and repaired from deterministic evidence.
- H0 Gemini requested larger digest type, merged evidence categories and a
  different grid. Digest leading was improved; merging categories or removing
  stories conflicts with the user's explicit architecture and was rejected.
- H1 Groq requested moving location pills, adding an F1 caption and separating
  pins. The caption already existed and pills were required; the measured map
  number overlap was repaired. Gemini's 4-column/13-column description was
  inconsistent with the actual 3 + 5-by-2 grid, so no grid rewrite followed.
- H2 Groq requested geographic accuracy, a smaller date and consistent status
  banners. Projection was verified; status contrast was improved. Gemini
  requested fewer indices, grouped map callouts and a stronger evidence legend.
  Required indices stayed; callouts and legend were improved.
- H3 Groq alleged lead cropping, requested pin separation and digest spacing.
  The unmodified gate and actual PNG showed no lead text clipping; no blind
  crop change was made. Gemini requested removing DAY IN NUMBERS, stronger
  digest scanning and an inset. Required band stayed; the inset was added.
- H4 Groq requests more digest space, simpler geography and darker statuses;
  it misidentifies pin 12 as Australia and 13 as Singapore, so those geographic
  claims are not accepted. Actual 12 is Naoero and 13 is Yas Marina. Gemini
  requests removing the required evidence squares and numbers strip. Those
  architecture changes are not applied after the bounded four-pass loop.

## Gate limitations and outstanding review

The shared generic binding validator remains FAIL because it requires literal
status words and a separate caption in every one-line brief, facts wrapped as
individual text nodes, repeated visible event timestamps, and case-sensitive
map-label strings. The direct project audit checks the actual brief headlines,
source IDs, status-square colors, ribbon outcomes, linked key numbers and both
map projections instead. The shared gate is unmodified, and its
`releaseStatus: REVIEW_REQUIRED` is retained, not hidden.

No unresolved detected clipping, overlap, missing-source binding, browser or
runtime defects remain. Remaining weaknesses are dense 1024px composition,
14–15px supporting type, compact 85/54px pictures, small map numerals at 300px,
and a number of separate diplomatic statements from one forum. A technical
PASS does not verify source independence or every free-prose implication.

Anti-slop result: PASS, severity 0, zero gating hits, one advisory
`safe-green-default` hit and zero external stylesheets. The green is the
explicitly requested CONFIRMED evidence color. The initially detected
`redundant-border` (3) and `crushed-tracking` (1) were handled by the tool's
deterministic fixer; the required DATE CHECK border is explicitly retained.

## Recording, backup and publication boundary

The official `makefun record` request failed with HTTP 400 because this bounty
does not take recorded transcripts (`transcripts_witnessed=false`). It was not
activated. The original OpenCode store is discovered by bundle, with seven
project sessions and no missing parent/subagent sessions; the ordinary local
bundle includes the relevant instruction files and a declared system-prompt
export gap. No synthetic transcript was created.

Backup: `.makefun-kit/sixband-before-rebuild-7196ce7.zip`, also Git `7196ce7`.
Old layout source was not read or imported. Native patches replaced the HTML,
CSS, source ledger, renderer wrappers and runtime and wrote all new drawings.
No push, deployment or competition submission was performed.
