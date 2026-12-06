(() => {
  'use strict';
  const edition=window.NEWS_EDITION;
  const colors={official:'#1e3a8a',confirmed:'#15803d',reported:'#d97706',claim:'#b91c1c'};
  const html=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const num=id=>String(id).padStart(2,'0');
  const copy=(story,field,tag='span',attributes='')=>`<${tag} data-copy-key="story:${story.id}:${field}" ${attributes}>${html(story[field])}</${tag}>`;
  const sources=story=>story.sourceIds.map(id=>{const source=edition.sources.find(s=>s.id===id);return `<span data-source-id="${id}" data-story-id="${story.id}">${html(source.name)}</span>`;}).join(' · ');
  const time=story=>story.eventUtc?`<span class="time" data-story-time="${story.id}" data-value="${story.eventUtc}">${story.eventUtc.slice(11,16)} UTC</span>`:'';
  const panel=story=>`<div class="panel"><div class="scene" role="img" aria-label="${html(story.visual)}">${window.newsArt(story.id)}</div><div class="location" data-legend-story-id="${story.id}"><span class="story-no" data-story-number="${story.id}">${num(story.id)}</span>${html(story.locationLabel)}</div><div class="ribbon"><span class="evidence" data-copy-key="story:${story.id}:status">${story.status.toUpperCase()}</span><span>${html(story.metric)}</span></div></div>`;
  document.getElementById('numbers').innerHTML='<h2 class="number-label">DAY IN<br>NUMBERS</h2>'+[
    [1,'12','killed in Ukraine'],[2,'8','hostages killed'],[3,'1961','last US military execution'],[4,'7','Gambian candidates'],[5,'12','Gaza camps flooded'],[13,'1','first career F1 pole'],
  ].map(([id,value,label])=>`<div class="stat"><b class="stat-value" data-fact-id="n${id}-0">${value}</b><span class="stat-caption">${label}</span><b class="stat-ref">${id}</b></div>`).join('');
  const statusStyle=story=>`--status:${colors[story.status]};--status-ink:${story.status==='reported'?'#181a1f':'#fff'}`;
  document.getElementById('leads').innerHTML=edition.stories.filter(s=>s.tier==='lead').map(story=>`<article class="lead" data-lead-card data-story-id="${story.id}" style="${statusStyle(story)}">${panel(story)}<div class="lead-copy"><p class="category">${html(story.category)}</p>${copy(story,'headline','h2','data-essential')}${copy(story,'caption','p','class="summary"')}<p class="why"><b>WHY IT MATTERS</b> ${html(story.whyItMatters)}</p><p class="sources">${sources(story)}${time(story)}</p></div></article>`).join('');
  document.getElementById('mediums').innerHTML=edition.stories.filter(s=>s.tier==='medium').map(story=>`<article class="medium" data-card data-story-id="${story.id}" style="${statusStyle(story)}">${panel(story)}<div class="medium-copy"><p class="category">${html(story.category)}</p>${copy(story,'headline','h3','data-essential')}${copy(story,'caption','p','class="detail"')}<p class="sources">${sources(story)}</p></div></article>`).join('');
  const briefs=edition.stories.filter(s=>s.tier==='brief');
  document.getElementById('briefs').innerHTML=[briefs.slice(0,12),briefs.slice(12)].map(column=>`<div class="brief-column">${column.map(story=>`<p class="brief" data-lead-card data-story-id="${story.id}" style="--status:${colors[story.status]}"><i class="status-square" aria-label="${story.status}"></i><b class="brief-number" data-story-number="${story.id}">${num(story.id)}</b>${copy(story,'headline','span','class="brief-copy"')}<span class="brief-source">(${sources(story)})</span></p>`).join('')}</div>`).join('');
  const map=edition.map;
  const project=(lon,lat)=>({x:12+(lon+180)/360*468,y:14+(85-lat)/145*286});
  const ring=points=>points.map(([lon,lat],i)=>{const p=project(lon,lat);return `${i?'L':'M'}${p.x.toFixed(2)},${p.y.toFixed(2)}`;}).join('')+'Z';
  const geometries=window.NEWS_LAND.features?window.NEWS_LAND.features.map(feature=>feature.geometry):[window.NEWS_LAND];
  const paths=geometries.flatMap(geometry=>geometry.type==='Polygon'?[geometry.coordinates]:geometry.coordinates).map(polygon=>polygon.map(ring).join('')).join('');
  const offsets={1:[-9,-19],2:[18,-35],3:[-40,25],4:[-8,3],5:[-35,-4],6:[68,-4],7:[-15,34],8:[8,-11],9:[-6,2],10:[-7,2],11:[-12,-36],12:[-10,12],13:[49,35]};
  const badge=(id,x,y)=>{const story=edition.stories.find(s=>s.id===id);return `<circle class="pin-label-disc" data-label-id="${id}" cx="${x}" cy="${y}" r="16.5" fill="${colors[story.status]}" stroke="#fff" stroke-width="2.5"/><text data-pin-label="${id}" x="${x}" y="${y+10}" text-anchor="middle" font-family="Broadsheet" font-weight="700" font-size="34" fill="#fff">${id}</text>`;};
  const pins=map.pins.map(pin=>{const story=edition.stories.find(s=>s.id===pin.storyId),[dx,dy]=offsets[pin.storyId],x=pin.x+dx,y=pin.y+dy;return `<g>${map.inset.storyIds.includes(pin.storyId)?'':`<path d="M${pin.x},${pin.y}L${x},${y}" stroke="#253951" stroke-width="2" fill="none"/>`}<circle data-pin-story-id="${pin.storyId}" cx="${pin.x}" cy="${pin.y}" r="1.2" fill="${colors[story.status]}"/>${map.inset.storyIds.includes(pin.storyId)?'':badge(pin.storyId,x,y)}</g>`;}).join('');
  const insetProject=(lon,lat)=>({x:16+(lon-26)/41*180,y:33+(38-lat)/19*64});
  const insetRing=points=>points.map(([lon,lat],index)=>{const p=insetProject(lon,lat);return `${index?'L':'M'}${p.x.toFixed(2)},${p.y.toFixed(2)}`;}).join('')+'Z';
  const insetPaths=geometries.flatMap(geometry=>geometry.type==='Polygon'?[geometry.coordinates]:geometry.coordinates).map(polygon=>polygon.map(insetRing).join('')).join('');
  const insetOffsets={5:[-5,-1],6:[25,-19],7:[-24,10],13:[30,14]};
  const insetPins=map.inset.storyIds.map(id=>{const story=edition.stories.find(s=>s.id===id),p=insetProject(story.location.lon,story.location.lat),[dx,dy]=insetOffsets[id],x=p.x+dx,y=p.y+dy;return `<path d="M${p.x},${p.y}L${x},${y}" fill="none" stroke="#253951" stroke-width="1.8"/><circle data-inset-anchor="${id}" cx="${p.x}" cy="${p.y}" r="2" fill="${colors[story.status]}"/>${badge(id,x,y)}`;}).join('');
  const inset=`<g><defs><clipPath id="me-clip"><rect x="8" y="5" width="202" height="113"/></clipPath></defs><rect x="8" y="5" width="202" height="113" fill="#e1edf4" stroke="#778b9a" stroke-width="1.5"/><g clip-path="url(#me-clip)"><path d="${insetPaths}" fill="#bdcbbc" stroke="#788f83" stroke-width=".7"/></g><rect x="9" y="6" width="200" height="29" fill="#e1edf4"/><text x="15" y="29" font-family="Broadsheet" font-weight="700" font-size="30" fill="#181a1f">MIDDLE EAST INSET</text>${insetPins}</g>`;
  document.getElementById('world-map').innerHTML=`<svg viewBox="0 -3 500 330" width="500" height="330" role="img" aria-label="World map with thirteen numbered anchors and a Middle East inset"><rect width="500" height="350" fill="#e1edf4"/><path d="${paths}" fill="#bdcbbc" stroke="#788f83" stroke-width=".7"/>${inset}${pins}</svg>`;
  window.NEWS_RENDER_READY=true;
})();
