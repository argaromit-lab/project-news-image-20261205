import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';
const require=createRequire(path.join(process.env.APPDATA,'npm','node_modules','news-render.cjs'));
const {chromium}=require('playwright');
const sharp=require('sharp');
const output=process.argv[2]||'entry.png';
const auditOnly=process.argv.includes('--audit-only');
const browser=await chromium.launch({headless:true,args:['--no-sandbox','--font-render-hinting=none']});
const errors=[];
try{
  const page=await browser.newPage({viewport:{width:2048,height:2048},deviceScaleFactor:1});
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  page.on('requestfailed',r=>errors.push('Request failed: '+r.url()));
  await page.goto(pathToFileURL(path.resolve('index.html')).href,{waitUntil:'networkidle'});
  await page.evaluate(()=>document.fonts.ready);
  const audit=await page.evaluate(()=>{
     const text=[];const walker=document.createTreeWalker(document.querySelector('#artboard'),NodeFilter.SHOW_TEXT);let nodeNumber=0;
       while(walker.nextNode()){
        const node=walker.currentNode,el=node.parentElement,nodeId=nodeNumber++;if(!node.textContent.trim()||el.closest('script,style,title,.story-number,.callout,.brief-number,.calendar-number'))continue;
       const range=document.createRange();range.selectNodeContents(node);const rs=[...range.getClientRects()];
        const matrix=el.closest('text')?.getScreenCTM(),svgScale=matrix?Math.hypot(matrix.c,matrix.d):1;
        for(const r of rs)if(r.width&&r.height)text.push({nodeId,text:node.textContent.trim(),x:r.x,y:r.y,right:r.right,bottom:r.bottom,font:parseFloat(getComputedStyle(el).fontSize)*svgScale,essential:el.matches('[data-essential]')||Boolean(el.closest('[data-essential]')),tag:el.tagName.toLowerCase(),className:el.getAttribute('class')||''});
    }
    const clipped=text.filter(t=>t.x<0||t.y<0||t.right>2048.5||t.bottom>2048.5);
     const overflows=[...document.querySelectorAll('h1,h2,.edition-dek,.edition-count,.story,.story-body,.caption,.why,.source,.brief,.brief-copy,.outlet,.reporting-key,.utc-strip,.map-note,.date-check,.publisher-key,.map-panel,.map-legend,footer,header')].filter(el=>el.scrollHeight>el.clientHeight+1||el.scrollWidth>el.clientWidth+1).map(el=>({tag:el.className,story:el.dataset.storyId||el.closest('[data-story-id]')?.dataset.storyId,scrollHeight:el.scrollHeight,clientHeight:el.clientHeight,scrollWidth:el.scrollWidth,clientWidth:el.clientWidth}));
      const overlaps=[];for(let i=0;i<text.length;i++)for(let j=i+1;j<text.length;j++){let a=text[i],b=text[j];if(a.nodeId===b.nodeId||((a.tag==='h1'&&b.className==='deck')||(b.tag==='h1'&&a.className==='deck')))continue;let dx=Math.min(a.right,b.right)-Math.max(a.x,b.x),dy=Math.min(a.bottom,b.bottom)-Math.max(a.y,b.y);if(dx>2&&dy>2&&dx*dy/Math.min((a.right-a.x)*(a.bottom-a.y),(b.right-b.x)*(b.bottom-b.y))>.22)overlaps.push({a:a.text.slice(0,70),b:b.text.slice(0,70),aBox:{x:a.x,y:a.y,right:a.right,bottom:a.bottom},bBox:{x:b.x,y:b.y,right:b.right,bottom:b.bottom}});}
    const svgs=[...document.querySelectorAll('svg')].map(el=>{let b=el.getBBox();return{width:b.width,height:b.height};});
      const pinBoxes=[...document.querySelectorAll('[data-pin-story-id]')].map(el=>({id:+el.dataset.pinStoryId,box:el.getBoundingClientRect().toJSON()}));
      const map=document.querySelector('.worldmap, .mast-map, .map-panel svg');
     const mapBox=map?map.getBoundingClientRect():{x:0,y:0,right:0,bottom:0};
    const clippedPins=pinBoxes.filter(p=>p.box.x<mapBox.x-.5||p.box.y<mapBox.y-.5||p.box.right>mapBox.right+.5||p.box.bottom>mapBox.bottom+.5).map(p=>p.id);
    const pinOverlaps=[];for(let i=0;i<pinBoxes.length;i++)for(let j=i+1;j<pinBoxes.length;j++){let a=pinBoxes[i],b=pinBoxes[j];if(Math.min(a.box.right,b.box.right)-Math.max(a.box.x,b.box.x)>1&&Math.min(a.box.bottom,b.box.bottom)-Math.max(a.box.y,b.box.y)>1)pinOverlaps.push([a.id,b.id]);}
      const essentialText=text.filter(t=>t.essential);
      const box=selector=>[...document.querySelectorAll(selector)].map(el=>({selector,story:el.dataset.storyId||null,box:el.getBoundingClientRect().toJSON(),scrollWidth:el.scrollWidth,clientWidth:el.clientWidth}));
        const briefElements=[...document.querySelectorAll('.brief')],rowsPerColumn=Math.ceil(briefElements.length/2);
        const briefRows=briefElements.map((el,index)=>{const copy=el.querySelector('.brief-copy'),source=el.querySelector('.outlet'),a=copy.getBoundingClientRect(),b=source.getBoundingClientRect(),style=getComputedStyle(copy),sourceStyle=getComputedStyle(source),range=document.createRange();range.selectNodeContents(copy);const ink=range.getBoundingClientRect();return{story:+el.dataset.storyId,headline:copy.textContent,source:source.textContent,column:Math.floor(index/rowsPerColumn),top:el.getBoundingClientRect().top,rowHeight:el.getBoundingClientRect().height,sourceRight:b.right,sourceGap:b.left-a.right,inkSourceGap:b.left-ink.right,headlineMarginRight:parseFloat(style.marginRight),headlineOverflow:copy.scrollWidth>copy.clientWidth+1,ellipsis:style.textOverflow==='ellipsis',fontWeight:+style.fontWeight,finalFontPx:parseFloat(style.fontSize)/2,sourceFinalFontPx:parseFloat(sourceStyle.fontSize)/2};});
        const featureHeadlines=[...document.querySelectorAll('.story h2')].map(el=>{const range=document.createRange();range.selectNodeContents(el);const lines=[...range.getClientRects()].filter(r=>r.width>0&&r.height>0),caption=el.parentElement.querySelector('.caption').getBoundingClientRect(),box=el.getBoundingClientRect();return{story:+el.closest('[data-story-id]').dataset.storyId,headline:el.innerText.replace(/\s+/g,' ').trim(),lines:new Set(lines.map(r=>Math.round(r.top))).size,gapToCaption:caption.top-Math.max(...lines.map(r=>r.bottom)),textFits:lines.every(r=>r.x>=box.x-.5&&r.right<=box.right+.5),finalFontPx:parseFloat(getComputedStyle(el).fontSize)/2};});
        const illustrations=[...document.querySelectorAll('.story .scene')].map(svg=>{const frame=svg.closest('.art-frame').getBoundingClientRect(),view=svg.viewBox.baseVal,focal=svg.querySelector('[data-focal]'),focalBox=focal?.getBoundingClientRect(),nativeBox=focal?.getBBox();return{story:+svg.closest('[data-story-id]').dataset.storyId,frame:frame.toJSON(),frameHeight:frame.height,viewWidth:view.width,viewHeight:view.height,preserveAspectRatio:svg.getAttribute('preserveAspectRatio'),materialDefinitions:svg.querySelectorAll('linearGradient,radialGradient').length,semanticLabel:svg.getAttribute('aria-label'),focalSubject:focal?.dataset.focal||null,focalNative:nativeBox?{x:nativeBox.x,y:nativeBox.y,width:nativeBox.width,height:nativeBox.height}:null,focalVisibleWidthRatio:focalBox?Math.max(0,Math.min(frame.right,focalBox.right)-Math.max(frame.left,focalBox.left))/frame.width:0,focalVisibleHeightRatio:focalBox?Math.max(0,Math.min(frame.bottom,focalBox.bottom)-Math.max(frame.top,focalBox.top))/frame.height:0};});
        const sourceLinks=[...document.querySelectorAll('a[data-source-id]')].map(el=>({story:+el.dataset.storyId,sourceId:el.dataset.sourceId,href:el.href,target:el.target,noopener:el.rel.includes('noopener'),tabbable:el.tabIndex===0}));
        const contextRows=[...document.querySelectorAll('.why')].map(el=>({story:+el.closest('[data-story-id]').dataset.storyId,text:el.textContent,font:parseFloat(getComputedStyle(el).fontSize)/2,box:el.getBoundingClientRect().toJSON()}));
        const dateEl=document.querySelector('.date-check'),dateRange=document.createRange();dateRange.selectNodeContents(dateEl);
        const dateCheck={text:dateEl.textContent,fontPx:parseFloat(getComputedStyle(dateEl).fontSize)/2,weight:+getComputedStyle(dateEl).fontWeight,lines:new Set([...dateRange.getClientRects()].filter(r=>r.width>0).map(r=>Math.round(r.top))).size,hasPublisherLine:!!document.querySelector('.publisher-key')};
        const outsideElements=[...document.querySelectorAll('.masthead,.features,.story,.lower-deck,.footer,.brief,.utc-strip,.edition-count')].map(el=>({className:el.className,box:el.getBoundingClientRect().toJSON()})).filter(({box:b})=>b.x<-.5||b.y<-.5||b.right>2048.5||b.bottom>2048.5);
        const mapDots=[...document.querySelectorAll('.map-dot')].map(el=>{const b=el.getBoundingClientRect();return{storyId:+el.dataset.mapStoryId,lon:+el.dataset.lon,lat:+el.dataset.lat,r:+el.getAttribute('r'),x:+el.getAttribute('cx'),y:+el.getAttribute('cy'),fill:getComputedStyle(el).fill,visible:el.checkVisibility(),unobscured:document.elementsFromPoint(b.x+b.width/2,b.y+b.height/2)[0]===el,inside:b.left>=mapBox.left&&b.right<=mapBox.right&&b.top>=mapBox.top&&b.bottom<=mapBox.bottom};});
        const key=document.querySelector('.reporting-key'),keyStyle=getComputedStyle(key),lastBrief=document.querySelector('.brief:last-child');
        dateCheck.legendDivider={finalPx:parseFloat(keyStyle.borderTopWidth)/2,style:keyStyle.borderTopStyle,color:keyStyle.borderTopColor,box:key.getBoundingClientRect().toJSON(),gapAfterLastBrief:key.getBoundingClientRect().top-lastBrief.getBoundingClientRect().bottom};
        return {mapDots,dateCheck,outsideElements,fontFaces:[...document.fonts].map(face=>({family:face.family,weight:face.weight,status:face.status})),fontChecks:['500 36px Roboto','600 64px Roboto','500 38px BarlowCondensed','600 112px BarlowCondensed','700 48px BarlowCondensed'].map(font=>({font,loaded:document.fonts.check(font)})),clipped,overflows,overlaps,briefRows,featureHeadlines,illustrations,sourceLinks,contextRows,clippedPins,pinOverlaps,mapMarkerCount:pinBoxes.length,svgCount:svgs.length,svgBoundsValid:svgs.every(b=>b.width>0&&b.height>0),textRuns:text.length,minFinalTextPx:Math.min(...text.map(t=>t.font))/2,essentialMinFinalTextPx:Math.min(...essentialText.map(t=>t.font))/2,storyNumbers:[...document.querySelectorAll('[data-story-number]')].map(el=>+el.dataset.storyNumber),layoutBoxes:['#artboard','.masthead','.masthead h1','.edition-count','.features','.panel-title','.lower-deck','.index','.briefs','.reporting-key','.map-panel','.footer','.story','.story-body','.brief'].flatMap(selector=>box(selector)),canvas:document.querySelector('#artboard').getBoundingClientRect().toJSON()};
  });
  if(!auditOnly){
  const bytes=await page.locator('#artboard').screenshot({type:'png',animations:'disabled'});
    const rgb=await sharp(bytes).resize(1024,1024,{kernel:'lanczos3'}).flatten({background:'#F7F6F2'}).removeAlpha().toColourspace('srgb').png({palette:false,compressionLevel:9}).toBuffer();
    const quantized=await sharp(rgb).png({palette:true,colours:256,dither:0,effort:10}).toBuffer();
    // Quantize once, then restore RGB PNG-24 and its sRGB profile for delivery.
    await sharp(quantized).removeAlpha().toColourspace('srgb').withIccProfile('srgb').png({palette:false,compressionLevel:9,effort:10}).toFile(output);
  }
  fs.mkdirSync('artifacts/news-qa',{recursive:true});
  for(const size of [512,300])await sharp(output).resize(size,size,{kernel:'lanczos3'}).png().toFile(`artifacts/news-qa/preview-${size}.png`);
  const hash=crypto.createHash('sha256').update(fs.readFileSync(output)).digest('hex');
  const result={output,bytes:fs.statSync(output).size,sha256:hash,encoding:{format:'PNG-24 RGB sRGB',quantization:256,dither:0,resize:'Lanczos3'},errors,audit};
  fs.writeFileSync('artifacts/news-qa/render-report.json',JSON.stringify(result,null,2));
  console.log(JSON.stringify({...result,audit:{...audit,clipped:audit.clipped.slice(0,8),overlaps:audit.overlaps.slice(0,12),clippedCount:audit.clipped.length,overlapCount:audit.overlaps.length}},null,2));
}finally{await browser.close();}
