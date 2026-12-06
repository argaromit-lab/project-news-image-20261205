// Original editorial copy. Null times mean the source did not establish an exact instant.
// A publication date alone is not represented as a fabricated midnight timestamp.
const guardian = 'https://www.theguardian.com';
const ap = 'https://apnews.com/article/';
const rows = [
  [1,'Ukraine','War','Ukraine strikes kill at least 12','Officials report deaths across Ukraine; a drone injures five by Zaporizhzhia’s Christmas tree.','reported','The Guardian',guardian+'/world/2026/dec/05/russian-drones-target-people-gathering-round-christmas-tree-in-zaporizhzhia','2026-12-05T15:34:00Z',35.14,47.84,'ukraine','12 DEAD','Officials’ nationwide toll; still developing.'],
  [2,'Pakistan','Security','Hostages killed at Reko Diq mine','Pakistan says eight hostages died in the mining-camp attack; security forces killed the attackers.','reported','AP',ap+'pakistan-mine-attack-balochistan-foreign-hostages-4ff3de6b25722bbe7c1442e28301a68b','2026-12-05T05:19:00Z',62.05,29.12,'mine','8 HOSTAGES','Latest AP update replaces the early five-dead account.'],
  [3,'The Gambia','Election','Barrow seeks a third term','Gambians vote with marbles in a seven-candidate presidential race. No result at this cutoff.','confirmed','Reuters','https://www.msn.com/en-us/news/other/incumbent-barrow-seeks-third-term-as-gambia-votes-for-president/ar-AA2iUWLk','2026-12-05T09:33:34Z',-16.58,13.45,'vote','7 CANDIDATES','Polling 08:00–17:00 UTC; results expected Sunday.'],
  [4,'China','Disaster','Tunnel fire kills 26','A truck fire in a Fujian expressway tunnel killed 26, state media reported. The blaze began late Friday local time.','reported','Guardian / CCTV',guardian+'/world/2026/dec/05/twenty-six-killed-in-china-after-truck-catches-fire-in-expressway-tunnel','2026-12-05T04:28:00Z',120.22,27.32,'tunnel','26 DEAD','CCTV supplied the toll; the incident began late on 4 December local time, and the count may change.'],
  [5,'Qatar','Diplomacy','Iran sets terms for talks','At the Doha Forum, Foreign Minister Abbas Araghchi said the next diplomatic move rests with Washington.','reported','AP',ap+'saudi-houthis-f16-doha-forum-gaza-december-5-2026-9e75a295d3fb01036a73ab0c8fd96e6c','2026-12-05T12:04:55Z',51.53,25.29,'doha',null,'Araghchi presented Iran’s position; the cited report did not announce a new agreement or breakthrough.'],
  [6,'United Kingdom','Technology','MI6 warns of AI peril','MI6 chief Blaise Metreweli called for safeguards against cyber disruption and dangerous AI misuse.','reported','AP',ap+'qatar-doha-forum-ai-mi6-metreweli-0bed11c8e8a1962f0fe7afad612bf75e','2026-12-05T11:23:26Z',51.53,25.29,'ai',null,'Her Doha Forum address set out risks and a call for safeguards, not a verified attack or quantified forecast.'],
  [7,'India','Aviation','SpiceJet pauses flights','Airline says scheduled services pause 5–10 Dec; charters continue. Restart planned 11 Dec.','reported','Indian Express','https://indianexpress.com/article/cities/pune/spicejet-flyers-await-refunds-as-airline-announces-pause-in-flights-till-dec-10-10992457/','2026-12-05T02:55:49Z',77.21,28.61,'plane',null,'Company request and stated plan; restart is not a completed event.'],
  [8,'United States','Politics','Trump chooses Waltz','UN ambassador Mike Waltz is named the next press secretary, starting 1 January.','reported','AP',ap+'trump-press-secretary-un-mike-waltz-65505a7128b82541f350eb46179e995c','2026-12-05T04:24:12Z',-77.04,38.90,'podium',null,'Late Friday US announcement falls on 5 December UTC.'],
  [9,'United Arab Emirates','Formula One','Hadjar takes first pole','Red Bull driver leads Abu Dhabi qualifying ahead of Antonelli and Russell.','confirmed','The Guardian',guardian+'/sport/2026/dec/05/isack-hadjar-dominates-to-claim-maiden-f1-pole-position-at-abu-dhabi-gp',null,54.60,24.47,'race','FIRST POLE','Saturday qualifying; Sunday’s Grand Prix has not happened.'],
  [10,'South Africa','Weather','Dangerous waves warning','SAWS issues a level-two warning for the KwaZulu-Natal coast; boats urged to stay in port.','official','EWN / SAWS','https://www.ewn.co.za/2026/12/05/holidaymakers-urged-to-exercise-caution-amid-warning-for-damaging-waves-along-the-kzn-coastline','2026-12-05T13:15:00Z',31.02,-29.86,'waves',null,'Source displays 15:15 South Africa time (UTC+2). Warning, not an observed wave height.'],
  [11,'China / UK','Trade','Geely predicts EV price war','Chinese carmaker’s boss says more aggressive electric-car pricing is coming to Britain.','reported','The Guardian',guardian+'/business/2026/dec/05/china-electric-vehicle-price-war-coming-to-uk-geely-boss-says',null,-0.12,51.50,'car',null,'Interview first published in the 5 December archive; prediction attributed.'],
  [12,'Australia','Cricket','Sixers win WBBL title','Sydney defeats Perth in the Women’s Big Bash League final.','confirmed','The Guardian',guardian+'/sport/2026/dec/05/wbbl-sydney-sixers-perth-scorchers-final-match-report',null,151.21,-33.87,'cricket',null,'Saturday match report.'],
  [13,'Korea / Mercosur','Trade','Trade talks to restart','Seoul says free-trade negotiations with the South American bloc will resume after five years.','official','Yonhap / JoongAng','https://www.koreajoongangdaily.com/business/korea-mercosur-revive-stalled-trade-talks/13007599','2026-12-05T01:51:27Z',126.98,37.57,'trade',null,'Saturday trade-ministry announcement; talks not yet completed.'],
  [14,'Denmark','Cities','Copenhagen opens a 10-pool public complex','Water Culture House KAI opens with King Frederik X cutting the ribbon.','confirmed','AP',ap+'denmark-copenhagen-swimming-pool-water-house-dbdfecd200a2510c83995d23d8f2a0d1','2026-12-05T13:00:05Z',12.57,55.68,'',null,'Opening on Saturday.'],
  [15,'China','Swimming','Douglass sets 50m freestyle record twice','American swims 22.65 seconds in the Beijing short-course semifinal.','confirmed','AP',ap+'swimming-short-course-worlds-records-4f857ddae8cb1cf2f79b7a94b5ffdd9c','2026-12-05T15:10:49Z',116.39,39.90,'',null,'25-metre pool record, not a 50-metre-pool world record.'],
  [16,'United Kingdom','Football','Chelsea beats Liverpool 3–0','Barcola is sent off; Chelsea wins at Stamford Bridge.','confirmed','AP',ap+'premier-league-united-pochettino-chelsea-liverpool-city-98959439c66e0c22ea6787e5b46dbfac','2026-12-05T14:41:31Z',-0.19,51.48,'',null,'Saturday result, not a fixture preview.'],
  [17,'United States','Justice','Fort Hood execution scheduled for 19:00 UTC','Army plans Hasan’s execution by firing squad. Not carried out at this edition’s cutoff.','reported','AP',ap+'nidal-hasan-firing-squad-execution-fort-hood-b51d6938e90e97eff319af229f0a2487','2026-12-05T04:18:50Z',-97.76,31.13,'',null,'Scheduled 13:00 CST = 19:00 UTC. No claim of completion.'],
  [18,'Lebanon','Politics','Hezbollah leader demands reversal of weapons case','Kassem says the government should reverse the referral and free detainees.','reported','AP',ap+'saudi-houthis-f16-doha-forum-gaza-december-5-2026-9e75a295d3fb01036a73ab0c8fd96e6c','2026-12-05T12:04:55Z',35.50,33.89,'',null,'Saturday televised speech; allegation of US pressure is not adopted.'],
  [19,'Saudi Arabia / Yemen','Conflict','Saudi Arabia blames Houthis for Farasan strike','Riyadh reports port damage; Houthi claims and reported Yemen casualties remain unverified by AP.','claim','AP',ap+'saudi-houthis-f16-doha-forum-gaza-december-5-2026-9e75a295d3fb01036a73ab0c8fd96e6c','2026-12-05T12:04:55Z',42.12,16.70,'',null,'Conflicting belligerent accounts are attributed, not established as fact.'],
  [20,'Australia / US','Diplomacy','Albanese confirmed for 14 December G20 dinner','Spokesperson says he will attend at Mar-a-Lago; the visit is still ahead.','reported','The Guardian',guardian+'/australia-news/2026/dec/05/anthony-albanese-visit-mar-a-lago-first-time-donald-trump-relocates-g20-dinner-ntwnfb','2026-12-05T04:23:00Z',149.13,-35.28,'',null,'5 December confirmation of attendance at a future event.'],
  [21,'Nigeria','Security','Nigeria attacks kill 30 in Plateau','A youth group reported at least 30 people killed and homes burned in attacks on villages.','reported','Reuters','https://www.reuters.com/world/africa/least-30-killed-attacks-nigerias-plateau-state-youth-group-says-2026-12-05/','2026-12-05T11:57:00Z',8.90,9.90,'',null,'Reuters attributed the toll to a youth group; accounts may differ.','VILLAGE ATTACKS · PLATEAU STATE','nigeria_toll'],
  [22,'United States / Iran','Military','Iran says US F-16 was downed by friendly fire','Iran’s military said another US F-16 mistakenly downed the jet near Hormuz; Mehr withdrew an earlier claim Iran shot it down.','reported','Reuters','https://www.reuters.com/business/aerospace-defense/irans-military-blames-friendly-fire-us-f-16-crash-mehr-retracts-claim-iran-2026-12-05/','2026-12-05T09:11:00Z',56.50,26.60,'',null,'Conflicting accounts of the Friday crash; the claim is attributed, not independently settled.','STRAIT OF HORMUZ · CAUSE DISPUTED'],
  [23,'Worldwide','Technology','Binance sets $10m post-quantum security fund','The crypto exchange announced a program to prepare digital assets for encryption risks posed by advances in AI.','reported','Reuters','https://www.reuters.com/business/finance/binance-launches-10-million-program-help-crypto-prepare-ai-driven-encryption-threat-2026-12-05/','2026-12-05T09:31:00Z',null,null,'',null,'Company announcement; the funding is a pledge, not a completed research result.','CRYPTO · POST-QUANTUM SECURITY','binance_fund'],
  [24,'New Zealand','Politics','Recount confirms Labour win','A judicial recount confirmed Labour’s Keiran McAnulty as winner in the closely contested Wairarapa electorate.','confirmed','Reuters','https://www.reuters.com/world/asia-pacific/recount-confirms-labour-winner-in-tightly-contested-nz-electorate-2026-12-05/','2026-12-05T04:38:00Z',175.64,-40.94,'',null,'A district-court recount affirmed the declared winner.','WAIRARAPA · JUDICIAL RECOUNT'],
  [25,'United Kingdom','Culture','Corgis parade through London','About 150 corgis and their owners took a Christmas-themed stroll honoring Queen Elizabeth II.','confirmed','AP',ap+'britain-corgis-parade-christmas-jumpers-elizabeth-61888f94beb2b04e1dbb4069a6cd31ce','2026-12-05T16:36:00Z',-0.13,51.51,'',null,'Saturday’s London parade; AP reported the approximate turnout.','LONDON · CHRISTMAS JUMPERS'],
  [26,'United Kingdom','Football','Fan protest delays Man United match','Protesters blocked the team bus from leaving its training ground, pushing back the Coventry kickoff.','reported','Reuters','https://www.reuters.com/sports/soccer/man-utd-v-coventry-delayed-after-protesters-stop-united-team-bus-training-ground-2026-12-05/','2026-12-05T14:33:00Z',-2.24,53.48,'',null,'Reuters reported a delayed kickoff after a protest over the club’s ownership.','MANCHESTER · OWNERSHIP PROTEST'],
  [27,'Iceland','Football','Iceland reaches first Women’s World Cup','Iceland came from behind to beat Portugal and secure its first-ever Women’s World Cup place.','confirmed','AP','https://apnews.com/article/womens-world-cup-playoffs-60002d3b5eb872f5dffb48eb17f9027c','2026-12-05T17:14:00Z',-21.94,64.15,'',null,'Saturday’s playoff result in Reykjavik; qualification was confirmed by the match.','REYKJAVIK · FIRST-EVER QUALIFICATION'],
  [28,'Russia / Europe','Diplomacy','Kremlin asks Europe to clarify Ukraine stance','Moscow said talks could not change format until European governments clarify their positions, state media reported.','reported','Reuters','https://www.reuters.com/world/europe/kremlin-says-it-wants-europeans-clarify-their-position-ukraine-talks-state-media-2026-12-05/','2026-12-05T13:04:00Z',37.62,55.76,'',null,'Reuters attributed the statement to Russian state media.','MOSCOW · PEACE-TALK FORMAT'],
  [29,'Venezuela','Politics','Stones thrown at Machado convoy','Objects struck the Venezuelan opposition leader’s convoy as it travelled through the west of the country, Reuters reported.','reported','Reuters','https://www.reuters.com/business/media-telecom/convoy-venezuelan-opposition-leader-machado-targeted-with-stones-bottles-2026-12-05/','2026-12-05T14:58:00Z',-69.34,8.62,'',null,'Reuters attributed the account of the incident to the campaign convoy.','WESTERN VENEZUELA · CAMPAIGN CONVOY'],
  [30,'Italy','Health','Italian health workers protest funding cuts','Health workers marched in Rome over chronic underfunding, low pay and staff shortages, Reuters reported.','reported','Reuters','https://whtc.com/2026/12/05/italian-health-workers-protest-over-funding-cuts-staff-shortages','2026-12-05T10:45:00Z',12.50,41.90,'',null,'Reuters report on the Rome demonstration and health-system funding dispute.','ROME · PAY AND STAFFING'],
  [31,'Italy','Health','Errol Musk hospitalized in Rome','Elon Musk’s father was admitted to intensive care after a suspected transient ischemic attack, Reuters reported.','reported','Reuters','https://www.reuters.com/world/europe/elon-musks-father-errol-hospitalised-rome-after-suspected-mini-stroke-2026-12-05/','2026-12-05T14:43:00Z',12.50,41.90,'',null,'A suspected diagnosis was reported; it was not confirmed as a completed stroke.','ROME · SUSPECTED MINI-STROKE'],
  [32,'United Arab Emirates','Shipping','Projectile strikes tanker off Fujairah','UKMTO said a fire was extinguished and the crew were safe; it reported no environmental impact.','official','Reuters','https://www.reuters.com/world/middle-east/tanker-struck-by-unidentified-projectile-off-uaes-fujairah-ukmto-says-2026-12-05/','2026-12-05T12:35:00Z',56.33,25.13,'',null,'The maritime agency’s account; projectile type and responsibility remained unknown.','GULF OF OMAN · UKMTO INVESTIGATING'],
  [33,'Nepal','Disaster recovery','Flood survivors await aid 100 days after floods','Survivors in Nuwakot said they were still waiting to rebuild homes after the deadly August floods.','reported','AP','https://apnews.com/article/nepal-floods-recovery-100-days-12a58478834ab37af1a3f386a0a5ed7a','2026-12-05T12:38:00Z',85.16,27.91,'',null,'AP reported survivors’ accounts and the government’s relief response.','NUWAKOT · 100 DAYS AFTER FLOODS','nepal_days'],
  [34,'International','Environment','Plastic treaty talks remain deadlocked','Countries remain divided over whether a global plastics treaty should limit production; negotiators sought common ground.','reported','AP','https://apnews.com/article/plastic-pollution-treaty-negotiations-united-nations-1904ff2e66de76f9661b6e36afc9ff0a','2026-12-05T14:00:00Z',6.14,46.20,'',null,'AP’s report on continuing negotiations; no treaty agreement was announced.','GENEVA · PRODUCTION LIMITS DISPUTED'],
  [35,'Belgium','Politics','Belgium calls coalition back to budget talks','Prime Minister Bart De Wever called coalition partners back to negotiations to avert a government collapse.','reported','Reuters','https://piqmarkets.com/reuters/belgiums-pm-calls-coalition-budget-talks-for-monday-2026-12-05-11-24-19','2026-12-05T11:24:00Z',4.35,50.85,'',null,'Reuters reported talks were scheduled for Monday; no budget deal had been reached.','BRUSSELS · TALKS SET FOR MONDAY'],
  [36,'France','Protests','Police push back protesters at Vannes banquet','Police used water cannon and tear gas during protests against a banquet opponents called far-right.','reported','AFP','https://www.thelocal.fr/20261205/france-protesters-rally-against-banquets-they-view-as-far-right-events','2026-12-05T13:43:00Z',-2.76,47.66,'',null,'AFP reported the Vannes protest and police response; organisers described the event as apolitical.','VANNES · POLICE USED TEAR GAS']
];
rows.find(r=>r[0]===4)[14]='CCTV supplied the toll. The fire began late Friday local time; the reported count may change as the inquiry develops.';
rows.find(r=>r[0]===5)[14]='Speaking at the Doha Forum, Iran’s foreign minister cast the next move as Washington’s. AP reported a position, not a new accord.';
rows.find(r=>r[0]===6)[14]='The intelligence chief called for guardrails against cyber disruption and AI misuse. This was a warning about risk, not a report of an active AI attack.';

const compactCaptions={
  1:'Officials: 12 dead nationwide; five hurt in drone attack.',
  2:'Pakistan: eight hostages killed; attackers killed by security forces.',
  3:'Seven candidates; marbles mark the vote; result pending.',
  4:'CCTV: 26 dead; fire began Friday local time; toll may change.',
  5:'Araghchi: Washington must move next; AP reports no new deal.',
  6:'MI6 chief calls for AI safeguards against cyber misuse.',
  7:'Charters continue; restart planned 11 Dec.',
  8:'Press secretary from 1 January.',
  9:'Abu Dhabi qualifying; Antonelli second.',
  10:'SAWS warns; small boats urged to stay in port.',
  11:'Boss forecasts tougher EV pricing in Britain.',
  12:'Sydney beats Perth in the league final.',
  13:'Seoul announces restart with South American bloc.',
  21:'At least 30 killed in village attacks, youth group says.',
  22:'Iranian military claims a friendly-fire crash.',
  23:'Binance funds post-quantum security research.',
  24:'Judicial recount confirms the Labour winner.',
  25:'About 150 corgis take a Christmas stroll.',
  26:'Team bus protest delays the Coventry kickoff.',
  27:'First-ever World Cup place secured in Reykjavik.',
  28:'Moscow seeks clarity before changing talks format.',
  29:'Stones and bottles target a campaign convoy.',
  30:'Health workers march over funding and staffing.',
  31:'Elon Musk’s father admitted to intensive care.',
  32:'UKMTO says crew safe; fire extinguished.',
  33:'Flood survivors await housing aid after 100 days.',
  34:'Negotiators remain split over production limits.',
  35:'Belgian coalition budget talks called for Monday.',
  36:'Police disperse protesters at Vannes banquet.'
};
const briefHeadlines={
  7:'SpiceJet pauses flights',8:'Trump names Waltz press chief',
  9:'Hadjar takes first F1 pole',10:'South Africa warns of coastal waves',
  11:'Geely predicts UK EV price war',12:'Sydney Sixers win WBBL title',
  13:'Hasan execution scheduled',14:'Copenhagen opens pool complex',
  15:'Douglass breaks Beijing record',16:'Chelsea beats Liverpool 3–0',
  17:'Korea–Mercosur revive trade talks',18:'Hezbollah contests weapons case',
  19:'Saudi Arabia blames Houthis',20:'Albanese to join Trump G20 dinner',
  21:'Plateau attacks: 30 reported dead',22:'Iran: F-16 lost to friendly fire',
  23:'Binance funds quantum-security work',24:'NZ recount confirms Labour victory',
  25:'London corgi Christmas parade',26:'Protest delays Man United match',
  27:'Iceland’s first Women’s World Cup',28:'Kremlin asks Europe on Ukraine talks',
  29:'Stones target Machado convoy',30:'Italian health workers protest cuts',
  31:'Errol Musk hospitalized in Rome',32:'Tanker struck off Fujairah',
  33:'Nepal flood survivors await aid',34:'Plastic treaty talks deadlocked',
  35:'Belgium recalls coalition to budget talks',36:'Vannes protest: tear gas used'
};
for(const r of rows)if(compactCaptions[r[0]])r[4]=compactCaptions[r[0]];
rows.find(r=>r[0]===7)[3]='SpiceJet: 5–10 Dec pause · 6 days';
rows.find(r=>r[0]===9)[3]='Hadjar takes 1st pole';
rows.find(r=>r[0]===15)[3]='Douglass: short-course 50m record twice';
rows.find(r=>r[0]===14)[13]='The new municipal complex opens on Saturday 5 December; AP describes the inauguration that day.';
// Prioritize the scheduled military execution without dropping the international trade report.
const tradeRow=rows.find(r=>r[0]===13),justiceRow=rows.find(r=>r[0]===17);
tradeRow[0]=17;tradeRow[3]='Korea and Mercosur to revive trade talks';
justiceRow[0]=13;justiceRow[3]='Hasan execution planned';
justiceRow[4]='Scheduled 19:00 UTC; not yet carried out.';justiceRow[11]='court';
rows.sort((a,b)=>a[0]-b[0]);
rows.find(r=>r[0]===9)[8]='2026-12-05T16:03:37Z';
rows.find(r=>r[0]===11)[8]='2026-12-05T11:00:00Z';
rows.find(r=>r[0]===12)[8]='2026-12-05T12:33:02Z';
rows.find(r=>r[0]===12)[6]='AAP / Guardian';
rows.find(r=>r[0]===15)[3]='Beijing: Douglass breaks short-course 50m record';
rows.find(r=>r[0]===17)[3]='South Korea, Mercosur to revive trade talks';
rows.find(r=>r[0]===18)[3]='Lebanon: Hezbollah contests arms-case referral';
rows.find(r=>r[0]===20)[3]='Australia: Albanese confirms 14 Dec G20 dinner';

export const edition = {
  schemaVersion: 1, kind: 'news', title:'Saturday, 5 December 2026 · world news', date: '2026-12-05', timezone: 'UTC',
  window: { startUtc: '2026-12-05T00:00:00Z', endUtc: '2026-12-06T00:00:00Z' },
  cutoffUtc: '2026-12-05T17:33:24Z', expectedStoryCount: rows.length,
  output: { width: 1024, height: 1024, minTextPx: 17.5 },
  editorialNote: 'Thirty-six dated reports: six illustrated leads and thirty sourced briefs. Publication times remain explicit only when established by the source.',
  sources: [], facts: [], assertions: [],
  stories: rows.map(r => ({
    id:r[0], country:r[1], category:r[2], headline:r[3], caption:r[4], status:r[5],
    displayHeadline:briefHeadlines[r[0]]||r[3],
    certainty:r[5]==='confirmed'?'verified':r[5]==='claim'?'unknown':'reported',
    sourceIds:['s'+r[0]], sourceLabel:r[6], factIds:r[15]?[r[15]]:[], eventDate:'2026-12-05',
    eventUtc:null, publishedUtc:r[8]||undefined, utcBasis:r[8]?'publication':'unknown',
    inclusionReason:r[13], location:r[9]===null?null:{name:r[1],lon:r[9],lat:r[10]}, scene:r[11], callout:r[12], detail:r[14],
    mapExclusionReason:r[9]===null?'Global announcement has no unique event location':undefined,
    isCalendar:false,
    source:{id:'s'+r[0],name:r[6],url:r[7],publishedUtc:r[8],publishedDate:r[8]?'2026-12-05':null,evidence:r[13],accessedUtc:r[0]>=21?'2026-12-05T19:13:51Z':'2026-12-05T17:33:24Z'}
  })),
  exclusions:[
    {headline:'Ethiopia approves presidential system',date:'3 Dec',reason:'Constitution vote and initial reports preceded this edition.'},
    {headline:'Sydney exceeds 40°C; fire bans',date:'4 Dec',reason:'Friday peak; not presented as Saturday’s temperature.'},
    {headline:'US November payrolls release',date:'4 Dec',reason:'Friday release, not Saturday news.'},
    {headline:'France hands over Indigenous remains',date:'3 Dec',reason:'Thursday handover; a Saturday article alone does not redate it.'},
    {headline:'Cuba leaflet flight',date:'4 Dec',reason:'Friday flight; omitted rather than relabelled as Saturday.'}
  ]
};
edition.sources=edition.stories.map(s=>s.source);
const counters=[['f1',4,26,'deaths','26','Fujian deaths, attributed to CCTV'],['f2',2,8,'hostages','8','Hostages killed, attributed to Pakistan via AP'],['f3',3,7,'candidates','7','Gambian presidential candidates'],['f4',9,1,'first-pole','1','Hadjar maiden F1 pole'],['f5',14,10,'pools','10','Copenhagen KAI pools'],['f6',7,6,'days','6','5–10 December scheduled-service pause']];
edition.facts=counters.map(([id,storyId,value,unit,display,scope])=>{
  edition.stories.find(s=>s.id===storyId).factIds.push(id);
  return {id,key:id,scope,unit,value,display,certainty:storyId===2||storyId===4||storyId===7?'reported':'verified',asOfUtc:edition.cutoffUtc,sourceIds:['s'+storyId]};
});
const placeNames={1:'Zaporizhzhia',2:'Reko Diq',3:'Banjul',4:'Fujian',5:'Doha',6:'Doha',7:'Delhi',8:'Washington',9:'Abu Dhabi',10:'KwaZulu-Natal',11:'London',12:'Sydney',13:'Fort Hood',14:'Copenhagen',15:'Beijing',16:'London',17:'Seoul',18:'Beirut',19:'Farasan',20:'Australia',21:'Plateau State',22:'Strait of Hormuz',24:'Wairarapa',25:'London',26:'Manchester',27:'Reykjavik',28:'Moscow',29:'Western Venezuela',30:'Rome',31:'Rome',32:'Fujairah',33:'Nuwakot',34:'Geneva',35:'Brussels',36:'Vannes'};
for(const s of edition.stories){
  if(s.location)s.location.name=placeNames[s.id]||s.country;
  if(s.id>13&&!s.mapExclusionReason)s.mapExclusionReason='The overview maps the thirteen illustrated reports; this brief or calendar note is not mapped.';
}
// Numeric copy is bound to individual scoped facts; dates and plans retain their meaning.
const extraFacts=[
  ['ukraine_deaths',1,12,'people','nationwide deaths reported by Ukrainian officials'],
  ['nigeria_toll',21,30,'people','deaths in Plateau attacks, according to a youth group'],
  ['binance_fund',23,10,'million USD','Binance announced program commitment'],
  ['nepal_days',33,100,'days','time since August floods at this report'],
  ['ukraine_tree_injuries',1,5,'people','injuries at the Zaporizhzhia Christmas tree'],
  ['flight_pause_start',7,5,'December-day','scheduled pause begins 5 December'],
  ['flight_pause_end',7,10,'December-day','scheduled pause through 10 December'],
  ['flight_restart',7,11,'December-day','restart planned for 11 December'],
  ['waltz_start',8,1,'January-day','new role starts 1 January 2027'],
  ['execution_hour',13,19,'UTC-hour','scheduled hour, not a completed execution'],
  ['execution_minute',13,0,'minute','scheduled time 19:00 UTC'],
  ['swim_distance',15,50,'metres','short-course freestyle race distance'],
  ['swim_time',15,22.65,'seconds','Douglass short-course semifinal time'],
  ['chelsea_goals',16,3,'goals','Chelsea goals against Liverpool'],
  ['liverpool_goals',16,0,'goals','Liverpool goals against Chelsea'],
  ['g20_dinner_day',20,14,'December-day','announced attendance at future 14 December dinner']
];
for(const[id,storyId,value,unit,scope]of extraFacts){
  const story=edition.stories.find(s=>s.id===storyId);story.factIds.push(id);
  edition.facts.push({id,key:id,scope,unit,value,display:String(value),certainty:story.status==='confirmed'?'verified':'reported',asOfUtc:edition.cutoffUtc,sourceIds:[story.source.id]});
}

// The five-zone edition prioritizes legibility over the previous 36-item quota.
// Stable source/story IDs keep the evidence trail intact across revisions.
const selectedIds=[1,2,3,4,5,6,7,8,9,10,12,13,17,21,24,29,30,34];
edition.stories=edition.stories.filter(s=>selectedIds.includes(s.id));
edition.sources=edition.stories.map(s=>s.source);
edition.facts=edition.facts.filter(f=>f.sourceIds.every(id=>edition.sources.some(s=>s.id===id)));
edition.expectedStoryCount=edition.stories.length;
edition.editorialNote='Eighteen sourced reports: six illustrated leads with editorial context and twelve briefs in two columns of six. Brief headlines use 24px Condensed Bold at the 1024px export. The selection spans six inhabited continents. Publication timestamps are not event timestamps; illustrations and context are symbolic editorial framing, not independent corroboration. Omitted briefs are an editorial density choice, not factual retractions.';
const leadCopy={
  1:{lines:['Ukraine strikes','kill at least 12'],caption:'Officials: 12 dead nationwide; five hurt in strike.',context:'Public holiday crowds face wartime risk.'},
  2:{lines:['Hostages killed','at Reko Diq mine'],caption:'Pakistan: eight hostages dead; gunmen killed.',context:'Mine security is an investment risk.'},
  3:{lines:['Barrow seeks','a third term'],caption:'Seven candidates; marbles; result pending.',context:'The vote decides who leads The Gambia next.'},
  4:{lines:['Tunnel fire','kills 26'],caption:'CCTV: 26 dead; toll confirmed Saturday.',context:'The inquiry puts tunnel evacuation in focus.'},
  5:{lines:['Iran sets terms','for talks'],caption:'Araghchi: US must move next; no new accord.',context:'No new accord closes the diplomatic gap.'},
  6:{lines:['MI6 warns of','AI peril'],caption:'MI6 chief urges AI and cyber safeguards.',context:'The warning links AI to national security.'}
};
const shortBriefs={
  7:'SpiceJet halts flights',8:'Waltz named press chief',9:'Hadjar takes first pole',
  10:'KZN: waves warning',12:'Sixers win WBBL title',13:'Hasan execution planned',
  17:'Mercosur talks to resume',21:'Nigeria toll: 30 reported',24:'NZ recount backs Labour',
  14:'Copenhagen opens KAI',15:'Douglass breaks swim record',20:'Albanese to join G20 dinner',
  29:'Machado convoy stoned',30:'Italy medics protest',34:'Plastics talks stall',36:'Vannes protest: tear gas used'
};
for(const s of edition.stories){
  if(leadCopy[s.id])Object.assign(s,{headlineLines:leadCopy[s.id].lines,caption:leadCopy[s.id].caption,context:leadCopy[s.id].context});
  if(s.id===4){
    s.source.evidence='CCTV reported the increased toll of 26 on Saturday; the fire began late Friday local time.';
    s.source.updatedUtc='2026-12-05T13:01:00Z';
    s.inclusionReason=s.source.evidence;
  }
  if(shortBriefs[s.id])s.displayHeadline=shortBriefs[s.id];
  delete s.mapExclusionReason;
  if(!s.location)s.mapExclusionReason='Worldwide company announcement; no unique incident point.';
}
// Re-read accessible publisher and primary-source evidence for the four restored briefs.
// A corroborating wire reprint is not a second independent report.
const verification={
  14:{url:'https://nordeafonden.dk/about-nordea-fonden/new-waterfront-landmark-opens-in-copenhagen',excerpt:'KAI opens for the public on 5 December 2026.',basis:'event date; primary project partner confirms the opening date',independence:'Primary project partner; corroborates the opening date and ten pools, not an independent observation of the ceremony.'},
  15:{url:'https://www.10tv.com/article/syndication/associatedpress/kate-douglass-shines-as-swimmers-make-it-27-world-records-set-at-short-course-championships/616-bb434683-f27e-4ca2-a642-7b3468c91620',excerpt:'Hours later, she lowered the time to 22.65 in the semifinals.',basis:'AP report published 5 December 2026 at 10:10 EST = 15:10 UTC',independence:'Same AP report in syndication; one underlying source.'},
  20:{url:guardian+'/australia-news/2026/dec/05/anthony-albanese-visit-mar-a-lago-first-time-donald-trump-relocates-g20-dinner-ntwnfb',excerpt:'Albanese will be in attendance at the dinner, a spokesperson confirmed.',basis:'Publication 5 December 2026 at 04:23 GMT; the dinner remains a future event on 14 December',independence:'Guardian report citing a spokesperson; no completed visit is asserted.'},
  36:{url:'https://www.thelocal.fr/20261205/france-protesters-rally-against-banquets-they-view-as-far-right-events',excerpt:'They activated a water cannon and fired tear gas grenades before charging protesters',basis:'AFP reporter describes Saturday events; The Local displays 5 December 2026 CET',independence:'AFP reporting hosted by The Local; one underlying source.'}
};
for(const s of edition.stories){
  if(!verification[s.id])continue;
  s.source.verification={...verification[s.id],accessedUtc:'2026-12-06T01:03:39.536Z'};
  s.source.accessedUtc='2026-12-06T01:03:39.536Z';
  if(s.id===14){
    // Use the accessible primary source without inventing its publication instant.
    s.sourceLabel='Nordea-fonden';s.source.name='Nordea-fonden';
    s.source.url=verification[14].url;s.source.publishedUtc=null;s.source.publishedDate=null;
    s.publishedUtc=undefined;s.utcBasis='unknown';s.status='official';s.certainty='reported';
    s.caption='KAI opens to the public; ten indoor and outdoor pools.';
    s.inclusionReason='The opening is dated 5 December by the project partner; no exact event instant is supplied.';
    s.source.evidence=s.inclusionReason;
  }
  if(s.id===15){s.source.url=verification[15].url;s.source.publishedUtc='2026-12-05T15:10:00Z';s.publishedUtc=s.source.publishedUtc;}
  if(s.id===36){s.source.url=verification[36].url;s.source.name='AFP / The Local';s.sourceLabel='AFP / The Local';s.caption='Police use water cannon and tear gas at a Vannes protest.';}
  s.factIds=[...new Set(s.factIds)];
}
edition.timeline=[
  {time:'00:00',label:'Edition opens',basis:'edition-window',utc:edition.window.startUtc},
  ...[2,3,5,1].map(id=>{const s=edition.stories.find(s=>s.id===id);return{time:s.publishedUtc.slice(11,16),label:({2:'Pakistan',3:'Gambia',5:'Doha',1:'Ukraine'})[id],basis:'publication',storyId:id,utc:s.publishedUtc};}),
  {time:'17:33',label:'Cutoff',basis:'edition-cutoff',utc:edition.cutoffUtc}
];
// Consecutive display numbers, with provenance IDs preserved separately.
// Source IDs stay stable so earlier source evidence remains traceable.
for(const [index,s] of edition.stories.entries()){
  s.ledgerId=s.id;
  s.id=index+1;
}
