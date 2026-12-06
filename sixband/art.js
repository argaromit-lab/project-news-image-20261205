(() => {
  'use strict';
  const rect=(x,y,w,h,fill,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
  const circle=(x,y,r,fill,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
  const path=(d,fill,extra='')=>`<path d="${d}" fill="${fill}" ${extra}/>`;
  const line=(x,y,x2,y2,color,width=2)=>`<path d="M${x},${y}L${x2},${y2}" fill="none" stroke="${color}" stroke-width="${width}"/>`;
  const wheel=(x,y,r)=>circle(x,y,r,'#101820')+circle(x,y,r*.60,'#45535c')+circle(x,y,r*.27,'#a8b8ba');
  const sky=(id,top,bottom)=>`<defs><linearGradient id="s${id}" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>${rect(0,0,600,190,`url(#s${id})`)}`;
  const hills=(a,b)=>path('M0 117L50 79 107 102 170 55 234 105 307 77 374 107 431 65 520 108 600 71V190H0Z',a)+path('M0 150L75 115 152 139 209 109 300 142 389 115 485 138 600 104V190H0Z',b);
  const ambulance=(x,y)=>`<g transform="translate(${x} ${y})">${path('M0 5H76L92 24V50H0Z','#f6f5e9')}${rect(58,11,15,17,'#216d91')}${path('M76 11L86 24H76Z','#216d91')}${rect(0,31,92,7,'#d62c25')}${rect(17,11,7,24,'#d62c25')}${rect(9,19,23,7,'#d62c25')}${rect(57,0,18,6,'#34b4ef')}${wheel(19,49,9)}${wheel(73,49,9)}</g>`;
  const truck=(x,y,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})">${path('M0 30L25 5H193L175 49H8Z','#f3b52e','stroke="#5d3a11" stroke-width="3"')}${path('M27 5L44 17H184L193 5Z','#fff0a4')}${path('M8 49H170V69H0V49Z','#a76c13')}${path('M170 12H207L230 39V70H169Z','#fac448','stroke="#5d3a11" stroke-width="3"')}${path('M184 20H202L216 38H184Z','#143d51')}${rect(211,46,18,8,'#fff2bb')}${rect(0,64,230,10,'#393b35')}${wheel(39,72,24)}${wheel(143,72,24)}${wheel(202,72,24)}${line(33,27,169,27,'#a7771c',3)}${line(177,16,177,58,'#7a5718',3)}</g>`;
  const ship=(x,y,scale=1,color='#17475c')=>`<g transform="translate(${x} ${y}) scale(${scale})">${path('M0 37H184L165 66H26Z',color)}${rect(22,24,124,17,'#df7751')}${rect(144,7,24,32,'#f5ebd5')}${rect(147,13,18,8,'#1e5164')}${rect(151,-7,6,16,'#223444')}${line(60,17,60,36,'#192e3d',3)}${line(30,26,140,26,'#f1b978',2)}</g>`;
  const scenes={
    1:()=>{
      let buildings='';
      for(let j=0;j<5;j++){
        const x=j*111-8, y=25+(j%2)*18;
        buildings+=rect(x,y,100,151,'#637a90')+path(`M${x+70} ${y}H${x+100}V176H${x+70}Z`,'#425769');
        for(let r=0;r<4;r++)for(let c=0;c<4;c++)buildings+=rect(x+10+c*21,y+12+r*26,10,15,(c+r+j)%3?'#173a56':'#ffc75b');
      }
      return sky(1,'#76bde0','#f4b970')+circle(507,58,30,'#ffe6a1')+buildings+
        path('M230 20L269 48 255 66 275 79 260 109 278 142H208L228 114 218 93 239 71 219 52Z','#222c37')+
        path('M227 143L278 131 306 158 247 172 190 158Z','#b0a38f')+
        rect(0,151,600,39,'#183d54')+path('M348 143H600V155H348Z','#b5c5ca')+
        [373,419,465,511,557].map(x=>rect(x,143,9,47,'#899da8')).join('')+
        ambulance(63,65)+path('M250 148L259 130 267 148Z','#e8a23d')+line(0,173,312,173,'#cdaf77',3);
    },
    2:()=>sky(2,'#e58a32','#ffdd85')+circle(513,61,32,'#ffe7a7')+hills('#a44923','#c17b3c')+
      path('M0 143C122 108 230 113 367 147L600 125V190H0Z','#e4ab58')+
      rect(19,105,142,34,'#e9ddbd')+path('M14 105L36 92H153L170 105Z','#647363')+
      [35,69,103,137].map(x=>rect(x,112,15,18,'#31565a')).join('')+
      truck(240,42,1.02)+path('M186 151V75M170 92H206M172 78H204','none','stroke="#414b3d" stroke-width="5"')+
      path('M187 76L223 70V148','none','stroke="#414b3d" stroke-width="4"')+
      rect(184,126,46,6,'#f5db7e')+rect(34,145,137,25,'#e6eddf')+
      [43,63,83,103,123,143].map(x=>rect(x,150,14,10,'#25566a')).join('')+wheel(57,172,9)+wheel(147,172,9),
    3:()=>sky(3,'#486a8b','#e7a87b')+circle(494,67,29,'#ffd29b')+
      path('M0 124L61 99 146 115 233 88 337 110 420 92 600 121V190H0Z','#344b4a')+
      rect(45,75,329,77,'#b6b3a2')+path('M30 76L80 55H351L388 76Z','#d6cdb9')+
      rect(184,83,56,69,'#555b57')+Array.from({length:6},(_,i)=>rect(53+i*53,84,34,24,'#3f515c')).join('')+
      rect(0,148,600,42,'#766c53')+rect(0,159,600,6,'#9f9d83')+
      line(447,21,447,150,'#d5d9d5',4)+path('M449 39C477 25 490 53 521 39V72C489 85 475 57 449 72Z','#e8e6d6')+
      [44,53,62].map(y=>path(`M449 ${y}C478 ${y-13} 493 ${y+13} 521 ${y}`,'none','stroke="#b74c43" stroke-width="4"')).join('')+
      rect(449,37,25,20,'#233d64')+path('M421 160L445 125 465 160Z','#333b39')+
      circle(551,142,12,'#efb15e')+rect(543,153,16,28,'#f3e2be'),
    4:()=>sky(4,'#009b9b','#7addbd')+path('M0 140L49 75 88 125 129 87 181 138 225 89 285 132 332 85 381 133 445 81 500 137 600 95V190H0Z','#166d67')+
      [105,260,420].map((x,i)=>`<g>${rect(x,85,95,84,['#b62029','#155884','#edb53f'][i])}<ellipse cx="${x+47}" cy="85" rx="47" ry="12" fill="#f4e6be"/>${rect(x+20,77,55,10,'#273a40')}${circle(x+48,118,18,'#f6e8c8')}</g>`).join('')+
      path('M239 0C226 20 217 38 232 49L288 83C308 95 320 76 309 64L273 30 285 0Z','#b76d45','stroke="#6d3927" stroke-width="2"')+
      circle(301,81,11,'#fff8d6','stroke="#617e78" stroke-width="2"'),
    5:()=>sky(5,'#08618b','#72c3d6')+rect(0,128,600,62,'#176e8a')+
      [20,205,398].map((x,i)=>path(`M${x} 135L${x+75} ${52+i*7} ${x+156} 135Z`,'#e6d2a8','stroke="#39494c" stroke-width="4"')+path(`M${x+75} ${52+i*7}V135H${x+118}Z`,'#a58d6a')).join('')+
      path('M264 93L281 121 281 150 254 150Z','#273745')+circle(267,89,10,'#bd8659')+
      path('M285 131L311 136 307 157H290Z','#e55b31')+
      [0,1,2,3,4,5,6,7,8,9,10,11].map(i=>line(25+i*53,14,8+i*53,56,'#b4e8f4',3)).join('')+
      path('M0 158Q22 151 45 159T90 159T135 159T180 159T225 159T270 159T315 159T360 159T405 159T450 159T495 159T540 159T600 159','none','stroke="#8bd7df" stroke-width="3"'),
    6:()=>sky(6,'#c94b26','#fbc75b')+hills('#664345','#6f6870')+rect(0,125,600,65,'#087b98')+
      circle(389,73,42,'#342e38')+circle(416,50,34,'#42363d')+circle(442,31,28,'#51404a')+
      ship(217,80,1.4,'#1a3044')+
      path('M321 133C293 103 325 91 317 63 345 80 334 91 354 100 363 71 380 80 374 42 411 77 393 91 415 106 426 126 411 142 389 145Z','#e94c1d')+
      path('M343 137C327 117 350 101 353 85 368 104 363 114 381 113 375 96 389 90 386 78 410 115 394 142 368 145Z','#ffca3c')+
      path('M324 160L401 157 443 166 300 172Z','#f58a31'),
    7:()=>sky(7,'#0797bc','#7bddde')+rect(0,141,600,49,'#176c89')+
      [34,117,200].map(x=>`<ellipse cx="${x+39}" cy="94" rx="39" ry="17" fill="#f1efdc"/>${rect(x,94,78,49,'#e0e3d7')}${path(`M${x+59} 85V143H${x+78}V96Z`,'#a6c8c9')}`).join('')+
      rect(281,66,13,79,'#1e5365')+rect(310,48,13,97,'#1e5365')+rect(338,74,13,71,'#1e5365')+
      line(287,69,345,77,'#e2d7ba',8)+line(318,54,318,137,'#c7bc9e',4)+
      ship(370,102,1.02,'#153e65')+circle(107,52,20,'#ffe7a0'),
    8:()=>{
      const stars=Array.from({length:20},(_,i)=>circle((i*89+29)%600,(i*37+11)%125,i%3===0?2:1,'#d8f3ff')).join('');
      return sky(8,'#061c40','#155575')+stars+
      path('M0 189L56 143 111 148 158 108 214 133 270 105 331 139 397 111 475 138 541 119 600 151V190Z','#9f8f77')+
      path('M91 165L158 108 214 133 260 120 242 159Z','#c6b797')+path('M397 111L437 166 475 138 541 119 510 178Z','#72644f')+
      `<g transform="translate(333 80) rotate(-17)">${rect(-55,-24,100,51,'#e3d3a4','stroke="#fff1b8" stroke-width="3"')}${rect(-169,-35,105,71,'#185fa4','stroke="#b8d7ea" stroke-width="3"')}${rect(54,-35,105,71,'#185fa4','stroke="#b8d7ea" stroke-width="3"')}${[-137,-102,88,123].map(x=>line(x,-34,x,36,'#b8d7ea',2)).join('')}${[-13,10].map(y=>line(-168,y,-65,y,'#b8d7ea',2)+line(55,y,159,y,'#b8d7ea',2)).join('')}${path('M-12 27L-31 68 -46 72','none','stroke="#d6e2da" stroke-width="8"')}${circle(-47,72,6,'#fff1c7')}${path('M-7 -27Q10 -70 36 -32Z','#fff0c7')}</g>`;
    },
    9:()=>sky(9,'#f5b33b','#f4e09c')+hills('#187a66','#315645')+
      rect(0,142,600,48,'#4b5a54')+path('M0 174H600','none','stroke="#e8dab3" stroke-width="4" stroke-dasharray="48 27"')+
      `<g transform="translate(205 75)">${path('M0 49L26 21H133L165 46 178 52V85H-11V53Z','#172a39','stroke="#0a1d2b" stroke-width="3"')}${path('M36 27H81V49H19Z','#8ec2cf')}${path('M88 27H126L148 48H88Z','#5e9aaf')}${rect(0,54,175,8,'#415b64')}${rect(2,70,16,7,'#f8d37d')}${wheel(29,83,19)}${wheel(140,83,19)}</g>`+
      [76,459,497].map((x,i)=>path(`M${x} ${95+i*13}l12 -5 8 8 -9 10 -13 -3Z`,'#6e5036')).join('')+
      path('M62 130V52M63 52Q23 22 5 54Q32 42 63 62M63 52Q94 20 119 49Q88 45 65 66','none','stroke="#164e49" stroke-width="7"'),
    10:()=>sky(10,'#2ca77d','#a4df8e')+
      [9,118,365,513].map((x,i)=>rect(x,10,28,180,i%2?'#43745a':'#2d634e')+path(`M${x+10} 53L${x-25} 14M${x+18} 86L${x+62} 38`,'none','stroke="#43745a" stroke-width="12"')).join('')+
      path('M329 -10L300 190H340L373 -10Z','#d0ac74')+
      `<g>${circle(270,88,30,'#526c70')}${circle(356,83,30,'#526c70')}${circle(270,88,21,'#c6d3c8')}${circle(356,83,21,'#c6d3c8')}${path('M273 112C252 123 255 161 280 177L332 176C349 155 348 126 332 112Z','#879b96')}${path('M274 63C297 42 330 46 349 71L350 109C341 139 287 142 270 109Z','#aebbb0')}${path('M299 86Q312 78 324 87L330 110Q312 123 296 109Z','#243a3b')}${circle(287,88,4,'#182d31')}${circle(336,87,4,'#182d31')}${path('M279 145Q310 118 335 124','none','stroke="#9daea2" stroke-width="20"')}${path('M338 126L345 137M337 121L346 132','none','stroke="#3d5556" stroke-width="2"')}</g>`+
      path('M431 71Q470 47 510 62Q472 90 431 71M431 93Q474 79 515 99Q471 119 431 93M62 86Q92 61 119 72Q99 102 62 86','#177a58'),
    11:()=>sky(11,'#1188b5','#a5d6e2')+rect(0,128,600,62,'#0c667a')+
      path('M0 96H600V112H0Z','#a7aaa0')+[31,118,205,292,379,466,553].map(x=>rect(x,106,12,42,'#c7bda5')).join('')+
      `<g transform="translate(190 39) rotate(-12)">${rect(0,0,104,123,'#8e2424','rx="6"')}${rect(9,10,85,103,'#a82f35','rx="3"')}${circle(51,58,22,'none','stroke="#edc55c" stroke-width="3"')}${line(29,58,73,58,'#edc55c',2)}${line(51,36,51,80,'#edc55c',2)}</g>`+
      `<g transform="translate(302 50) rotate(8)">${rect(0,0,107,100,'#f4e9ca')}${rect(12,12,28,33,'#96acac')}${line(48,18,93,18,'#596c72',4)}${line(48,32,88,32,'#596c72',4)}${[57,71,85].map(y=>line(12,y,93,y,'#8d9d9b',3)).join('')}</g>`+
      line(434,143,565,65,'#f4edda',13)+line(454,131,474,118,'#c23a35',14)+line(514,96,535,83,'#c23a35',14),
    12:()=>sky(12,'#0786ae','#75d1cf')+path('M0 137Q124 111 250 141T600 123V190H0Z','#087599')+
      path('M34 152Q94 95 172 147L232 163H20Z','#e8cf82')+
      `<g transform="translate(239 55) rotate(-11)">${rect(0,0,113,112,'#f0ead6','rx="7"')}${rect(12,11,89,34,'#285777')}${rect(27,56,25,34,'#ca6b53')}${line(64,63,95,63,'#758c8b',4)}${line(64,78,95,78,'#758c8b',4)}</g>`+
      `<g transform="translate(361 64) rotate(13)">${rect(0,0,120,67,'#f6f6e7','rx="8"')}${rect(24,14,42,23,'#c4d5cf','rx="3"')}${line(44,17,44,34,'#ab4951',3)}${circle(93,26,9,'#b4cece')}${rect(13,48,94,5,'#c5d5cc')}</g>`+
      path('M119 122V65M119 65Q91 36 65 59Q94 56 119 75M119 65Q150 33 183 58Q145 57 120 80','none','stroke="#145746" stroke-width="6"'),
    13:()=>sky(13,'#18457c','#ec8a57')+path('M0 136L600 102V190H0Z','#26373e')+
      path('M0 155L600 119','none','stroke="#10d6ce" stroke-width="12"')+
      [52,140,229,434,533].map(x=>line(x,33,x,123,'#91a8af',3)+line(x-14,35,x+14,35,'#fff1b2',5)).join('')+
      `<g transform="translate(238 75)">${wheel(19,63,23)}${wheel(174,63,23)}${path('M-5 48L41 42 68 16H112L137 40 190 47V63H130L100 48H70L43 65H-10Z','#123e87')}${path('M65 17L74 2H112L120 25Z','#1c2c3c')}${path('M74 20Q86 3 100 19V32H73Z','#b8cbd0')}${path('M-25 46H18V52H-25Z','#f1ba34')}${rect(173,26,21,7,'#f1ba34')}${path('M95 39L155 45 136 53H87Z','#e3452d')}${line(20,65,166,65,'#71899b',3)}</g>`+
      path('M0 176H600','none','stroke="#d4d4bd" stroke-width="3" stroke-dasharray="43 28"'),
  };
  window.newsArt=id=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${scenes[id]()}</svg>`;
})();
