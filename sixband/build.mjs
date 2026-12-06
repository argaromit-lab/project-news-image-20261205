import fs from 'node:fs';
import edition from './edition.mjs';

const land = JSON.parse(fs.readFileSync('assets/land.geojson', 'utf8'));
const map = {projection:'equirectangular', bounds:{west:-180,east:180,north:85,south:-60}, viewport:{x:12,y:14,width:468,height:286}, source:{name:'Natural Earth 110m land',url:'https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/',license:'Public domain'}, pins:[]};
map.inset={title:'Middle East',bounds:{west:26,east:67,north:38,south:19},viewport:{x:16,y:33,width:180,height:64},storyIds:[5,6,7,13]};
const project = (lon,lat) => ({x:12+(lon+180)/360*468,y:14+(85-lat)/145*286});
map.pins = edition.stories.filter(story=>story.id<=13).map(story=>({storyId:story.id,lon:story.location.lon,lat:story.location.lat,...project(story.location.lon,story.location.lat)}));
edition.map = map;
const escape = json => JSON.stringify(json).replace(/</g, '\\u003c');
fs.writeFileSync('sixband/data.js', `window.NEWS_EDITION=${escape(edition)};\nwindow.NEWS_LAND=${escape(land)};\n`);
fs.mkdirSync('artifacts/sixband', {recursive:true});
fs.writeFileSync('artifacts/sixband/edition.json', JSON.stringify(edition,null,2));
console.log(JSON.stringify({stories:edition.stories.length,pictured:map.pins.length,continents:[...new Set(edition.stories.map(s=>s.continent))],sources:edition.sources.length}));
