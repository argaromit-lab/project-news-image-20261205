// Original close-up editorial scenes. Staging and lighting are symbolic, not reconstructions.
// Foreground subjects use a 600x260 camera with the lower framing area kept clear.
const r=(x,y,w,h,fill,attrs='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${attrs}/>`;
const p=(d,fill,attrs='')=>`<path d="${d}" fill="${fill}" ${attrs}/>`;
const e=(x,y,rx,ry,fill,attrs='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${attrs}/>`;
const l=(d,color,width=1,attrs='')=>p(d,'none',`stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${attrs}`);
const g=(transform,content)=>`<g transform="${transform}">${content}</g>`;
const focal=(subject,content)=>`<g data-focal="${subject}">${content}</g>`;
const paint=(name,material)=>`url(#${name}-${material})`;
const gradient=(id,colors,diagonal=false)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${diagonal?'1':'0'}" y2="1">${colors.map((color,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${color}"/>`).join('')}</linearGradient>`;
const skies={ukraine:['#102d52','#ed663d','#ffd178'],mine:['#073048','#08799b','#8edce1'],vote:['#082d49','#246e83','#e9c36e'],tunnel:['#071b33','#205a7a','#8dd4d9'],doha:['#0b365f','#1688bd','#ffd68b'],ai:['#020e1d','#07334f','#0a7190']};
function materials(n){
  return `<defs>${gradient(n+'-sky',skies[n])}${gradient(n+'-steel',['#fbfff4','#a1d4e5','#3c7d9f','#13334f'],true)}${gradient(n+'-glass',['#c7f4f3','#25779b','#05243f'],true)}${gradient(n+'-concrete',['#fff1cb','#a6bac7','#385975'],true)}${gradient(n+'-red',['#ff9863','#e63328','#7c192e'],true)}${gradient(n+'-gold',['#fff3b4','#ffbd38','#ca6b16'],true)}${gradient(n+'-skin',['#ffd1a0','#bb7651','#582d29'],true)}${gradient(n+'-snow',['#fffef0','#e1f4f1','#78b9cf'],true)}${gradient(n+'-rubber',['#244057','#071526','#020812'],true)}${gradient(n+'-dark',['#285574','#0a2239','#020d1d'],true)}${gradient(n+'-road',['#477b94','#173e5a','#05172a'])}<radialGradient id="${n}-fire"><stop stop-color="#fffbd1"/><stop offset=".4" stop-color="#ffc546"/><stop offset="1" stop-color="#ed4a1b"/></radialGradient><radialGradient id="${n}-marble" cx=".3" cy=".25"><stop stop-color="#fff"/><stop offset=".3" stop-color="#e1fbf6"/><stop offset=".75" stop-color="#59b7d9"/><stop offset="1" stop-color="#0b385f"/></radialGradient><clipPath id="${n}-frame">${r(0,0,600,260,'#fff')}</clipPath></defs>`;
}
const shadow=(x,y,rx,ry)=>e(x,y,rx,ry,'#021020','opacity=".32"');
function wheel(n,x,y,size,slant=1){
  return e(x,y,size*slant,size,paint(n,'rubber'))+e(x-1,y-1,size*.53*slant,size*.53,paint(n,'steel'))+e(x,y,size*.18*slant,size*.18,'#0b2a42')+l(`M${x-size*.22} ${y-size*.34}l${size*.44} ${size*.68}`,'#edf7df',1.6);
}
function responder(n,x,y,color,scale=1){
  return g(`translate(${x} ${y}) scale(${scale})`,
    p('M-12-34L-13-8L-20-2Q-22 2-17 3H-7L-3-15L0-33Z','#072039')+
    p('M1-34L4-13L7 1H18Q21-2 17-5L13-10L11-35Z','#020d1e')+
    p('M-12-56Q-1-63 11-56L15-33Q3-28-15-32Z',color)+
    p('M-8-56L-4-34L0-32L1-56Z','#fff0a3')+l('M-14-42L13-42','#f8f5cf',4)+
    p('M-12-54Q-20-55-20-44L-15-27L-10-29L-12-43Z',color)+
    p('M10-55Q18-55 20-44L27-35L23-30L13-39L8-49Z',color)+
    p('M-16-29L-16-23L-10-22L-9-28Z',paint(n,'skin'))+
    p('M23-34L28-34L29-29L24-26L21-30Z',paint(n,'skin'))+
    p('M-5-62L-4-55Q2-51 7-56L6-65Z',paint(n,'skin'))+
    e(0,-69,8,10,paint(n,'skin'))+p('M-9-70Q-10-82 0-82Q10-81 9-69Z','#ffca50')+
    l('M-10-69L10-69','#fff3b1',3));
}
function winterEmergency(n){
  return r(0,0,600,260,paint(n,'sky'))+e(398,118,67,67,'#ffe6a2')+
    p('M319 116Q368 93 435 104T600 98V113Q491 106 425 121T319 129Z','#ffe3a3','opacity=".55"')+
    p('M446 204V110H485V92H526V145H560V128H600V232H446Z','#17445f')+
    p('M0 226L285 204L600 225V260H0Z',paint(n,'snow'))+
    p('M0 246L318 220L600 235V260H0Z','#071d33')+
    focal('shattered apartment and foreground ambulance',
      p('M20 239V99H65V84H117V97L146 79L161 111L180 102L194 133L215 116L239 148V237Z','#071b32')+
      p('M20 99H65V84H117V98H48V239H20Z','#a4d4e2')+
      p('M117 99L146 79L161 111L180 102L194 133L215 116L239 148L220 158L196 151L187 172L164 151L151 125L127 127Z','#e8d7b5')+
      Array.from({length:12},(_,i)=>{const x=62+i%3*42,y=125+Math.floor(i/3)*29;return r(x,y,20,17,(i===2||i===7)?'#ffe2a0':'#4386a3')+r(x,y+14,20,3,'#071b32');}).join('')+
      l('M122 115L140 142L131 161L153 179L143 215','#020c1a',8)+
      p('M212 234L235 216L258 234L279 220L293 239Z','#315871')+
      shadow(410,247,174,9)+p('M235 151H433L474 180L562 187L584 216V245H235Z',paint(n,'snow'))+
      p('M435 152L463 158L494 183L562 187L584 216H561L542 200L468 198Z','#a0cfdf')+
      p('M236 208H579V228H236Z',paint(n,'red'))+
      r(258,166,135,32,paint(n,'glass'),'rx="3"')+p('M431 164H451L479 187H431Z','#092b49')+
      l('M325 166V198M417 154V242M482 198V243','#5389a2',2)+
      r(295,137,85,13,'#087eac','rx="3"')+r(301,139,20,5,'#ebffff')+r(354,139,20,5,'#8dedff')+
      r(532,204,31,9,'#fff5bd')+wheel(n,281,241,20)+wheel(n,537,242,19,.88)+
      r(368,209,9,27,'#0b5d87')+r(359,218,27,9,'#0b5d87')+responder(n,203,251,'#f6a433',1.37))+
    p('M509 94L482 130H493L471 157H548L525 129H535Z','#124638')+
    l('M490 137L530 137','#ffdb7f',2)+e(508,121,3,3,'#ef6040')+e(499,145,3,3,'#ffdf8d');
}
function copperMine(n){
  return r(0,0,600,260,paint(n,'sky'))+
    p('M0 152L60 94L101 123L159 75L213 124L276 88L344 146L409 100L478 151L551 91L600 122V260H0Z','#093048')+
    p('M0 166L159 104L215 153L276 122L348 175L411 138L477 182L554 129L600 143V260H0Z','#246378')+
    p('M0 180Q162 143 278 178T600 185V260H0Z','#a76d37')+
    l('M0 194Q141 156 278 191T600 199M0 220Q170 184 306 213T600 225','#efba65',5)+
    p('M19 185V144L108 128L148 151V201Z','#09263e')+
    p('M25 145L108 131V185L25 199Z','#d9e5d6')+r(43,155,25,31,'#0b3655')+r(83,148,20,27,'#0b3655')+
    focal('large copper-mine haul truck',shadow(392,248,195,8)+
      p('M197 112L436 88L481 111L465 175L233 185Z',paint(n,'gold'))+
      p('M198 110L433 79L467 89L228 125L238 160L216 155Z','#fff0a6')+
      p('M238 130L470 103L464 147L245 166Z','#d4851a')+
      l('M274 124L284 157M321 118L331 151M369 113L380 146M417 108L428 140','#784a18',4)+
      p('M228 178L479 166L508 207H237Z','#112b40')+
      p('M459 142L525 136L563 178V226H462Z',paint(n,'gold'))+
      p('M470 149L519 144L544 175H470Z','#06233d')+p('M476 150L500 147L510 171H476Z','#69b7d1')+
      p('M526 137L550 147L582 190V225H562V177Z','#9b5516')+r(487,186,57,29,'#15354b')+
      Array.from({length:5},(_,i)=>l(`M492 ${190+i*5}h47`,'#a5d3d8',2)).join('')+
      l('M465 146V119L519 112V138M504 145V174','#fff3b4',3)+
      wheel(n,272,220,31)+wheel(n,426,218,31)+wheel(n,551,226,25,.8)+
      l('M474 180V226M463 186H485M463 198H485M463 210H485','#ffe7a7',3)+r(544,180,14,8,'#fff9ce'))+
    responder(n,166,253,'#ffba36',1.4)+
    l('M0 222L124 215M14 221V260M72 217V260M124 215V260','#061b30',5)+
    p('M0 245L118 237L142 245L23 253Z','#ffe3a3')+
    l('M26 242L40 250M57 240L70 247M89 238L102 245','#111f31',7);
}
function ballotDrum(n,x,base,width,height,color){
  const y=base-height;
  return shadow(x,base+2,width*.57,3)+
    p(`M${x-width/2} ${y}Q${x} ${y+10} ${x+width/2} ${y}V${base-6}Q${x} ${base+7} ${x-width/2} ${base-6}Z`,color)+
    p(`M${x+width*.2} ${y+4}L${x+width/2} ${y}V${base-6}Q${x+width*.3} ${base} ${x+width*.2} ${base-1}Z`,'#082940','opacity=".5"')+
    l(`M${x-width*.32} ${y+10}V${base-13}`,'#fff5d5',width*.045,'opacity=".55"')+
    e(x,y,width/2,6,paint(n,'steel'))+e(x,y-1,width*.39,3,color)+
    p(`M${x-5} ${y-14}H${x+5}V${y}Q${x} ${y+4} ${x-5} ${y}Z`,paint(n,'steel'))+e(x,y-14,6,2.4,'#072339')+
    r(x-width*.22,y+height*.31,width*.44,height*.44,'#fff3cf','rx="2"')+
    e(x,y+height*.42,width*.095,height*.095,'#153c54')+
    p(`M${x-width*.15} ${y+height*.69}Q${x-width*.17} ${y+height*.54} ${x} ${y+height*.54}Q${x+width*.17} ${y+height*.54} ${x+width*.15} ${y+height*.69}Z`,'#153c54');
}
function gambianVote(n){
  return r(0,0,600,260,paint(n,'sky'))+
    r(0,48,600,18,'#db342a')+r(0,69,600,7,'#fff0cf')+r(0,79,600,15,'#1566a0')+r(0,97,600,7,'#fff0cf')+r(0,107,600,18,'#16814f')+
    p('M0 205L600 180V260H0Z','#eac87b')+
    [[36,'#b93633'],[99,'#26629c'],[162,'#1b7455'],[460,'#69416b'],[514,'#79512f'],[568,'#7e8787']].map(([x,color])=>ballotDrum(n,x,223,46,75,color)).join('')+
    focal('hand releasing a marble into a large ballot drum',ballotDrum(n,347,251,182,139,'#e6aa32')+
      p('M258 124L347 119V245Q298 246 258 231Z','#fff1b2','opacity=".25"')+
      p('M0 95L115 91L180 112L224 108Q250 95 274 110L331 141L359 148Q375 151 371 162Q367 171 352 166L320 157L336 170Q347 180 337 187Q329 193 316 183L295 169L301 188Q304 202 292 203Q282 204 277 188L268 169L244 157Q220 173 192 164L135 145L0 157Z',paint(n,'skin'))+
      p('M0 87L103 89L137 148L0 167Z','#061e37')+p('M104 91L122 95L150 149L133 156Z','#fff6d5')+
      l('M240 126Q254 117 275 132L314 153M262 148L282 164M283 159L292 183','#7d402f',2.6)+
      e(348,121,14,14,paint(n,'marble'))+e(343,116,4,4,'#fff')+e(347,137,12,3,'#073148','opacity=".35"'))+
    l('M20 254L228 241M470 244L596 237','#f9e9b3',2);
}
function fujianTunnel(n){
  return r(0,0,600,260,paint(n,'sky'))+
    p('M0 173L79 74L131 118L219 58L312 142L397 56L480 122L543 94L600 157V260H0Z','#093249')+
    p('M51 260L78 144Q100 69 300 63Q496 63 522 144L554 260Z','#6d9ca7')+
    p('M88 260V155C88 50 513 50 513 155V260Z',paint(n,'concrete'))+
    p('M126 260V159C126 85 475 85 475 159V260Z','#fff0c5')+
    p('M149 260V162C149 108 451 108 451 162V260Z','#020a16')+
    l('M107 260V157C107 72 494 72 494 157V260','#d6ebe0',3)+l('M168 260V166C168 122 433 122 433 166V260','#4e7390',3)+
    p('M154 260L275 169H332L447 260Z','#17364f')+p('M213 260L289 174H319L394 260Z','#b86e2b','opacity=".55"')+
    l('M175 260L278 174M430 260L330 174','#e4b76c',3)+
    focal('burning truck in the tunnel mouth',
      p('M258 119Q223 104 248 85Q268 70 289 86Q306 62 334 83Q375 67 391 93Q415 104 395 126L356 149Z','#112237')+
      p('M230 169H354L374 187V224H230Z','#ffbc45')+
      p('M354 182H403L435 210V230H354Z',paint(n,'steel'))+p('M365 189H395L419 210H365Z','#06203a')+
      wheel(n,259,227,16)+wheel(n,411,232,15,.85)+
      p('M242 186Q212 159 241 126Q234 150 256 144Q252 111 281 93Q269 134 298 133Q301 100 323 91Q317 125 343 143Q366 128 367 111Q388 154 353 189Z',paint(n,'fire'))+
      p('M260 189Q244 163 272 145Q269 164 288 156Q290 132 311 120Q307 150 328 157Q341 148 342 139Q357 168 337 187Z','#fff5b2')+
      l('M247 195H349M243 201H342','#833a20',3)+p('M201 239L323 232L426 251L260 254Z','#fa9135','opacity=".4"'))+
    p('M17 211H101L139 232V253H17Z',paint(n,'red'))+p('M100 210H126L151 232V253H137V231Z','#9c2029')+
    r(29,219,59,22,'#d4f0e9')+r(112,216,14,13,'#083b5b')+wheel(n,41,250,10)+wheel(n,126,251,10,.85)+responder(n,182,256,'#ffd05d',1.12);
}
function dohaConference(n){
  return r(0,0,600,260,paint(n,'sky'))+
    p('M0 195V138H35V117H64V168H104V95L127 85L147 108V199H196V137H230V205H0Z','#08364e')+
    p('M409 199V138L436 128V199H458V101L491 88L515 109V200H540V145H570V120H600V216H409Z','#0b3d58')+
    l('M0 213Q149 193 300 209T600 205','#95dce2',4)+p('M0 232L600 215V260H0Z','#e8ba65')+
    l('M101 90V251M489 86V247','#e6f8e9',4)+
    p('M104 91Q158 75 211 97L205 190Q157 168 104 185Z','#fff8dd')+
    p('M144 84L158 94L145 105L158 116L145 127L158 138L145 149L158 160L146 174Q178 178 205 190L211 97Q178 84 144 84Z','#981e43')+
    p('M491 88Q540 73 586 94L582 124Q535 104 491 118Z','#14834f')+
    p('M491 118Q535 104 582 124L579 155Q537 134 491 149Z','#fff7d5')+
    p('M491 149Q537 134 579 155L576 183Q536 164 491 178Z','#d9362e')+
    focal('large conference lectern and paired microphones',shadow(318,253,167,6)+
      p('M164 144L349 135L455 174L259 191Z',paint(n,'steel'))+
      p('M177 156L350 148L383 244L203 256Z',paint(n,'dark'))+p('M350 148L443 180L454 242L383 244Z','#020d1e')+
      l('M181 159L346 151L377 239','#a1e1e8',3)+p('M247 193L304 188L322 230L261 235Z',paint(n,'gold'))+
      l('M253 144L242 103Q239 92 225 92M316 139L331 101Q338 87 352 91','#04182c',7)+
      e(220,92,18,8,'#021326')+e(359,91,19,8,'#021326')+
      l('M211 88L231 88M350 87L370 87','#c5f2ed',2)+l('M213 256L204 259M417 246L433 256','#06243b',4));
}
function serverCabinet(n,x,y,width,height,side){
  return p(`M${x} ${y}H${x+width}V${y+height}H${x}Z`,paint(n,'dark'))+
    p(`M${x+width} ${y}L${x+width+side} ${y+11}V${y+height+3}L${x+width} ${y+height}Z`,'#020c1b')+
    r(x+5,y+5,width-10,height-10,'#10344f')+
    Array.from({length:5},(_,i)=>{const yy=y+12+i*(height-20)/5;return r(x+10,yy,width-20,21,paint(n,'steel'),'rx="2"')+r(x+15,yy+4,width-44,13,'#06253e')+e(x+width-22,yy+8,2,2,'#8fe9dd')+e(x+width-15,yy+8,1.3,1.3,'#ffda78');}).join('')+
    l(`M${x+3} ${y+2}H${x+width-2}V${y+height-3}`,'#97e4e7',1.8);
}
function aiSafeguards(n){
  return r(0,0,600,260,paint(n,'sky'))+
    p('M0 0L209 83V227L0 260Z','#06192d')+p('M600 0L415 86V230L600 260Z','#04182c')+
    p('M0 260L210 191H414L600 260Z','#0b3c58')+l('M48 260L252 190M570 260L387 190M223 260L294 191M410 260L340 191','#40acc8',2)+
    serverCabinet(n,13,75,117,161,15)+serverCabinet(n,470,72,107,167,14)+l('M137 85V225M458 85V226','#73dfec',3)+
    focal('oversized brass lock and dimensional security chip',shadow(314,249,199,8)+
      p('M318 160L435 140L556 211L431 253Z','#116b9a')+
      l('M344 168L388 159L455 199L495 190M358 233L393 220L347 187M430 148L438 171L481 180','#87e8f1',3)+
      p('M359 168L427 152L507 202L438 225Z',paint(n,'steel'))+p('M359 168V182L438 241V225Z','#1d6388')+p('M438 225L507 202V217L438 241Z','#031c33')+
      p('M375 172L427 162L490 201L438 215Z','#062a4b')+l('M391 178L427 171L473 199L438 207Z','#55cce2',2)+
      [0,1,2,3,4,5].map(i=>l(`M${366+i*10} ${190+i*7}l-15 4M${453+i*9} ${224-i*3}l14 10`,'#e2d891',4)).join('')+
      l('M181 150V120C181 63 292 63 292 120V152','#020c19',28)+l('M181 150V120C181 63 292 63 292 120V152',paint(n,'steel'),19)+
      l('M176 133V119Q176 83 207 78','#f4fff3',3)+
      p('M148 141L275 130L326 158V235L187 256L148 230Z',paint(n,'gold'))+p('M275 130L326 158V235L283 217Z','#a45514')+
      l('M155 148L270 138M157 150V225L187 247','#fff4bc',4)+e(226,181,16,17,'#402916')+p('M218 191H234L244 224L211 229Z','#402916')+l('M166 234L269 220','#bd6b19',3));
}
const drawings={ukraine:winterEmergency,mine:copperMine,vote:gambianVote,tunnel:fujianTunnel,doha:dohaConference,ai:aiSafeguards};
export function leadArtwork(name){
  const draw=drawings[name];
  return draw?materials(name)+`<g clip-path="${paint(name,'frame')}">${draw(name)}</g>`:null;
}
