import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
const require=createRequire(path.join(process.env.APPDATA,'npm/node_modules/sixband-audit.cjs'));
const {chromium}=require('playwright');
const sharp=require('sharp');
const browser=await chromium.launch({headless:true,args:['--no-sandbox','--font-render-hinting=none']});
const errors=[];
let geometry;
try {
  const page=await browser.newPage({viewport:{width:2048,height:2048},deviceScaleFactor:1});
  page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
  page.on('pageerror',error=>errors.push(error.message));
  page.on('requestfailed',request=>errors.push(request.url()));
  await page.goto(pathToFileURL(path.resolve('index.html')).href,{waitUntil:'networkidle'});
  await page.evaluate(()=>document.fonts.ready);
  geometry=await page.evaluate(()=>{
    const problems=[];
    const inkContext=document.createElement('canvas').getContext('2d');
    const normalize=text=>text.replace(/\s+/g,' ').trim();
    const rect=element=>{const r=element.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,right:r.right,bottom:r.bottom};};
    const edition=window.NEWS_EDITION;
    const cards=[...document.querySelectorAll('article[data-story-id],p.brief[data-story-id]')];
    const ids=cards.map(card=>+card.dataset.storyId);
    if(ids.length!==33||edition.expectedStoryCount!==33||new Set(ids).size!==33||ids.some((id,i)=>id!==i+1))problems.push('Story numbering is not exactly 1–33');
    for(const story of edition.stories){
      const card=cards.find(card=>+card.dataset.storyId===story.id);
      if(!card){problems.push(`Missing story ${story.id}`);continue;}
      const head=card.querySelector(`[data-copy-key="story:${story.id}:headline"]`);
      if(normalize(head?.textContent||'')!==normalize(story.headline))problems.push(`Headline mismatch ${story.id}`);
      if(story.id<=13){const caption=card.querySelector(`[data-copy-key="story:${story.id}:caption"]`);if(normalize(caption?.textContent||'')!==normalize(story.caption))problems.push(`Caption mismatch ${story.id}`);}
      if(story.id<=13){
        const ribbon=card.querySelector('.ribbon');
        if(!ribbon||!normalize(ribbon.textContent).includes(story.metric))problems.push(`Metric mismatch ${story.id}`);
        if(normalize(ribbon.querySelector('.evidence')?.textContent||'').toLowerCase()!==story.status)problems.push(`Status wording mismatch ${story.id}`);
      }
      for(const id of story.sourceIds)if(!card.querySelector(`[data-source-id="${id}"]`))problems.push(`Missing source ${story.id}:${id}`);
      const statusElement=card.querySelector('.ribbon,.status-square');
      const color=getComputedStyle(statusElement).backgroundColor;
      const expected={official:'rgb(30, 58, 138)',confirmed:'rgb(21, 128, 61)',reported:'rgb(217, 119, 6)',claim:'rgb(185, 28, 28)'}[story.status];
      if(color!==expected)problems.push(`Status-color mismatch ${story.id}`);
      const parent=rect(card);
      const walker=document.createTreeWalker(card,NodeFilter.SHOW_TEXT);
      while(walker.nextNode()){
        const node=walker.currentNode;
        if(!node.textContent.trim()||!node.parentElement.getBoundingClientRect().width)continue;
        const range=document.createRange();range.selectNodeContents(node);
        const computed=getComputedStyle(node.parentElement);
        inkContext.font=`${computed.fontWeight} ${computed.fontSize} ${computed.fontFamily}`;
        const lines=node.textContent.split('\n');
        [...range.getClientRects()].forEach((r,index)=>{
          // Range boxes include empty ascender/descender space. Measure painted
          // glyph bounds independently rather than treating that space as ink.
          const metric=inkContext.measureText(lines[index]||node.textContent);
          const top=r.top+metric.fontBoundingBoxAscent-metric.actualBoundingBoxAscent;
          const bottom=r.top+metric.fontBoundingBoxAscent+metric.actualBoundingBoxDescent;
          if(r.left<parent.x-.6||r.right>parent.right+.6||top<parent.y-.6||bottom>parent.bottom+.6)problems.push(`Text outside story ${story.id}: ${node.textContent.trim()}`);
        });
      }
    }
    for(const node of document.querySelectorAll('[data-fact-id]')){
      const fact=edition.facts.find(fact=>fact.id===node.dataset.factId);
      if(!fact||normalize(node.textContent)!==fact.display)problems.push(`Key-number binding mismatch: ${node.dataset.factId}`);
    }
    const labels=[...document.querySelectorAll('.pin-label-disc')].map(el=>({id:el.dataset.labelId,...rect(el)}));
    const labelCollisions=[];
    for(let i=0;i<labels.length;i++)for(let j=i+1;j<labels.length;j++){
      const a=labels[i],b=labels[j],distance=Math.hypot(a.x+a.w/2-b.x-b.w/2,a.y+a.h/2-b.y-b.h/2);
      if(distance<(a.w+b.w)/2+1)labelCollisions.push([a.id,b.id]);
    }
    for(const pair of labelCollisions)problems.push(`Map number discs overlap: ${pair.join('/')}`);
    for(const anchor of document.querySelectorAll('[data-inset-anchor]')){
      const id=+anchor.dataset.insetAnchor,story=edition.stories.find(s=>s.id===id),map=edition.map.inset;
      const x=map.viewport.x+(story.location.lon-map.bounds.west)/(map.bounds.east-map.bounds.west)*map.viewport.width;
      const y=map.viewport.y+(map.bounds.north-story.location.lat)/(map.bounds.north-map.bounds.south)*map.viewport.height;
      if(Math.hypot(x-+anchor.getAttribute('cx'),y-+anchor.getAttribute('cy'))>.01)problems.push(`Inset projection mismatch ${id}`);
    }
    const svgBoxes=[...document.querySelectorAll('.world-map [data-pin-label]')].map(el=>{
      const b=el.getBBox(),r=rect(el),matrix=el.getScreenCTM();
      if(![b.x,b.y,b.width,b.height,r.x,r.y].every(Number.isFinite))problems.push('Nonfinite SVG bounds');
      return {id:+el.dataset.pinLabel,bbox:{x:b.x,y:b.y,w:b.width,h:b.height},screen:r,scale:Math.hypot(matrix.a,matrix.b)};
    });
    const fontChecks=[['Inter',400],['Inter',600],['Inter',700],['Oswald',700],['Playfair Display',700]].map(([family,weight])=>({family,weight,loaded:document.fonts.check(`${weight} 32px "${family}"`)}));
    if(fontChecks.some(font=>!font.loaded))problems.push('Font not loaded');
    const expectedFonts=[['h1,.lead h2,.medium h3','Playfair Display'],['.stat-value,.category,.story-no,.ribbon,.world-map text','Oswald'],['.summary,.detail,.why,.sources,.brief-copy,.brief-source,.date-check,.sure','Inter']];
    for(const [selector,family] of expectedFonts)for(const element of document.querySelectorAll(selector))if(getComputedStyle(element).fontFamily.split(',')[0].replaceAll('"','').trim()!==family)problems.push(`Wrong font for ${selector}`);
    const loadedFamilies=[...new Set([...document.fonts].filter(font=>font.status==='loaded').map(font=>font.family.replaceAll('"','')))];
    if(loadedFamilies.length!==3)problems.push('Exactly three font families must be loaded');
    const cardSpacing=[...document.querySelectorAll('article')].map(card=>({id:+card.dataset.storyId,bottomGap:rect(card).bottom-rect(card.querySelector('.sources')).bottom}));
    if(cardSpacing.some(card=>card.bottomGap>10.5||card.bottomGap<7.5))problems.push('Source-to-card-bottom spacing is inconsistent');
    const outletColumns=[...document.querySelectorAll('.brief-column')].map(column=>[...column.querySelectorAll('.brief-source')].map(rect));
    if(outletColumns.some(column=>Math.max(...column.map(outlet=>outlet.right))-Math.min(...column.map(outlet=>outlet.right))>.5))problems.push('Brief outlets must align right in each column');
    for(const brief of document.querySelectorAll('.brief'))if(rect(brief.querySelector('.brief-copy')).right>rect(brief.querySelector('.brief-source')).x-5)problems.push(`Brief text touches outlet ${brief.dataset.storyId}`);
    const bandBoxes=[...document.querySelectorAll('[data-band]')].map(el=>({band:el.dataset.band,...rect(el)}));
    if(bandBoxes.length!==6||Math.abs(bandBoxes.at(-1).bottom-2048)>.5)problems.push('Six-band canvas mismatch');
    for(const band of document.querySelectorAll('[data-band]')){
      const parent=rect(band),walker=document.createTreeWalker(band,NodeFilter.SHOW_TEXT);
      while(walker.nextNode()){
        const node=walker.currentNode,element=node.parentElement;
        if(!node.textContent.trim()||element.closest('svg')||!element.getBoundingClientRect().width)continue;
        const range=document.createRange();range.selectNodeContents(node);
        const computed=getComputedStyle(element);
        inkContext.font=`${computed.fontWeight} ${computed.fontSize} ${computed.fontFamily}`;
        const ink=inkContext.measureText(node.textContent);
        for(const r of range.getClientRects()){
          const top=r.top+ink.fontBoundingBoxAscent-ink.actualBoundingBoxAscent;
          const bottom=r.top+ink.fontBoundingBoxAscent+ink.actualBoundingBoxDescent;
          if(r.left<parent.x-.6||r.right>parent.right+.6||top<parent.y-.6||bottom>parent.bottom+.6)problems.push(`Text crosses band ${band.dataset.band}: ${normalize(node.textContent)}`);
        }
      }
    }
    const columns=[...document.querySelectorAll('.brief-column')].map(column=>column.children.length);
    if(columns.join(',')!=='10,10')problems.push('Brief columns must each hold 10 stories');
    if(document.querySelectorAll('.scene svg').length!==13)problems.push('Exactly 13 original scenes required');
    const exportSize=selector=>parseFloat(getComputedStyle(document.querySelector(selector)).fontSize)/2;
    return {problems,storyCount:ids.length,illustrationCount:document.querySelectorAll('.scene svg').length,continents:[...new Set(edition.stories.map(s=>s.continent))],columns,pins:labels.length,labelCollisions,svgBoxes,fontChecks,bandBoxes,loadedFamilies,cardSpacing,outletColumns,fonts:[...document.fonts].map(font=>({family:font.family,status:font.status})),copySizes:{masthead:exportSize('h1'),lead:exportSize('.lead h2'),medium:exportSize('.medium h3'),summary:exportSize('.summary'),brief:exportSize('.brief-copy'),outlet:exportSize('.brief-source'),footer:exportSize('.date-check')},statusScope:'Visible copy, source links, evidence colors, font roles and spacing checked against canonical ledger; no inferred editorial truth.'};
  });
} finally {await browser.close();}
const image=fs.readFileSync('entry.png');
const meta=await sharp(image).metadata();
const hash=crypto.createHash('sha256').update(image).digest('hex');
const failures=[...geometry.problems,...errors];
if(image.length>=350000)failures.push('PNG exceeds 350,000 bytes');
if(meta.width!==1024||meta.height!==1024)failures.push('PNG must be 1024 square');
fs.mkdirSync('artifacts/sixband',{recursive:true});
const result={status:failures.length?'FAIL':'PASS',failures,bytes:image.length,sha256:hash,png:{width:meta.width,height:meta.height,channels:meta.channels,hasProfile:meta.hasProfile,isPalette:meta.isPalette},geometry,browserErrors:errors};
fs.writeFileSync('artifacts/sixband/audit.json',JSON.stringify(result,null,2));
console.log(JSON.stringify({status:result.status,bytes:result.bytes,failures,stories:geometry.storyCount,scenes:geometry.illustrationCount,pins:geometry.pins,sha256:hash},null,2));
if(failures.length)process.exitCode=1;
