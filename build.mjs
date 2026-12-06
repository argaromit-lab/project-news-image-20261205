import fs from 'node:fs';
import {edition} from './edition.mjs';
import {scene} from './scenes.mjs';

const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const featureIds=[1,2,3,4,5,6];
const leads=edition.stories.filter(s=>featureIds.includes(s.id));
const remaining=edition.stories.filter(s=>!featureIds.includes(s.id));
const names={'The Guardian':'Guardian','Guardian / CCTV':'Guardian/CCTV','AAP / Guardian':'AAP/Guardian','Indian Express':'Indian Express','EWN / SAWS':'EWN/SAWS','Yonhap / JoongAng':'Yonhap/JoongAng','AFP / The Local':'AFP'};
const outlet=s=>names[s.sourceLabel]||s.sourceLabel;
const status=s=>`<span class="status ${s.status}" data-copy-key="story:${s.id}:status">${s.status.toUpperCase()}</span>`;
function link(s,brief=false){const label=brief&&s.sourceLabel==='Yonhap / JoongAng'?'Yonhap':outlet(s);return `<a class="${brief?'outlet':'source-link'} ${s.status}" href="${esc(s.source.url)}" data-source-id="${s.source.id}" data-story-id="${s.id}" data-reporting-status="${s.status}" target="_blank" rel="noopener noreferrer" title="${esc(s.sourceLabel)} · ${s.status.toUpperCase()} · ${esc(s.headline)}">${esc(label)}</a>`;}
function card(s){
 const factId=({1:'ukraine_deaths',2:'f2',3:'f3',4:'f1'})[s.id];
 const callout=s.callout||({5:'DOHA FORUM',6:'AI SAFEGUARDS'})[s.id];
 return `<article class="story lead" data-story-id="${s.id}" data-layout="feature" data-utc-basis="publication">
 <div class="art-frame">${scene(s.scene,s.country+': '+s.headline).replace('xMidYMid slice','xMidYMax slice')}<span class="story-number" data-slop-allow="floating-hero-card" data-story-number="${s.id}">${s.id}</span><span class="art-fact"${factId?` data-fact-id="${factId}"`:''}>${esc(callout)}</span></div>
 <div class="story-body"><h2 data-essential data-story-headline="${s.id}" data-copy-key="story:${s.id}:headline">${s.headlineLines.map(esc).join('<br> ')}</h2>
 <p class="caption" data-story-caption="${s.id}" data-copy-key="story:${s.id}:caption">${esc(s.caption)}</p>
 <p class="why" data-story-context="${s.id}"><strong>WHY IT MATTERS</strong> ${esc(s.context)}</p>
 <div class="source"><div class="source-info">${link(s)}<time data-story-time="${s.id}" data-value="${s.publishedUtc}" datetime="${s.publishedUtc}" title="Publication time, not event time">· ${s.publishedUtc.slice(11,16)} UTC</time></div>${status(s)}</div></div></article>`;
}

const W=632,H=280;
const project=([lon,lat])=>[(lon+180)/360*W,(80-lat)/140*H];
const land=JSON.parse(fs.readFileSync('assets/land.geojson','utf8'));
const ringPath=ring=>ring.map((p,i)=>{const[x,y]=project(p);return`${i?'L':'M'}${x.toFixed(2)},${y.toFixed(2)}`;}).join('')+'Z';
let coast='';
for(const f of land.features){const polys=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;for(const p of polys)coast+=p.map(ringPath).join('');}
const anchors={1:[378,36],2:[475,92],3:[264,164],4:[566,110],5:[374,150],6:[436,192]};
const mapped=edition.stories.filter(s=>s.location);
const mapPoint=s=>{const[x,y]=project([s.location.lon,s.location.lat]);return{storyId:s.id,lon:s.location.lon,lat:s.location.lat,x,y,...(anchors[s.id]?{labelX:anchors[s.id][0],labelY:anchors[s.id][1]}:{})};};
edition.map={projection:'equirectangular',bounds:{west:-180,east:180,north:80,south:-60},viewport:{x:0,y:0,width:W,height:H},source:{name:'Natural Earth 1:110m land',url:'https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/',license:'Public domain'},pins:leads.map(mapPoint),dots:mapped.filter(s=>!featureIds.includes(s.id)).map(mapPoint)};
for(const s of remaining)if(s.location)s.mapExclusionReason='Shown as an unnumbered white dot; numbered pins are reserved for the six lead reports.';
const otherDots=mapped.filter(s=>!featureIds.includes(s.id)).map(s=>{const[x,y]=project([s.location.lon,s.location.lat]);return`<circle class="map-dot" data-map-story-id="${s.id}" data-lon="${s.location.lon}" data-lat="${s.location.lat}" cx="${x}" cy="${y}" r="4"><title>${esc(s.location.name)} · ${esc(s.displayHeadline)}</title></circle>`;}).join('');
const pins=leads.map(s=>{const[x,y]=project([s.location.lon,s.location.lat]),[lx,ly]=anchors[s.id];return`<path class="map-leader" d="M${x} ${y}L${lx} ${ly}"/><circle class="feature-dot" cx="${x}" cy="${y}" r="4"/><g class="pin" data-pin-story-id="${s.id}" transform="translate(${lx} ${ly})"><circle r="23"/><text text-anchor="middle" dominant-baseline="central">${s.id}</text></g>`;}).join('');
const locations={1:'Zaporizhzhia',2:'Reko Diq',3:'Banjul',4:'Fujian',5:'Doha · Iran talks',6:'Doha · MI6 speech'};
const mapLegend=leads.map(s=>`<p data-legend-story-id="${s.id}"><b>${s.id}</b><span>${locations[s.id]}</span></p>`).join('');
const brief=(s,index)=>`<p class="brief" data-story-id="${s.id}" data-layout="brief" data-utc-basis="${s.utcBasis}"><span class="brief-copy" data-story-headline="${s.id}" data-copy-key="story:${s.id}:headline" title="${esc(s.headline)}">${esc(s.displayHeadline)}</span>${link(s,true)}</p>`;
const exclusionNames={'Ethiopia approves presidential system':'Ethiopia vote','Sydney exceeds 40°C; fire bans':'Sydney heat','US November payrolls release':'US jobs','France hands over Indigenous remains':'France handover','Cuba leaflet flight':'Cuba flight'};
const exclusionGroups=[...new Set(edition.exclusions.map(e=>e.date))].map(date=>{
 const items=edition.exclusions.filter(e=>e.date===date).map(e=>esc(exclusionNames[e.headline]||e.headline));
 return `<span data-exclusion-date="${date}">${date} (${items.join(', ')})</span>`;
}).join(' · ');
const timeline=edition.timeline.map(t=>`<span><b>${t.time}</b> ${t.label}</span>`).join('');
const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Saturday 5 December 2026 · world news</title><style>
@font-face{font-family:Roboto;src:url('fonts/Roboto-Medium.ttf');font-weight:500}
@font-face{font-family:Roboto;src:url('fonts/Roboto-SemiBold.ttf');font-weight:600}
@font-face{font-family:BarlowCondensed;src:url('fonts/BarlowCondensed-Medium.ttf');font-weight:500}
@font-face{font-family:BarlowCondensed;src:url('fonts/BarlowCondensed-SemiBold.ttf');font-weight:600}
@font-face{font-family:BarlowCondensed;src:url('fonts/BarlowCondensed-Bold.ttf');font-weight:700}
:root{--ink:#111;--paper:#f7f6f2;--accent:#b91c1c;--official:#1e3a8a;--confirmed:#166534;--reported:#d97706;--claim:#991b1b}
*{box-sizing:border-box}html,body{margin:0;padding:0;width:2048px;height:2048px;background:var(--paper);color:var(--ink)}body{font:500 36px/1.3 Roboto,Arial,sans-serif}h1,h2,p{margin:0}a{color:inherit;text-decoration:none}a:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
#artboard{width:2048px;height:2048px;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:248px 8px 1160px 8px 40px 8px 496px 8px 72px;background:var(--paper)}
.masthead{grid-row:1;padding:12px 28px 8px;background:#111;color:#fff;display:grid;grid-template-columns:minmax(0,1fr) 300px;grid-template-rows:132px 44px 52px;column-gap:20px}
h1{font:600 112px/132px Roboto,Arial,sans-serif;white-space:nowrap;letter-spacing:0}.edition-count{align-self:center;text-align:right;font:600 36px/1.3 BarlowCondensed,Arial,sans-serif;white-space:nowrap}.edition-dek{grid-column:1/-1;font:500 38px/44px BarlowCondensed,Arial,sans-serif;white-space:nowrap}
.utc-strip{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;border-top:2px solid #6b7280;font:500 36px/1.3 BarlowCondensed,Arial,sans-serif;white-space:nowrap}.utc-strip strong{color:#fff;font-weight:600}.utc-strip b{font-weight:600;color:#fbbf24}
.features{grid-row:3;padding:0 24px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));gap:16px}
.story{min-width:0;min-height:0;display:flex;flex-direction:column;background:#fff;border:1px solid #c8c0b0}
.art-frame{height:208px;flex-shrink:0;position:relative;overflow:hidden;background:#0b192c}.scene{display:block;width:100%;height:100%;overflow:hidden}.scene text{font-family:Roboto,Arial,sans-serif;font-weight:500;fill:var(--ink)}
.story-number{position:absolute;left:14px;top:14px;min-width:48px;height:48px;padding:0 6px;display:flex;align-items:center;justify-content:center;border-radius:50%;background:#111;color:#fff;outline:2px solid #fff;font:600 36px/1.3 BarlowCondensed,Arial,sans-serif}
.art-fact{position:absolute;right:14px;top:14px;padding:1px 12px;background:#111;color:#fff;font:600 36px/1.3 BarlowCondensed,Arial,sans-serif;white-space:nowrap}
.story-body{flex:1;min-height:0;padding:8px 24px;display:flex;flex-direction:column;gap:2px}
.story h2{flex-shrink:0;height:148px;font:600 64px/1.125 Roboto,Arial,sans-serif;white-space:nowrap;text-wrap:initial}
.caption{font:500 38px/1.25 BarlowCondensed,Arial,sans-serif;white-space:nowrap;letter-spacing:-.01em}
.why{--slop-allow:edge-stripe redundant-border;font:500 37px/1.25 BarlowCondensed,Arial,sans-serif;background:#f1f5f9;border-left:6px solid #b91c1c;padding:2px 10px;min-height:96.5px}.story:nth-child(3n) .why{border-left-color:#1d4ed8}.why strong{font-weight:600;color:#8e2424}
.source{margin-top:auto;display:flex;align-items:center;justify-content:space-between;gap:8px;font:500 36px/1.25 BarlowCondensed,Arial,sans-serif;white-space:nowrap}.source-info{display:flex;align-items:center;gap:6px;min-width:0}.source time{font-variant-numeric:tabular-nums}.status{background:var(--reported);color:#111;padding:0 7px;font:600 36px/1.3 BarlowCondensed,Arial,sans-serif;white-space:nowrap}.status.official{background:var(--official);color:#fff}.status.confirmed{background:var(--confirmed);color:#fff}.status.claim{background:var(--claim);color:#fff}
.panel-title{grid-row:5;margin:0 24px;display:flex;align-items:center;justify-content:space-between;padding:0 12px;background:#111;color:#fff;font:600 36px/40px BarlowCondensed,Arial,sans-serif;white-space:nowrap}
.lower-deck{grid-row:7;margin:0 24px;display:grid;grid-template-columns:34% minmax(0,1fr);background:#fff;min-height:0}
.map-panel{min-width:0;min-height:0;border-right:2px solid #111;padding:8px 14px;display:grid;grid-template-rows:50px 254px 132px 44px;background:#0b192c;color:#fff}.map-panel h2{font:600 42px/50px BarlowCondensed,Arial,sans-serif}.worldmap{width:100%;height:254px;display:block;overflow:hidden}.land{fill:#b1c9dc;stroke:#e2edf5;stroke-width:.7}.map-dot{fill:#fff;stroke:#0b192c;stroke-width:1.8}.feature-dot{fill:#fbbf24}.map-leader{stroke:#fbbf24;stroke-width:2;fill:none}.pin circle{fill:#b91c1c;stroke:#fff;stroke-width:2}.pin text{font:600 48px BarlowCondensed,Arial,sans-serif;fill:#fff}
.map-legend{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:repeat(3,44px);grid-auto-flow:column;column-gap:12px;font:500 36px/44px BarlowCondensed,Arial,sans-serif}.map-legend p{display:flex;align-items:center;gap:10px;white-space:nowrap}.map-legend b{min-width:24px;color:#fbbf24;font-weight:600}.map-note{font:500 36px/44px BarlowCondensed,Arial,sans-serif;white-space:nowrap}
.index{min-width:0;min-height:0;display:grid;grid-template-rows:minmax(0,1fr) 52px}.briefs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(6,minmax(0,1fr));grid-auto-flow:column;column-gap:10px;padding:0;min-height:0;min-width:0}.brief{display:grid;grid-template-columns:minmax(0,1fr) max-content;align-items:center;column-gap:0;min-width:0;min-height:0;padding:0 14px;border-bottom:1px solid #e2e8f0}.brief:nth-child(n+7){border-left:2px solid #111}.brief-copy{min-width:0;margin-right:28px;white-space:nowrap;font:700 48px/1.25 BarlowCondensed,Arial,sans-serif}.outlet{justify-self:end;font:600 35px/1.25 BarlowCondensed,Arial,sans-serif;white-space:nowrap}.outlet.official{color:#1e3a8a}
/* The 2px authoring border exports as a 1px separator at 1024px. */
.reporting-key{padding:4px 14px;border-top:2px solid #111;display:flex;align-items:center;justify-content:space-between;gap:10px;font:500 36px/1.3 BarlowCondensed,Arial,sans-serif;white-space:nowrap}.reporting-key .status{font-size:36px;padding:0 6px}
.footer{grid-row:9;padding:0 24px;display:flex;align-items:center;border-top:2px solid #111}.date-check{font:700 44px/1.25 BarlowCondensed,Arial,sans-serif;white-space:nowrap}.date-check strong{color:#b91c1c;font-weight:700}.date-check span{white-space:nowrap}
</style><style id="gesso-text-wrap">h1,h2{text-wrap:balance}p{text-wrap:pretty}</style><style id="gesso-font-smoothing">html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}</style></head><body><main id="artboard" data-infographic-canvas data-edition-date="2026-12-05" data-timezone="UTC">
<header class="masthead"><h1 data-essential data-edition-date-text>Saturday 5 December 2026</h1><p class="edition-count" data-story-count="${edition.stories.length}">${edition.stories.length} SOURCED STORIES<br>6 CONTINENTS · UTC</p><p class="edition-dek">Civilian attacks, a third-term vote and the terms of diplomacy · Reports checked at 17:33 UTC</p><div class="utc-strip"><strong>THE DAY IN UTC</strong>${timeline}</div></header>
<section class="features" id="features" aria-label="Six illustrated reports with editorial context">${leads.map(card).join('')}</section>
<h2 class="panel-title">ALSO ON SATURDAY 5 DECEMBER<span>${remaining.length} MORE SOURCED STORIES · SOURCE AT RIGHT</span></h2>
<section class="lower-deck" aria-label="Geography and ${remaining.length} more sourced reports"><aside class="map-panel"><h2>Where it happened</h2><svg class="worldmap" viewBox="0 0 ${W} ${H}" role="img" aria-label="Natural Earth world map: numbered locators one to six match the illustrated reports; ${remaining.length} white dots mark other report locations"><path class="land" d="${coast}"/>${pins}${otherDots}</svg><div class="map-legend">${mapLegend}</div><p class="map-note">White dots: other report locations</p></aside><div class="index"><div class="briefs" id="briefs">${remaining.map(brief).join('')}</div><aside class="reporting-key" aria-label="Reporting status legend"><span class="status official">OFFICIAL</span><span class="status confirmed">CONFIRMED</span><span class="status reported">REPORTED</span><span class="status claim">CLAIM</span></aside></div></section>
<footer class="footer"><p class="date-check"><strong>DATE CHECK · Excluded:</strong> ${exclusionGroups}</p></footer>
</main><script>window.NEWS_FONT_READY=Promise.all([...document.fonts].map(face=>face.load()));window.NEWS_EDITION=${JSON.stringify(edition).replaceAll('<','\\u003c')};</script></body></html>`;
fs.writeFileSync('index.html',html);
fs.writeFileSync('sources.json',JSON.stringify(edition,null,2));
console.log(`Built five zones: ${edition.stories.length} reports, ${leads.length} context cards, ${remaining.length} briefs, ${mapped.length} mapped locations.`);
