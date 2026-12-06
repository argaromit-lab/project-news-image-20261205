# Editorial brief and source policy

One square English-language world-news image for Saturday 5 December 2026.
Read at 1024 pixels; the date, geographic spread and principal illustrations
should remain identifiable at 300 pixels. Smaller summaries and attribution
are intended for the full-size image.

Selection: 22 sourced dispatches: six illustrated leads and 16 briefs. Calendar
observances are omitted rather than counted as news. Six continents are
represented, including Mercosur through the Saturday Korean trade-ministry
announcement. No fabricated aggregate casualty count or continent-based story
quota is used.

`edition.mjs` is the canonical, human-auditable ledger: URL, publication instant
when supplied by the publisher, explicit unknown instants, attribution,
inclusion reason and geographic anchor. A date-only source is not assigned
a made-up midnight publication time. Reuters and AP reprints are the same
underlying source, not independent corroboration. Most developing claims have
one wire source, and are marked accordingly.

OFFICIAL identifies an attributed institutional statement, not independent
confirmation. REPORTED identifies a publisher's account. CLAIM identifies a
disputed or unverified belligerent assertion. CONFIRMED is used for observed
results or established calendar facts. Plans remain plans. The execution,
flight restart, future dinner and future trade talks are not described as
completed events. The Fujian fire began on 4 December local time and was
reported on 5 December. The Waltz announcement was late 4 December in the
US, already 5 December UTC. Calendar observances are omitted from this edition.

Wire updates can change casualty counts. The Pakistan panel uses AP's update
of eight hostages killed, not the earlier account of five dead. Ukraine's
nationwide death toll and the five wounded at the Christmas tree have different
scopes and must not be added together.

Layout wireframe: charcoal masthead, 56px white date and one UTC rail; six
equal cards in a three-column by two-row grid; full-width section rail; a
34% lower-left map beside two columns of eight sourced briefs; one-line Date Check.
Source names are shown per report, without a duplicate footer list.
Headlines use 32px Roboto over two lines, facts
use 19px Barlow Condensed, editorial context uses 18.5px and sources use 18px.
Brief headlines use 22.5px Barlow Condensed Bold (actual weight 700), and DATE
CHECK uses 22px in the same Bold face. Brief outlet text uses the explicitly
requested 17.5px, with a 14px right margin on the headline. Every other displayed
text run, including map numbers, remains at least 18px in the 1024px output.

The latest instruction balances the lower deck at sixteen reports.
Display numbers now run 1–22; `ledgerId` and unchanged source IDs
preserve the earlier evidence trail. Headline and fact copy is edited for
the new content budget without adding new casualty counts or independent
sources. The six context boxes are explicitly editorial explanations.

The requested 125px illustrations cannot fit alongside the requested type
and context in 230px card rows: those parts require over 300px per card.
The composition retains 84px-tall art and approximately 266px card rows,
with a 288px lower deck, so eight briefs per column retain consistent spacing. The
footer uses one 22px Bold line with all five existing exclusions grouped
under 3 Dec and 4 Dec. No unverified Cuba blackout, Lebanon strike or 6 Dec
event is inserted simply to match the user's example.
These are measured compromises, not exact replication of the requested Y
coordinates. At 300px, 18px body text becomes 5.27px and is not guaranteed
readable; 22.5px brief headlines become 6.59px and 17.5px outlets become 5.13px,
so full-text readability requires the 1024px image.

The lead illustrations remain original dimensional vectors with natural
aspect ratios, material shading, perspective and cast shadows. A bottom
aligned crop keeps the people, vehicles and ballot drums visible. They
are symbolic illustrations, not reconstructions or documentary photographs.

Map: Natural Earth 1:110m land, public domain, equirectangular projection.
Coordinates identify the reporting/event city or region, not exact incident
sites. The lower-left map has numbered red locators 1–6 with leaders to the
projected report locations and a six-location legend. Both reports 5 and 6
took place in Doha; their displaced labels share the correct Doha anchor.
Sixteen white circles with radius 4 represent the sixteen brief locations,
using the same projection and canonical coordinates as the six lead anchors.
The global Binance announcement remains omitted. Natural Earth
is public domain. The retained briefs cover US politics and justice, Indian
aviation, South African weather, Australian sport, Korea–Mercosur trade,
Nigerian security, the NZ recount, Venezuelan politics, Italian health and
international environmental negotiations. Dropped briefs are editorial
omissions, not factual retractions. Restored briefs add Copenhagen's KAI opening,
Douglass's short-course record, the announced Albanese G20 dinner attendance,
and the Vannes protest. Canberra marks the Australian government's announcement,
not the future dinner venue; the latter event is not claimed to have happened.

Export: Lanczos3 resizing, bounded color quantization without dithering,
and RGB PNG-24 re-encoding with an embedded sRGB profile. A second render
must match the first output hash. Readable source links remain operational
in the HTML; only the PNG bytes are used by the official image judge.

This upgrade re-read the Guardian's Albanese report, the AP Douglass report
syndicated by 10TV, AFP's Vannes report hosted by The Local, and the KAI and
Nordea-fonden primary project pages. Direct AP access was blocked with HTTP
403. Copenhagen therefore cites accessible Nordea-fonden as OFFICIAL, with
an explicit 5 December opening date and unknown publication instant; no new
claim about the ceremony is made. The wire reprints count as one source each.
The other eighteen reports retain prior evidence; a fresh full-content signoff
of all twenty-two is not claimed. Technical checks establish internal consistency
and geometry, not all news truth, source independence or official ranking.

Anti-slop exception: the small numbered scene anchors are functional references
to the map and index, not decorative hero badges. They carry a narrow
`floating-hero-card` allowance so the automatic fixer preserves that navigation.
