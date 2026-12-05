import fs from 'node:fs';
import {edition} from './edition.mjs';
import {scene} from './scenes.mjs';

const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const n=id=>edition.stories.find(s=>s.id===id);
const stamp=s=>s.publishedUtc?`· ${s.publishedUtc.slice(11,16)}`:'· time n/a';
const status=s=>`<span class="status ${s.status}" data-copy-key="story:${s.id}:status">${s.status.toUpperCase()}</span>`;
const sourceNames={
  'The Guardian':'Guardian','Guardian / CCTV':'Guardian/CCTV','AAP / Guardian':'AAP',
  'Indian Express':'Indian Express','EWN / SAWS':'EWN/SAWS','Yonhap / JoongAng':'Yonhap',
  'Reuters':'Reuters','AP':'AP','AFP':'AFP'
};
const sourceShort=s=>sourceNames[s.sourceLabel]||s.sourceLabel;
function sourceLink(s,compact=false){
  const label=compact?sourceShort(s):s.sourceLabel;
  return `<a${compact?` class="outlet ${s.status}"`:''} href="${esc(s.source.url)}" data-source-id="s${s.id}" data-story-id="${s.id}" data-reporting-status="${s.status}" target="_blank" rel="noopener noreferrer" title="${esc(s.sourceLabel)} · ${s.status.toUpperCase()} · ${esc(s.headline)}">${esc(label)}</a>`;
}
const featureIds=[1,2,3,4,5,6];
function card(s,featureOrder){
  const factId=({1:'ukraine_deaths',2:'f2',3:'f3',4:'f1'})[s.id];
  const factLabel=s.callout||({5:'DOHA FORUM',6:'AI SAFEGUARDS'})[s.id];
  return `<article class="story lead" data-story-id="${s.id}" data-layout="feature" data-utc-basis="publication">
    <div class="art-frame">${scene(s.scene,s.country+': '+s.headline)}<span class="story-number" data-slop-allow="floating-hero-card" data-story-number="${featureOrder}" data-feature-order="${featureOrder}" aria-label="Featured report ${featureOrder}">${featureOrder}</span>${factLabel?`<span class="art-fact"${factId?` data-fact-id="${factId}"`:''}>${esc(factLabel)}</span>`:''}</div>
    <div class="story-body"><h2 data-essential data-story-headline="${s.id}" data-copy-key="story:${s.id}:headline">${esc(s.headline)}</h2>
    <p class="caption" data-story-caption="${s.id}" data-copy-key="story:${s.id}:caption">${esc(s.caption)}</p>
    <div class="source"><div class="source-info">${sourceLink(s)}<time data-story-time="${s.id}" datetime="${s.publishedUtc||''}" title="Publication time · UTC">${stamp(s)}</time></div>${status(s)}</div></div></article>`;
}

const W=448,H=188;
const project=([lon,lat])=>[(lon+180)/360*W,(80-lat)/160*H];
const land=JSON.parse(fs.readFileSync('assets/land.geojson','utf8'));
function ringPath(ring){return ring.map((p,i)=>{const[x,y]=project(p);return`${i?'L':'M'}${x.toFixed(1)},${y.toFixed(1)}`;}).join('')+'Z';}
let coast='';for(const f of land.features){const polys=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;for(const p of polys)coast+=p.map(ringPath).join('');}
const mapAnchors={1:[283,24],2:[349,92],3:[167,139],4:[418,83],5:[308,127],6:[267,169],7:[370,135],8:[82,52],9:[386,183],10:[290,209],11:[231,44],12:[447,209],13:[42,98]};
edition.map={projection:'equirectangular',bounds:{west:-180,east:180,north:80,south:-80},viewport:{x:0,y:0,width:W,height:H},source:{name:'Natural Earth 1:110m land',url:'https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/',license:'Public domain'},pins:edition.stories.filter(s=>s.id<=13).map(s=>{const[x,y]=project([s.location.lon,s.location.lat]);return{storyId:s.id,lon:s.location.lon,lat:s.location.lat,x,y,labelX:mapAnchors[s.id][0],labelY:mapAnchors[s.id][1]};})};
const mapped=edition.stories.filter(s=>s.id<=13);
const gulfOffsets={5:-10,6:0,9:10};
const mapDots=mapped.map(s=>{const[x,y]=project([s.location.lon,s.location.lat]),group=mapped.filter(o=>o.location.lon===s.location.lon&&o.location.lat===s.location.lat),index=group.findIndex(o=>o.id===s.id),dx=gulfOffsets[s.id]??(index-(group.length-1)/2)*12,px=x+dx,featured=featureIds.includes(s.id);return`${dx?`<path d="M${x.toFixed(1)} ${y.toFixed(1)}L${px.toFixed(1)} ${y.toFixed(1)}" class="map-leader"/>`:''}<circle class="${featured?'feature-dot':'map-dot'}" data-map-story-id="${s.id}" cx="${px.toFixed(1)}" cy="${y.toFixed(1)}" r="${featured?4:2.5}"/>`;}).join('');
const briefs=edition.stories.filter(s=>!featureIds.includes(s.id)).map(s=>`<p class="brief" data-story-id="${s.id}" data-layout="brief" data-utc-basis="publication"><span class="brief-copy" data-story-headline="${s.id}" data-copy-key="story:${s.id}:headline" title="${esc(s.headline)}">${esc(s.displayHeadline||s.headline)}</span>${sourceLink(s,true)}</p>`).join('');
const publicationKey=[...new Set(edition.stories.map(sourceShort))].join(' · ');
const mappedIds=new Set(mapped.map(s=>s.id));
const mapNote=`Map: ${mapped.length} reference locations · ${featureIds.length} illustrated reports in red · Other reports not mapped`;
const exclusionLabels={
  'Ethiopia approves presidential system':'Ethiopia vote','Sydney exceeds 40°C; fire bans':'Sydney heat peak',
  'US November payrolls release':'US jobs release','France hands over Indigenous remains':'France remains handover',
  'Cuba leaflet flight':'Cuba flight'
};
const dateExclusions=edition.exclusions.map(item=>exclusionLabels[item.headline]||item.headline).join(' · ');

const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>5 December 2026 · world news</title><style>
@font-face{font-family:Roboto;src:url('fonts/Roboto-Medium.ttf');font-weight:500}
@font-face{font-family:Roboto;src:url('fonts/Roboto-SemiBold.ttf');font-weight:600}
@font-face{font-family:BarlowCondensed;src:url('fonts/BarlowCondensed-Medium.ttf');font-weight:500}
@font-face{font-family:BarlowCondensed;src:url('fonts/BarlowCondensed-SemiBold.ttf');font-weight:600}
:root{--header:#111111;--accent:#b91c1c;--ink:#111111;--paper:#f7f6f2;--card:#fff;--rule:#cbd5e1;--muted:#303030;--official:#1e3a8a;--confirmed:#166534;--reported:#d97706;--claim:#991b1b}
*{box-sizing:border-box}html,body{margin:0;padding:0;width:2048px;height:2048px;background:var(--paper);color:var(--ink)}body{font-family:Roboto,Arial,sans-serif;font-weight:500;line-height:1.3}h1,h2,h3,p{margin:0}a{color:inherit;text-decoration:none}a:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
#artboard{width:2048px;height:2048px;display:grid;grid-template-rows:220px 1052px 664px 112px;background:var(--paper)}
.masthead{padding:16px 36px 12px;background:var(--header);border-bottom:4px solid var(--accent);color:#fff;display:grid;grid-template-columns:minmax(0,1fr) 360px 288px;grid-template-rows:144px 44px;column-gap:24px}
h1{font:600 104px/144px Roboto,Arial,sans-serif;white-space:nowrap}.edition-count{font:600 36px/44px BarlowCondensed,Arial,sans-serif;color:#f7f6f2;align-self:center;text-align:right;letter-spacing:.01em}.edition-dek{grid-column:1/-1;font:500 36px/44px BarlowCondensed,Arial,sans-serif;white-space:nowrap;letter-spacing:.01em}
.map-panel{grid-column:2;grid-row:1;min-width:0;min-height:0;display:flex;align-items:center;justify-content:center;padding:0;transform:translateY(12px)}.map-wrap{width:100%;height:100%}.map-wrap svg{width:100%;height:100%;display:block}.land{fill:#d1d5db;stroke:#e5e7eb;stroke-width:.8}.map-dot{fill:#111827;stroke:#fff;stroke-width:.8}.feature-dot{fill:#b91c1c;stroke:#fff;stroke-width:1.2}.map-leader{fill:none;stroke:#b91c1c;stroke-width:1}
.features{padding:16px 24px 8px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));gap:16px}.story{min-width:0;min-height:0;display:flex;flex-direction:column;background:var(--card);border:1px solid var(--rule)}.art-frame{height:176px;flex-shrink:0;position:relative;overflow:hidden;background:#dceeff}.scene{display:block;width:100%;height:100%;overflow:hidden}.scene text{font-family:Roboto,Arial,sans-serif;font-weight:500;fill:var(--ink);letter-spacing:.01em}.story-number{position:absolute;left:14px;top:14px;min-width:48px;height:48px;padding:0 6px;display:flex;align-items:center;justify-content:center;border-radius:50%;background:#111;color:#fff;outline:2px solid #fff;font:600 36px/1.3 BarlowCondensed,Arial,sans-serif}.art-fact{position:absolute;right:14px;top:14px;padding:1px 12px;background:#111;color:#fff;font:600 36px/1.3 BarlowCondensed,Arial,sans-serif;white-space:nowrap;letter-spacing:.01em}.story-body{flex:1;min-height:0;padding:8px 24px 10px;display:flex;flex-direction:column;gap:2px}.story h2{height:2.3em;flex-shrink:0;font:600 72px/1.15 Roboto,Arial,sans-serif;text-wrap:balance;color:var(--ink)}.caption{font:500 36px/1.2 Roboto,Arial,sans-serif;letter-spacing:.01em}.source{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:auto;font:500 36px/1.2 Roboto,Arial,sans-serif;color:var(--muted);white-space:nowrap;letter-spacing:.01em}.source-info{display:flex;align-items:center;gap:6px;min-width:0}.source time{font-size:36px;font-variant-numeric:tabular-nums;white-space:nowrap}.status{background:var(--reported);color:#111;padding:1px 8px;border-radius:6px;font:600 36px/1.3 BarlowCondensed,Arial,sans-serif;white-space:nowrap;letter-spacing:.05em}.status.official{background:var(--official);color:#fff}.status.confirmed{background:var(--confirmed);color:#fff}.status.reported{background:var(--reported);color:#111}.status.claim{background:var(--claim);color:#fff}
.story[data-story-id="4"] h2{max-width:10ch}
.index{padding:8px 24px;min-width:0;min-height:0;display:grid;grid-template-rows:48px minmax(0,1fr) 112px}
.panel-title{display:flex;justify-content:space-between;align-items:center;padding:0 12px;background:var(--header);color:#fff;font:600 36px/48px BarlowCondensed,Arial,sans-serif;white-space:nowrap;letter-spacing:.01em}.panel-title span{font-size:36px}
.briefs{min-width:0;min-height:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(10,minmax(0,1fr));grid-auto-flow:column;column-gap:20px;padding:4px 0;background:var(--card)}
.brief{display:grid;grid-template-columns:minmax(0,1fr) max-content;align-items:center;column-gap:12px;min-width:0;min-height:0;padding:0 12px;font:500 36px/1.25 BarlowCondensed,Arial,sans-serif}
.brief-copy{display:block;min-width:0;white-space:nowrap;font:500 36px/1.25 BarlowCondensed,Arial,sans-serif}
.outlet{justify-self:end;color:var(--muted);font:600 36px/1.25 BarlowCondensed,Arial,sans-serif;white-space:nowrap}.outlet.official{padding:0 6px;border-radius:4px;background:var(--official);color:#fff}
.reporting-key{min-width:0;min-height:0;padding:6px 12px;background:var(--card);border-top:1px solid var(--rule);display:grid;grid-template-rows:repeat(2,minmax(0,1fr));row-gap:4px;font:500 36px/1.3 BarlowCondensed,Arial,sans-serif}
.map-note{min-width:0;white-space:nowrap}.key-statuses{display:flex;align-items:center;justify-content:space-between;gap:24px}.key-statuses p{display:flex;align-items:center;gap:10px;white-space:nowrap}.reporting-key .status{padding:0 8px;font-size:36px;letter-spacing:.03em}
.footer{padding:4px 24px 8px;display:grid;grid-template-rows:repeat(2,minmax(0,1fr));gap:4px;font:500 36px/1.25 BarlowCondensed,Arial,sans-serif}
.date-check{padding:0 12px;background:#fff;display:grid;grid-template-columns:max-content minmax(0,1fr);align-items:center;column-gap:16px;white-space:nowrap}.date-check strong{color:var(--accent);font-weight:600}.publisher-key{padding:0 12px;align-self:center;white-space:nowrap}
/* A dedicated line separates geography from the reporting key; brief copy is never ellipsized. */
</style><style id="gesso-text-wrap">h1,h2,h3{text-wrap:balance}p,li,figcaption,blockquote{text-wrap:pretty}</style><style id="gesso-font-smoothing">html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}</style></head><body><main id="artboard" data-infographic-canvas data-edition-date="2026-12-05" data-timezone="UTC">
<header class="masthead"><h1 data-edition-date-text data-essential>Saturday 5 December 2026</h1><aside class="map-panel" aria-label="Regional reference map for the day's reports"><div class="map-wrap"><svg class="worldmap" viewBox="0 0 448 188" role="img" aria-label="Natural Earth regional overview map with ${mapped.length} reference locations; red locators mark the six illustrated reports"><path class="land" d="${coast}"/>${mapDots}</svg></div></aside><p class="edition-count" data-story-count="${edition.expectedStoryCount}">${edition.expectedStoryCount} SOURCED STORIES<br>6 CONTINENTS · UTC</p><p class="edition-dek">Bounty: Sum up 5 December's world news in one image · Saturday · UTC</p></header>
<section class="features" id="features" aria-label="Six illustrated reports">${featureIds.map((id,index)=>card(n(id),index+1)).join('')}</section>
<section class="index" aria-label="Thirty more sourced reports and reporting key"><h2 class="panel-title">ALSO ON SATURDAY 5 DECEMBER<span>${edition.stories.length-featureIds.length} SOURCED STORIES · SOURCE AT RIGHT</span></h2><div class="briefs" id="briefs">${briefs}</div><aside class="reporting-key" aria-label="Reporting status legend"><p class="map-note">${esc(mapNote)}</p><div class="key-statuses"><p><span class="status official">OFFICIAL</span> primary statement</p><p><span class="status confirmed">CONFIRMED</span> established fact</p><p><span class="status reported">REPORTED</span> source account</p><p><span class="status claim">CLAIM</span> disputed account</p></div></aside></section>
<footer class="footer"><p class="date-check"><strong>DATE CHECK</strong><span>Earlier reports excluded: ${esc(dateExclusions)}</span></p><p class="publisher-key">Sources: ${esc(publicationKey)}</p></footer>
</main><script>window.NEWS_EDITION=${JSON.stringify(edition).replaceAll('<','\\u003c')};</script></body></html>`;
fs.writeFileSync('index.html',html);
fs.writeFileSync('sources.json',JSON.stringify(edition,null,2));
console.log(`Built index.html: ${edition.stories.length} news reports (${edition.stories.length-6} briefs); 13 original scenes.`);
