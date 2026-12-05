// Original dimensional editorial drawings, not photographs or incident reconstructions.
// Every scene shares a natural 600×260 camera; materials live inside the illustration.
const r=(x,y,w,h,fill,attrs='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${attrs}/>`;
const p=(d,fill,attrs='')=>`<path d="${d}" fill="${fill}" ${attrs}/>`;
const e=(x,y,rx,ry,fill,attrs='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${attrs}/>`;
const l=(d,color,width=1,attrs='')=>p(d,'none',`stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${attrs}`);
const g=(transform,content)=>`<g transform="${transform}">${content}</g>`;
const paint=(name,material)=>`url(#${name}-${material})`;
const gradient=(id,colors,diagonal=false)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${diagonal?'1':'0'}" y2="1">${colors.map((color,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${color}"/>`).join('')}</linearGradient>`;
const skies={ukraine:['#9cbdd4','#dbe7e9','#eef0e5'],mine:['#d9c58f','#f6e8be','#fff1d2'],vote:['#d2dec2','#eef2d8','#faf1d5'],tunnel:['#afd3dd','#e5ece4','#e8e8d7'],doha:['#8fc9dd','#dce9e7','#f4e3bf'],ai:['#abc7d4','#dfebed','#e7edf0']};
function materials(name){
  return `<defs>${gradient(name+'-sky',skies[name])}${gradient(name+'-steel',['#e9f1ef','#7f98a2','#ced7d6','#58717c'],true)}${gradient(name+'-glass',['#a8d7e5','#466e87','#203f58'],true)}${gradient(name+'-concrete',['#e5e3d3','#b2b7ad','#7e8d88'],true)}${gradient(name+'-red',['#f0774d','#c82e27','#7f2528'],true)}${gradient(name+'-gold',['#ffe49c','#deb353','#9d6c24'],true)}${gradient(name+'-skin',['#e8b083','#b6754e','#74452f'],true)}${gradient(name+'-snow',['#f9faf3','#d8e2e4','#95aebc'],true)}${gradient(name+'-rubber',['#3f5055','#1e292f','#0e1b25'],true)}${gradient(name+'-dark',['#4c6875','#203b4b','#112532'],true)}${gradient(name+'-road',['#8ca2a4','#647a82','#425765'])}<radialGradient id="${name}-fire"><stop stop-color="#fff5a2"/><stop offset=".4" stop-color="#ffb43e"/><stop offset="1" stop-color="#cd4629"/></radialGradient><radialGradient id="${name}-marble" cx=".3" cy=".25"><stop stop-color="#fff"/><stop offset=".3" stop-color="#cae9ec"/><stop offset=".75" stop-color="#76b4c6"/><stop offset="1" stop-color="#376b86"/></radialGradient><filter id="${name}-shadow" x="-40%" y="-100%" width="180%" height="300%"><feGaussianBlur stdDeviation="3"/></filter><clipPath id="${name}-frame">${r(0,0,600,260,'#fff')}</clipPath></defs>`;
}
const shadow=(name,x,y,rx,ry)=>e(x,y,rx,ry,'#152c38',`opacity=".2" filter="${paint(name,'shadow')}"`);
function wheel(name,x,y,size,slant=1){
  return e(x,y,size*slant,size,paint(name,'rubber'))+e(x-1,y-1,size*.53*slant,size*.53,paint(name,'steel'))+e(x,y,size*.18*slant,size*.18,'#344e5b')+l(`M${x-size*.22} ${y-size*.34}l${size*.44} ${size*.68}`,'#edf0e3',1.2);
}
function responder(name,x,y,color,scale=1){
  return g(`translate(${x} ${y}) scale(${scale})`,shadow(name,1,1,18,3)+
    p('M-12-34L-13-8L-20-2Q-22 2-17 3H-7L-3-15L0-33Z','#233e50')+
    p('M1-34L4-13L7 1H18Q21-2 17-5L13-10L11-35Z','#162e3e')+
    p('M-12-56Q-1-63 11-56L15-33Q3-28-15-32Z',color)+
    p('M-8-56L-4-34L0-32L1-56Z','#f0d978')+l('M-14-42L13-42','#e2dfb6',4)+
    p('M-12-54Q-20-55-20-44L-15-27L-10-29L-12-43Z',color)+
    p('M10-55Q18-55 20-44L27-35L23-30L13-39L8-49Z',color)+
    p('M-16-29L-16-23L-10-22L-9-28Z',paint(name,'skin'))+
    p('M23-34L28-34L29-29L24-26L21-30Z',paint(name,'skin'))+
    p('M-5-62L-4-55Q2-51 7-56L6-65Z',paint(name,'skin'))+
    e(0,-69,8,10,paint(name,'skin'))+p('M-9-70Q-10-82 0-82Q10-81 9-69Z','#f4d36a')+
    l('M-10-69L10-69','#fff0ad',3)+p('M-9-68L-5-65L-4-75Z','#705d42'));
}
function facade(name,x,y,width,height,rows=5){
  const windows=Array.from({length:rows*5},(_,i)=>{
    const wx=x+12+(i%5)*(width-25)/5,wy=y+13+Math.floor(i/5)*(height-23)/rows;
    return r(wx,wy,9,13,i%7===0?'#ead6a1':paint(name,'glass'))+l(`M${wx} ${wy+13}h10`,'#d9e2df',1);
  }).join('');
  return p(`M${x} ${y}H${x+width}V${y+height}H${x}Z`,paint(name,'concrete'))+
    p(`M${x+width} ${y}L${x+width+20} ${y+12}V${y+height+1}L${x+width} ${y+height}Z`,'#738e9b')+
    p(`M${x-4} ${y}L${x+13} ${y-8}H${x+width+8}L${x+width+21} ${y+12}L${x+width} ${y}Z`,'#e3e5d8')+windows+
    Array.from({length:rows-1},(_,i)=>l(`M${x} ${y+(i+1)*height/rows}h${width}`,'#718b94',.65,'opacity=".5"')).join('');
}

function winterEmergency(n){
  return r(0,0,600,260,paint(n,'sky'))+
    p('M0 49Q77 29 174 43T362 38T600 45V62H0Z','#f2f1e4','opacity=".45"')+
    facade(n,9,65,136,137,6)+facade(n,168,41,117,158,7)+
    p('M187 42L203 23L221 41L236 30L252 41L273 33L285 44Z','#7e949e')+
    p('M207 60L225 56L233 80L214 95L202 81Z','#3b505c')+
    p('M205 66L216 62L218 83L208 80Z','#bccbd0')+
    p('M0 198Q116 176 233 191L600 185V260H0Z',paint(n,'snow'))+
    p('M0 222L253 199L600 212V260H0Z',paint(n,'road'))+
    p('M0 223L253 201L600 214L600 221L253 206L0 232Z','#f4f4e9')+
    l('M47 259L278 214M398 259L341 215','#bdcfd3',2,'opacity=".6"')+
    shadow(n,351,213,50,6)+r(341,155,13,56,'#77583d')+
    p('M347 32Q328 73 311 87L328 84Q312 111 293 126L313 121Q299 151 279 167L300 165L282 190Q346 210 409 191L392 168L413 172Q391 150 380 124L398 130Q373 109 366 83L381 90Q360 67 347 32Z','#244f43')+
    p('M347 34Q341 64 327 85L344 80L323 118L341 110L312 158L339 145L306 188L356 195L349 146L359 155L352 110L364 118L350 77Z','#447b60')+
    l('M325 95Q350 107 373 101M305 143Q351 159 390 149M306 178Q348 189 392 178','#e6d3a1',2)+
    [[335,95],[363,121],[324,143],[372,166],[339,178]].map(([x,y],i)=>e(x,y,3.8,4.2,i%2?'#f0c868':'#b83730')).join('')+
    p('M347 25L350 33L359 34L352 40L354 48L347 43L340 48L342 40L335 34L344 33Z','#f1cd70')+
    shadow(n,470,240,100,8)+p('M382 176H501L546 195V232H382Z',paint(n,'snow'))+
    p('M501 176L532 183L559 207V232H546V196Z','#a0bac4')+
    p('M383 213H546V225H383Z',paint(n,'red'))+
    p('M489 183H503L529 198H489Z',paint(n,'glass'))+r(397,184,74,25,paint(n,'glass'),'rx="3"')+
    l('M435 184V208M482 178V232','#a1b3b8',1.5)+r(508,210,21,5,'#f1e7c7')+
    r(416,167,42,8,'#287caa','rx="2"')+r(420,169,10,3,'#c7eaf0')+r(446,169,9,3,'#78bbd1')+
    wheel(n,410,232,13)+wheel(n,527,233,12,.85)+
    r(450,217,5,16,'#3f7993')+r(445,222,15,5,'#3f7993')+
    responder(n,245,251,'#c96c32',.88)+responder(n,369,250,'#2e5e78',1.04)+
    l('M20 249Q70 242 110 247M545 252L590 253','#e0e8e6',2);
}

function copperMine(n){
  return r(0,0,600,260,paint(n,'sky'))+
    p('M0 111Q24 108 47 91Q78 69 94 55Q108 53 127 66Q143 81 166 93Q198 65 225 48Q239 51 255 72Q286 47 307 43Q326 47 354 70Q370 60 387 58Q411 71 449 101Q478 76 514 50Q538 54 559 76Q581 91 600 100V260H0Z','#bba775')+
    p('M0 126Q51 99 94 55Q95 76 74 109L127 91Q142 101 166 115Q202 71 225 48Q228 75 210 108L255 99Q276 67 307 43Q307 80 285 119L354 90Q366 75 387 58Q386 97 371 131L449 128Q486 79 514 50Q508 89 486 123Q541 107 600 112V260H0Z','#cdbb84')+
    l('M21 117Q59 99 86 82M104 85L129 93M196 100Q210 85 221 74M281 99L298 75M387 100L414 119M481 113L500 85','#897b55',1.2,'opacity=".5"')+
    p('M0 145Q146 109 259 137T600 135V260H0Z','#dec994')+
    p('M30 154Q190 110 333 144T600 147L600 160Q460 177 326 156T30 166Z','#a49061')+
    p('M2 183Q144 149 269 174T590 174L600 190Q417 215 269 187T0 201Z','#baa270')+
    p('M0 214Q167 180 309 203T600 207V260H0Z','#dfc18a')+
    l('M30 157Q183 120 327 148T590 152M8 187Q166 160 273 179T585 179','#efe1b5',2.5)+
    p('M39 170L148 153L206 172V211H39Z','#d4cbb0')+p('M40 172L148 157L148 195L40 211Z','#eee5c6')+
    p('M147 157L204 173V212L147 195Z','#a59979')+
    l('M39 170L148 153L207 172','#4a626b',5)+r(59,180,25,22,paint(n,'glass'))+r(102,173,28,21,paint(n,'glass'))+
    shadow(n,411,237,133,10)+p('M302 143L451 140L480 168L462 196L324 194Z',paint(n,'gold'))+
    p('M304 144L438 136L450 142L326 153L331 181L310 177Z','#ffe7a7')+
    p('M325 155L452 146L468 168L459 180L331 182Z','#b4832e')+
    l('M350 155L354 177M384 152L390 177M420 150L427 178','#8b631f',2)+
    p('M335 192H474L502 212H333Z','#66706a')+
    p('M459 166L502 168L520 199V219H468Z',paint(n,'gold'))+
    p('M468 172H497L508 191H468Z',paint(n,'glass'))+
    p('M503 169L528 178L541 207V218H520V198Z','#b38632')+
    r(479,199,26,14,'#5e6460')+Array.from({length:5},(_,i)=>l(`M481 ${201+i*2.5}h21`,'#a4a99a',1)).join('')+
    l('M469 171L466 154H502V166M492 171V190','#e7d8a4',2)+l('M506 180L521 170V194','#4f6269',2)+
    wheel(n,351,217,23)+wheel(n,449,217,23)+wheel(n,513,219,19,.78)+
    l('M463 197L465 220M457 201H470M457 209H470M457 217H470','#f4dfa0',2)+
    responder(n,234,244,'#df8a34',.96)+responder(n,184,241,'#b97535',.76)+
    l('M0 234L156 221M10 234L10 259M58 230V259M105 226V253M151 222V249','#4d6971',2)+
    l('M0 248L158 236','#80928a',1)+p('M541 241L554 225L565 243Z','#bba174');
}

function ballotDrum(n,x,base,width,height,color){
  const y=base-height;
  return shadow(n,x,base+2,width*.57,3)+
    p(`M${x-width/2} ${y}Q${x} ${y+10} ${x+width/2} ${y}V${base-6}Q${x} ${base+7} ${x-width/2} ${base-6}Z`,color)+
    p(`M${x+width*.2} ${y+4}L${x+width/2} ${y}V${base-6}Q${x+width*.3} ${base} ${x+width*.2} ${base-1}Z`,'#122c38','opacity=".25"')+
    l(`M${x-width*.32} ${y+10}V${base-13}`,'#fff5d5',width*.045,'opacity=".45"')+
    e(x,y,width/2,6,paint(n,'steel'))+e(x,y-1,width*.39,3,color)+
    p(`M${x-5} ${y-14}H${x+5}V${y}Q${x} ${y+4} ${x-5} ${y}Z`,paint(n,'steel'))+
    e(x,y-14,6,2.4,'#293f46')+
    r(x-width*.22,y+height*.31,width*.44,height*.44,'#e8e5ce','rx="2"')+
    e(x,y+height*.42,width*.095,height*.095,'#667b7c')+
    p(`M${x-width*.15} ${y+height*.69}Q${x-width*.17} ${y+height*.54} ${x} ${y+height*.54}Q${x+width*.17} ${y+height*.54} ${x+width*.15} ${y+height*.69}Z`,'#667b7c')+
    l(`M${x-width/2} ${base-9}Q${x} ${base+2} ${x+width/2} ${base-9}`,'#fff3d4',1,'opacity=".5"');
}
function gambianVote(n){
  return r(0,0,600,260,paint(n,'sky'))+
    p('M0 0H600V72L0 60Z','#c5b99a')+r(0,0,600,18,'#ac3f37')+r(0,22,600,12,'#31557d')+r(0,38,600,18,'#377b55')+
    p('M14 83L532 76L590 174L0 181Z','#e7d4a9')+
    p('M0 181L590 174L600 260H0Z','#ac9771')+
    l('M0 221L594 211M88 180L63 260M513 177L563 260','#e0cba0',1.5)+
    [[44,'#b55343'],[111,'#467e97'],[178,'#61967b'],[422,'#806183'],[489,'#9b7958'],[556,'#879385']].map(([x,color])=>ballotDrum(n,x,217,49,76,color)).join('')+
    ballotDrum(n,300,247,101,110,'#d3a84f')+
    p('M0 72L88 69L141 86L190 87Q211 77 236 82L286 104L326 123Q334 127 331 135Q329 141 320 140L291 130L311 142Q317 149 310 154Q304 157 297 152L268 134L280 147Q285 154 278 158Q271 162 264 155L244 138L230 125L207 131Q186 137 165 126L124 114L0 118Z',paint(n,'skin'))+
    p('M0 63L71 67L90 119L0 128Z','#34536c')+
    p('M63 69L82 72L98 118L82 123Z','#e9e9d8')+
    l('M220 98Q244 92 267 113M269 121L290 131M273 130L287 143M241 126L256 143','#8d583b',1.7)+
    e(300,119,8,8,paint(n,'marble'))+e(297,116,2.2,2.2,'#fff')+
    e(300,134,6,2,'#4e635f','opacity=".3"');
}

function fujianTunnel(n){
  return r(0,0,600,260,paint(n,'sky'))+
    p('M0 140Q24 127 54 96Q79 67 104 57Q124 56 140 74Q168 105 190 126Q221 91 252 70Q271 70 293 92Q332 47 363 38Q382 39 400 57Q426 89 459 109Q488 76 510 74Q534 79 555 99Q581 122 600 128V260H0Z','#7faaa2')+
    p('M0 165Q53 118 88 117Q111 120 140 136Q165 111 190 112Q212 124 235 153Q278 136 304 114Q328 87 351 72Q378 82 397 114Q419 123 440 135Q469 114 493 111Q541 117 600 151V260H0Z','#96b7a2')+
    p('M81 260L111 147Q130 80 255 58Q420 40 501 120L532 260Z','#7b8e86')+
    p('M115 260V168C115 44 489 44 489 168V260Z',paint(n,'concrete'))+
    p('M143 260V169C143 70 461 70 461 169V260Z','#b9bca9')+
    p('M171 260V172C171 94 433 94 433 172V260Z',paint(n,'dark'))+
    l('M128 260V169C128 59 477 59 477 169V260','#f0ead4',2)+
    [0,1,2,3].map(i=>g(`translate(${(1-(1-i*.12))*302} ${(1-(1-i*.12))*168}) scale(${1-i*.12})`,l('M184 260V177C184 111 421 111 421 177V260','#84988c',2,'opacity=".5"'))).join('')+
    p('M171 260L283 167H328L433 260Z',paint(n,'road'))+
    p('M233 260L294 190L310 184L363 260Z','#c98e52','opacity=".42"')+
    l('M209 260L289 177M406 260L323 178','#c2ccbe',2)+l('M302 242L303 257M305 212L305 226M306 191L306 202','#ede6ba',3)+
    shadow(n,332,218,58,4)+p('M290 171H349L359 205H287Z','#8a735a')+
    p('M348 182H373L389 198V213H350Z','#c3bd98')+
    p('M355 187H370L381 199H355Z',paint(n,'glass'))+wheel(n,303,214,9)+wheel(n,373,215,9)+
    p('M288 187Q262 172 281 146Q286 157 295 153Q294 128 318 114Q307 146 328 151Q345 144 350 123Q363 165 343 189Z',paint(n,'fire'))+
    p('M297 189Q288 169 308 157Q306 175 319 168Q317 149 330 144Q329 169 338 185Z','#ffde75')+
    p('M297 140Q269 131 279 114Q250 104 267 87Q245 71 264 56Q292 47 305 64Q335 42 356 66Q397 57 403 83Q432 96 406 115Q387 125 361 118Q341 142 318 130Z','#465758','opacity=".9"')+
    p('M282 103Q299 81 320 93Q332 70 354 82Q379 71 391 96Q368 94 353 111Q317 115 304 123Z','#788481','opacity=".7"')+
    shadow(n,135,247,76,6)+p('M63 204H137L171 219V246H60Z',paint(n,'red'))+
    p('M138 203H171L196 223V246H170V219Z','#a93429')+
    r(73,210,54,24,paint(n,'steel'))+l('M77 215H123M77 222H123M77 229H123','#6b7b7c',2)+
    p('M145 208H167L184 222H145Z',paint(n,'glass'))+r(143,196,23,6,'#a9d8e0')+
    wheel(n,84,245,11)+wheel(n,167,245,11,.85)+responder(n,224,255,'#d5ac55',.86)+
    l('M122 249Q244 230 258 251Q290 258 359 249','#b8a47a',3);
}

function dohaConference(n){
  return r(0,0,600,260,paint(n,'sky'))+
    p('M0 152Q160 146 297 154T600 151V214H0Z','#8cbdc3')+
    p('M23 157V90L69 81V159Z','#7d9eaa')+p('M70 81L83 91V159H69Z','#547b8d')+
    p('M97 159V63L138 52V160Z',paint(n,'glass'))+p('M138 52L151 67V160H138Z','#709cae')+
    p('M165 160V93L199 88L211 100V160Z','#b7c7c5')+
    p('M230 160L235 49Q251 28 268 49L273 160Z',paint(n,'steel'))+
    [0,1,2,3,4,5].map(i=>l(`M${234+i} ${62+i*15}L${268-i} ${43+i*15}M${235+i} ${43+i*15}L${269-i} ${62+i*15}`,'#547c91',.8,'opacity=".65"')).join('')+
    p('M350 161Q324 116 344 56H378Q400 118 380 161Z',paint(n,'glass'))+
    [0,1,2,3,4].map(i=>l(`M337 ${76+i*16}L386 ${91+i*13}M341 ${67+i*16}L389 ${79+i*14}`,'#b7d5d9',1,'opacity=".55"')).join('')+
    p('M417 162V89L446 84L459 95V162Z','#82a7b6')+p('M474 162V65L512 56V162Z',paint(n,'glass'))+
    p('M511 56L524 69V162H511Z','#638d9d')+r(542,95,32,67,'#b2c8c8')+
    [0,1,2,3,4,5].map(i=>l(`M101 ${77+i*12}L135 ${68+i*12}M478 ${78+i*12}L507 ${71+i*12}`,'#d9e7e2',1,'opacity=".55"')).join('')+
    l('M0 176Q150 166 293 176T600 173M27 187L174 186M401 182L571 180','#d5e8dc',2)+
    p('M0 213L600 191V260H0Z','#ceb58b')+p('M0 225L600 203V212L0 235Z','#f1dcb8')+
    p('M152 233L423 224L506 260H91Z','#9b6b57')+l('M176 239L418 230','#ead3ac',1.5)+
    l('M126 69V245M471 72V237','#dfe7db',3)+
    p('M127 71Q161 62 191 75L188 129Q161 116 127 128Z','#faf6df')+
    p('M151 68L158 73L151 78L158 83L151 88L158 93L151 98L158 103L151 108L158 113L151 119Q172 121 188 129L191 75Q173 67 151 68Z','#8d304a')+
    p('M473 74Q510 64 546 78L543 94Q509 83 473 93Z','#317c58')+
    p('M473 93Q509 83 543 94L542 111Q509 101 473 110Z','#f9f2da')+
    p('M473 110Q509 101 542 111L541 128Q508 116 473 128Z','#b54339')+
    shadow(n,305,250,57,6)+p('M258 175L322 171L342 235L276 242Z',paint(n,'dark'))+
    p('M322 171L349 184L362 233L342 235Z','#1b3544')+
    p('M246 168L320 163L354 178L277 185Z',paint(n,'steel'))+
    l('M286 166L280 144Q274 137 267 138M309 164L318 139Q326 132 333 135','#263f4c',3)+
    e(265,138,7,3.5,'#182d39')+e(335,135,7,3.5,'#182d39')+
    p('M296 188L312 187L319 218L303 221Z','#9f8654','opacity=".7"')+
    l('M282 241L276 250M341 236L348 247','#324854',3);
}

function serverCabinet(n,x,y,width,height,side){
  return p(`M${x} ${y}H${x+width}V${y+height}H${x}Z`,paint(n,'dark'))+
    p(`M${x+width} ${y}L${x+width+side} ${y+11}V${y+height+3}L${x+width} ${y+height}Z`,'#112635')+
    r(x+5,y+5,width-10,height-10,'#223e4e')+
    Array.from({length:6},(_,i)=>{
      const yy=y+10+i*(height-20)/6;
      return r(x+10,yy,width-20,21,paint(n,'steel'),'rx="2"')+r(x+15,yy+4,width-44,13,'#203c4d')+
        [0,1,2,3,4].map(j=>l(`M${x+18+j*8} ${yy+7}v6`,'#557887',1)).join('')+
        e(x+width-22,yy+8,2,2,'#afd7b8')+e(x+width-15,yy+8,1.3,1.3,'#e4cb83');
    }).join('')+
    p(`M${x+width*.12} ${y+5}L${x+width*.35} ${y+5}L${x+width*.65} ${y+height-5}H${x+width*.45}Z`,'#b3d9df','opacity=".06"')+
    l(`M${x+3} ${y+2}H${x+width-2}V${y+height-3}`,'#9cb9bf',1.3,'opacity=".65"');
}
function aiSafeguards(n){
  return r(0,0,600,260,paint(n,'sky'))+
    p('M0 0H600L417 95H207Z','#dfe8e6')+
    p('M0 0L206 95V222L0 260Z','#647f8d')+
    p('M600 0L417 95V222L600 260Z','#7893a0')+
    p('M0 260L207 192H417L600 260Z',paint(n,'steel'))+
    r(206,92,212,105,'#afc7ce')+r(237,111,151,82,'#d9e6e2')+
    l('M228 18L265 18L279 82H264ZM376 18H410L374 82H359Z','#faf9e5',5)+
    l('M48 260L250 193M554 260L381 193M226 260L295 193M390 260L336 193','#cededb',1.2,'opacity=".65"')+
    serverCabinet(n,22,48,124,187,17)+serverCabinet(n,151,85,49,127,7)+
    serverCabinet(n,452,47,122,189,15)+serverCabinet(n,400,86,47,127,5)+
    shadow(n,320,246,112,9)+
    p('M284 186L380 170L449 222L348 249Z','#27566a')+
    l('M302 194L328 190L377 227L417 218M322 230L343 222L313 201M365 181L370 192L398 197','#a1b3a5',1.7)+
    p('M328 186L367 178L409 210L365 224Z',paint(n,'steel'))+
    p('M328 186V193L365 231V224Z','#536c77')+p('M365 224L409 210V217L365 231Z','#243e4d')+
    p('M338 188L365 182L397 208L367 217Z','#233c4d')+
    [0,1,2,3,4,5].map(i=>l(`M${335+i*5} ${198+i*4}l-9 2M${378+i*5} ${214-i*2.2}l7 5`,'#d5c997',2)).join('')+
    p('M231 159V132C231 91 299 91 299 132V166',paint(n,'dark'))+
    l('M237 158V132C237 100 293 100 293 132V161',paint(n,'steel'),12)+
    l('M235 147V132C235 112 250 104 263 104','#ecf2e7',2.5)+
    p('M219 154L285 149L308 166V229L237 238L219 221Z',paint(n,'gold'))+
    p('M285 149L308 166V229L286 218Z','#9b7739')+
    l('M222 158L282 154M223 160V218L238 232','#fff0b5',2)+
    e(258,184,9,10,'#503e2b')+p('M254 190H262L267 210L251 212Z','#503e2b')+
    l('M227 226L278 220','#936d31',1.5);
}

const drawings={ukraine:winterEmergency,mine:copperMine,vote:gambianVote,tunnel:fujianTunnel,doha:dohaConference,ai:aiSafeguards};
export function leadArtwork(name){
  const draw=drawings[name];
  if(!draw)return null;
  return materials(name)+`<g clip-path="${paint(name,'frame')}">${draw(name)}</g>`;
}
