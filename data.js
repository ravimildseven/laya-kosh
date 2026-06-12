/* ============ RIYAAZ DATA ============
   All video ids below were fetched live from YouTube search and verified
   playable via the oEmbed endpoint (see session log) — none are invented. */

const VIDEOS={
 yaman:{id:'S0ioBZItZ2A',t:'Bhimsen Joshi — Raga Yaman Kalyan'},
 bhupali:{id:'ipauyMfVYso',t:'Kishori Amonkar — Sahela Re'},
 durga:{id:'K7H-ptuxlr8',t:'Pt. Venkatesh Kumar — Raag Durga'},
 bhairav:{id:'eetewueCwOk',t:'Raag Bhairav — vocal'},
 khamaj:{id:'cCXXVxYUVYU',t:'Rajan–Sajan Mishra — Khamaj Thumri'},
 bhimpalasi:{id:'yjYP212iZ6Y',t:'Ustad Amir Khan — Raga Bhimpalasi'},
 bageshri:{id:'wn0NvRho7EU',t:'Kishori Amonkar — Raga Bageshree'},
 desh:{id:'SKLJLTfkrDo',t:'Ashwini Bhide-Deshpande — Raga Des'},
 kafi:{id:'xC2nwxZm8Ek',t:'Ajoy Chakraborty — Mishra Kafi Hori'},
 malkauns:{id:'vMidQAtLxLU',t:'Ustad Amir Khan — Raga Malkauns'},
 hamsadhwani:{id:'i4Jsy8_gCvQ',t:'Rashid Khan — Raga Hamsadhwani'},
 darbari:{id:'h4Lwx7pkcu0',t:'Ustad Amir Khan — Raga Darbari (1960)'},
 miyamalhar:{id:'RqwE6K8Dy-g',t:'Bhimsen Joshi — Miyan ki Malhar (1971)'},
 marwa:{id:'fVQD1BblyJw',t:'Ustad Amir Khan — Raga Marwa (1960)'},
 todi:{id:'qCc0d3SjjOY',t:'Kesarbai Kerkar — Raag Todi (1953)'},
 bhairavi:{id:'bL-8mEIj1NM',t:'Bhimsen Joshi — Babul Mora (Bhairavi)'},
 ahirbhairav:{id:'Qc1B8lzcVHc',t:'Bhimsen Joshi — Raga Ahir Bhairav'},
 lalit:{id:'zC1rC50Pl3o',t:'Rajan & Sajan Mishra — Raga Lalit'},
 bihag:{id:'bUBlGrwWQcA',t:'Rashid Khan — Raga Bihag'},
 kedar:{id:'bvPy2HgSlaI',t:'Apoorva Gokhale — Raag Kedar'},
 kamod:{id:'Pa1oVYy4TEU',t:'Raga Kamod — Jabse Laagi Lagan'},
 shuddhakalyan:{id:'BEy1Q0VYeyk',t:'Bhimsen Joshi — Shuddha Kalyan (1987)'},
 puriyadhanashree:{id:'9X3vjQXx7xw',t:'Parveen Sultana — Puriya Dhanashree'},
 shree:{id:'WGD_dBK-IKg',t:'Raag Shree — Gur Bin Kaun Batave'},
 multani:{id:'HWukj_DQ8W8',t:'Venkatesh Kumar — Raag Multani'},
 patdeep:{id:'P4UwqxAnWZs',t:'Rashid Khan — Raag Patdeep'},
 madhuvanti:{id:'mtCHo-53QGQ',t:'Mahesh Kale — Raga Madhuvanti'},
 jog:{id:'oIFtjavyr_c',t:'Rashid Khan — Raag Jog'},
 charukeshi:{id:'IBHgJamPOm8',t:'Rashid Khan — Raga Charukeshi'},
 jaunpuri:{id:'42kk7AbA9NI',t:'Ajoy Chakraborty — Raag Jaunpuri'},
 adana:{id:'QXibHEHcwsc',t:'Ajoy Chakraborty — Raag Adana'},
 megh:{id:'ikLFTAfWD7o',t:'Pandit Jasraj — Raga Megh'},
 teentaal:{id:'ZtRPB8xHP8M',t:'Zakir Hussain — Teentaal Solo (Kolkata)'},
 keherwa:{id:'WwEAonijTYw',t:'Keherwa Theka — lesson'},
 dadra:{id:'l9rP9X9_vFo',t:'Dadra Taal Laggi — lesson'},
 jhaptaal:{id:'EYRC5erRhH8',t:'Zakir Hussain — Jhaptaal Solo'},
 rupak:{id:'FttXEzNnUO0',t:'Ishaan Ghosh — Rupak Tabla Solo'},
 ektaal:{id:'7EkYMPjSBco',t:'Ektaal — beginner demonstration'},
 deepchandi:{id:'CBSQzZATyqM',t:'Deepchandi Thumri — Raat Piya Bin'},
 dhamar:{id:'9PaUA0t0HMw',t:'Dhamar on Pakhawaj — Anuja Borude'},
 chautal:{id:'BzzxJ125_1M',t:'Chautal on Pakhawaj — Ankit Parikh'},
 adachautal:{id:'CkYKLnW8sgE',t:'Ada Chautal — basic theka'},
 tilwada:{id:'d9Br8KrnmyY',t:'Tilwada — vilambit theka with tanpura'},
 jhumra:{id:'cG9cAKJZHCU',t:'Jhumra Taal — vilambit'},
 sultaal:{id:'pGZ3g08OWkA',t:'Sultaal Rela on Pakhawaj'},
 tivra:{id:'Y5z061GvMhI',t:'Tivra Taal on Pakhawaj'},
 punjabi:{id:'wrBgwkq_iM8',t:'Sitarkhani / Punjabi Theka'}
};

/* ============ RAAGAS (32) ============ */
const RAAGAS=[
{id:'yaman',name:'Yaman',hindi:'यमन',level:'simple',thaat:'Kalyan',time:'Evening (7–10 pm)',hours:[19,22],vadi:'Ga',samvadi:'Ni',jati:'Sampurna',
 aaroha:",N R G M D N S'",avaroha:"S' N D P M G R S",pakad:",N R G R S P M G R ,N R S",
 mood:'Serene, devotional, romantic. The first raaga most students learn — uses teevra Ma.',
 guru:{practice:'Begin every sitting with 10 minutes of slow Sa–Re–Ga against the tanpura. Yaman lives in the meend from Ni to Re — practise ,N→R as one unbroken breath, not two notes.',
  mistakes:'Students flatten teevra Ma toward shuddha Ma — keep it leaning towards Pa. And never start phrases on Sa; Yaman traditionally enters from ,Ni.',
  listen:'Bhimsen Joshi (Eri Aali), Rashid Khan\'s slow Yaman, Nikhil Banerjee\'s sitar Yaman.'},
 bandish:{title:'Eri Aali Piya Bina',taal:'Teentaal (vilambit/madhya)',
  sthayi:['Eri aali piya bina','Sakhi kal na parat mohe','Ghari pal chhin din'],
  antara:['Jab se piya pardes gavan kino','Ratiyaan kaati taare gin gin'],
  notation:"P M G R G R S ,N R S"},
 taans:[{name:'Sapaat Taan',notes:",N R G M D N S' N D M G R S",bpm:200},
        {name:'Vakra Taan',notes:"G M D N S' N D M G M G R S",bpm:220}]},
{id:'bhupali',name:'Bhupali',hindi:'भूपाली',level:'simple',thaat:'Kalyan',time:'Evening (6–9 pm)',hours:[18,21],vadi:'Ga',samvadi:'Dha',jati:'Audav (pentatonic)',
 aaroha:"S R G P D S'",avaroha:"S' D P G R S",pakad:"G R S ,D S R G P G D P G R S",
 mood:'Sweet, peaceful, meditative. Pentatonic — no Ma or Ni. Great first raaga.',
 guru:{practice:'Only five notes — so the work is all in the gaps. Practise G–R–S landing softly on Sa, and the ,D–S–R curl from below. Sing each swara for 4 slow counts before moving.',
  mistakes:'Touching Ma or Ni by habit (they are forbidden), and rushing — Bhupali\'s beauty is in stillness, not speed.',
  listen:'Kishori Amonkar\'s Sahela Re — perhaps the most loved Bhupali ever. Also D.V. Paluskar and Venkatesh Kumar.'},
 bandish:{title:'Sahela Re',taal:'Teentaal',
  sthayi:['Sahela re aa mil gaayen','Saptak suran ke bhed sunaayen'],
  antara:['Janam janam ko sang na bhoole','Ab ke mile so bichhud na jaayen'],
  notation:"G P D S' D P G R S"},
 taans:[{name:'Simple Taan',notes:"S R G P D S' D P G R S",bpm:180},
        {name:'Palta Taan',notes:"S R G R G P G P D P D S' D P G R S",bpm:220}]},
{id:'durga',name:'Durga',hindi:'दुर्गा',level:'simple',thaat:'Bilawal',time:'Night (9 pm–12 am)',hours:[21,24],vadi:'Ma',samvadi:'Sa',jati:'Audav (pentatonic)',
 aaroha:"S R m P D S'",avaroha:"S' D P m R S",pakad:"m R P m R ,D ,D S",
 mood:'Brave, bright, uplifting. Pentatonic — no Ga or Ni.',
 guru:{practice:'Anchor on shuddha Ma — the vadi and the soul. Practise the m–R–P–m–R turn until it rolls effortlessly, then the ,D–,D–S approach from mandra.',
  mistakes:'Confusing Durga\'s movement with Bhupali (different pentatonic set!) and a weak mandra Dha.',
  listen:'Malini Rajurkar\'s and Kumar Gandharva\'s Durga — two temperaments, same five notes.'},
 bandish:{title:'Chalo Sakhi Saudagar',taal:'Teentaal',
  sthayi:['Chalo sakhi saudagar ke','Sang chalo ri'],
  antara:['Le aayo re saudagar','Moti laal javaharaat'],
  notation:"m P D S' D P m R S"},
 taans:[{name:'Aaroha Taan',notes:"S R m P D S' D P m R S",bpm:180},
        {name:'Jhatka Taan',notes:"m P D P m R m R S ,D S",bpm:200}]},
{id:'bhairav',name:'Bhairav',hindi:'भैरव',level:'simple',thaat:'Bhairav',time:'Early morning (4–7 am)',hours:[4,7],vadi:'Dha (komal)',samvadi:'Re (komal)',jati:'Sampurna',
 aaroha:"S r G m P d N S'",avaroha:"S' N d P m G r S",pakad:"G m d d P G m r r S",
 mood:'Grave, devotional dawn raaga. Komal Re and Dha with andolan (oscillation).',
 guru:{practice:'The andolan on komal Re and Dha IS Bhairav. Practise holding re and letting it sway gently — not a shake, a breath. Sing at actual dawn; the raaga teaches itself then.',
  mistakes:'Treating komal re/dha as plain flat notes without andolan, and singing Bhairav at full volume — it asks for hushed gravity.',
  listen:'Pt. Jasraj\'s morning Bhairav, Rashid Khan\'s Jaago Mohan Pyare, the Dagar brothers\' dhrupad Bhairav.'},
 bandish:{title:'Jaago Mohan Pyare',taal:'Teentaal',
  sthayi:['Jaago mohan pyare','Saanvri soorat mann mohan'],
  antara:['Jaago braj raaj kunwar','Sundara mukha par alak chhabi'],
  notation:"G m P d N S' d P m G r S"},
 taans:[{name:'Mandra Taan',notes:"S r G m P m G r S ,N S",bpm:160},
        {name:'Full Taan',notes:"S r G m P d N S' N d P m G r S",bpm:180}]},
{id:'khamaj',name:'Khamaj',hindi:'खमाज',level:'simple',thaat:'Khamaj',time:'Late evening (8–11 pm)',hours:[20,23],vadi:'Ga',samvadi:'Ni (komal)',jati:'Shadav–Sampurna',
 aaroha:"S G m P D N S'",avaroha:"S' n D P m G R S",pakad:"G m P D n D P m G R S",
 mood:'Light, flirtatious, romantic — home of thumri, dadra and ghazal. Re skipped going up; both Ni used.',
 guru:{practice:'Khamaj rewards playfulness: practise the n–D–P descent with a little murki. Skip Re going up — S G m P, straight in. Then learn one thumri; Khamaj is learnt through songs more than scales.',
  mistakes:'Using shuddha Ni coming down (must be komal n), and singing it too "straight" — Khamaj without shringar is just a scale.',
  listen:'Shobha Gurtu and Girija Devi\'s Khamaj thumris; Ali Akbar Khan\'s sarod Khamaj.'},
 bandish:{title:'Koyaliya Kook Sunaaye',taal:'Keherwa/Dadra',
  sthayi:['Koyaliya kook sunaaye','Madhur madhur bol'],
  antara:['Amva ki daali pe baithi','Geet milan ke gaaye'],
  notation:"G m P D n D P m G R S"},
 taans:[{name:'Thumri Murki',notes:"G m P D n D P m G m G R S",bpm:190},
        {name:'Sapaat Taan',notes:"S G m P D N S' n D P m G R S",bpm:210}]},
{id:'ahirbhairav',name:'Ahir Bhairav',hindi:'अहीर भैरव',level:'simple',thaat:'Bhairav (mishra)',time:'Morning (7–10 am)',hours:[7,10],vadi:'Ma',samvadi:'Sa',jati:'Sampurna',
 aaroha:"S r G m P D n S'",avaroha:"S' n D P m G r S",pakad:"S r G m P D n D P m G r S",
 mood:'Morning sweetness with a folk heart — Bhairav\'s komal re meets Kafi\'s komal ni. Beloved of film composers.',
 guru:{practice:'Two tender spots: komal re (with a small andolan, borrowed from Bhairav) and komal ni (plain, from the Kafi side). Practise r–S and n–D–P separately, then join.',
  mistakes:'Making re too sharp (it sits very close to Sa) and forgetting that Dha is shuddha — this is not Bhairav.',
  listen:'Bhimsen Joshi\'s Rasiya Mhara; instrumental versions by Shivkumar Sharma; the film song "Ramaiya Vastavaiya" carries its shadow.'},
 bandish:{title:'Albela Sajan Aayo Re',taal:'Teentaal',
  sthayi:['Albela sajan aayo re','Mora ati mann sukh paayo re'],
  antara:['Daras paras hi shyam sundar','Ang ang rang chhaayo re'],
  notation:"S r G m P D n D P m G r S"},
 taans:[{name:'Morning Taan',notes:"S r G m P D n S' n D P m G r S",bpm:180},
        {name:'Folk Taan',notes:"G m P D n D P m G m r S ,n S",bpm:200}]},
{id:'bhimpalasi',name:'Bhimpalasi',hindi:'भीमपलासी',level:'medium',thaat:'Kafi',time:'Afternoon (1–4 pm)',hours:[13,16],vadi:'Ma',samvadi:'Sa',jati:'Audav–Sampurna',
 aaroha:",n S g m P n S'",avaroha:"S' n D P m g R S",pakad:",n S m m g P m g m g R S",
 mood:'Longing and pathos. Komal Ga and Ni; Re and Dha only in descent.',
 guru:{practice:'Lean on Ma — hold it, return to it, let phrases hang on it unresolved. Practise the m–g meend until seamless. Drill the full avaroha slowly: Re and Dha enter only on the way down.',
  mistakes:'Letting Re or Dha creep into the ascent, and a sharp-edged komal Ga — it should melt, not cut.',
  listen:'Amir Khan\'s Ja Ja Re — the definitive vilambit Bhimpalasi. Then Rashid Khan, Shahid Parvez (sitar).'},
 bandish:{title:'Ja Ja Re Apne Mandirva',taal:'Teentaal',
  sthayi:['Ja ja re apne mandirva','Sun paave gi mori saas nanadiya'],
  antara:['Sun ho saiyaan tum','Hamre kaaran kaahe rusat ho'],
  notation:"g m P n S' n D P m g R S"},
 taans:[{name:'Madhya Taan',notes:",n S g m P n S' n D P m g R S",bpm:200},
        {name:'Vakra Taan',notes:"P n S' n D P m P g m g R S ,n S",bpm:220}]},
{id:'bageshri',name:'Bageshri',hindi:'बागेश्री',level:'medium',thaat:'Kafi',time:'Late night (9 pm–12 am)',hours:[21,24],vadi:'Ma',samvadi:'Sa',jati:'Audav–Sampurna',
 aaroha:",n S g m D n S'",avaroha:"S' n D m g R S",pakad:",D ,n S m g m D n D m g R S",
 mood:'Romantic yearning of a waiting lover. Pa is used sparingly (vakra).',
 guru:{practice:'The phrase m–g–m–D is Bageshri\'s heartbeat — practise it till it aches. Treat Pa like a guest. Build long mandra passages; Bageshri blooms low.',
  mistakes:'Overusing Pa (makes it sound like Bhimpalasi), and skipping the ,D–,n–S entry from below.',
  listen:'Kishori Amonkar\'s and Amir Khan\'s Bageshri; Ali Akbar Khan\'s legendary sarod recording.'},
 bandish:{title:'Kaun Gat Bhayi',taal:'Teentaal',
  sthayi:['Kaun gat bhayi mori','Saiyaan bin jiyara tarse'],
  antara:['Ratiyaan kaise kaatun','Birha sataave mohe'],
  notation:"g m D n S' n D m g R S"},
 taans:[{name:'Meend Taan',notes:"S g m D n S' n D m g R S ,n S",bpm:200},
        {name:'Chhoot Taan',notes:"m D n S' g' R' S' n D m g R S",bpm:230}]},
{id:'desh',name:'Desh',hindi:'देश',level:'medium',thaat:'Khamaj',time:'Late evening (9 pm–12 am)',hours:[21,24],vadi:'Re',samvadi:'Pa',jati:'Audav–Sampurna',
 aaroha:",n S R m P N S'",avaroha:"S' n D P m G R S",pakad:"R m P N S' R' n D P D m G R S",
 mood:'Monsoon sweetness, patriotic colour (Vande Mataram). Both Ni: shuddha up, komal down.',
 guru:{practice:'Drill the two Nis until automatic: shuddha N climbing, komal n falling. Re is the vadi — give it weight, return phrases to it.',
  mistakes:'Mixing up the Nis (the classic Desh error); Ga appears only in descent.',
  listen:'Vande Mataram (it IS Desh), Vilayat Khan\'s sitar Desh, Bade Ghulam Ali Khan\'s Desh thumri.'},
 bandish:{title:'Saiyaan Bedardi',taal:'Teentaal',
  sthayi:['Saiyaan bedardi mori','Sudh bisaraayi re'],
  antara:['Aaye na pati mori','Barakha ritu aayi re'],
  notation:"R m P N S' n D P m G R S"},
 taans:[{name:'Aaroha Taan',notes:"S R m P N S' n D P m G R S",bpm:200},
        {name:'Tihai-style Taan',notes:"P N S' R' S' n D P m G R S ,n S",bpm:220}]},
{id:'kafi',name:'Kafi',hindi:'काफ़ी',level:'medium',thaat:'Kafi',time:'Late night / Holi season',hours:[22,24],vadi:'Pa',samvadi:'Sa',jati:'Sampurna',
 aaroha:"S R g m P D n S'",avaroha:"S' n D P m g R S",pakad:"S S R R g g m m P ,n S R g R S",
 mood:'Folk-flavoured, playful — the raaga of Holi horis and thumris.',
 guru:{practice:'Learn it through horis and thumris, not exercises. Practise g and n with a folk lilt — slightly mobile, never rigid. The doubled-note pakad should bounce.',
  mistakes:'Singing Kafi with khyal-like severity — too "correct" and it dies. Komal g drifts sharp in fast passages.',
  listen:'Shobha Gurtu\'s horis, Bade Ghulam Ali Khan\'s Kafi thumris, any live Holi mehfil.'},
 bandish:{title:'Aaj Biraj Mein Hori (Hori)',taal:'Deepchandi/Teentaal',
  sthayi:['Aaj biraj mein hori re rasiya','Hori re rasiya barjori re rasiya'],
  antara:['Udat gulaal laal bhaye baadar','Kesar rang bhari pichkaari'],
  notation:"P D n S' n D P m g R S"},
 taans:[{name:'Sargam Taan',notes:"S R g m P D n S' n D P m g R S",bpm:200},
        {name:'Holi Taan',notes:"P D n D P m g m R g R S ,n S",bpm:210}]},
{id:'malkauns',name:'Malkauns',hindi:'मालकौंस',level:'medium',thaat:'Bhairavi',time:'Midnight (12–3 am)',hours:[0,3],vadi:'Ma',samvadi:'Sa',jati:'Audav (pentatonic)',
 aaroha:",n S g m d n S'",avaroha:"S' n d m g S",pakad:"m g m d n d m g S ,n S",
 mood:'Deep, meditative, mystic — said to charm serpents and please Shiva. No Re, no Pa, all komal.',
 guru:{practice:'Sung from the navel, in mandra and madhya. Hold each note twice as long as feels natural. The empty spaces where Re and Pa would be ARE the raaga.',
  mistakes:'Hurrying (Malkauns punishes speed mercilessly) and brightening the komal notes.',
  listen:'Amir Khan\'s hour-long Malkauns is the Everest. Then Nikhil Banerjee and Bhimsen Joshi\'s drut Malkauns.'},
 bandish:{title:'Mukha Mor Mor Muskaat Jaat',taal:'Teentaal',
  sthayi:['Mukha mor mor muskaat jaat','Dekho ri sakhi nandalaal'],
  antara:['Mose chhed karat madhubaala','Sundar shyaam tamaal'],
  notation:"g m d n S' n d m g S"},
 taans:[{name:'Gambheer Taan',notes:"S g m d n S' n d m g S ,n S",bpm:180},
        {name:'Chakra Taan',notes:"g m d m g S g m d n d m g S",bpm:200}]},
{id:'hamsadhwani',name:'Hamsadhwani',hindi:'हंसध्वनि',level:'medium',thaat:'Bilawal',time:'Evening (7–10 pm)',hours:[19,22],vadi:'Ga',samvadi:'Ni',jati:'Audav (pentatonic)',
 aaroha:"S R G P N S'",avaroha:"S' N P G R S",pakad:"G P N S' N P G R S R G S",
 mood:'Bright, auspicious opener — borrowed from Carnatic music (Vatapi Ganapatim). No Ma, no Dha.',
 guru:{practice:'Hamsadhwani sparkles at speed — but earn it slowly first. Drill the N–S\' leap and the P–N skip (no Dha between!).',
  mistakes:'Inserting Dha between Pa and Ni out of habit, and dragging the tempo.',
  listen:'Vatapi Ganapatim (M.S. Subbulakshmi); Amjad Ali Khan\'s sarod; Rashid Khan\'s drut Laagi Lagan.'},
 bandish:{title:'Laagi Lagan Sakhi',taal:'Teentaal (drut)',
  sthayi:['Laagi lagan sakhi pati sang','Gao ri mil mangalachaar'],
  antara:['Jaake sir sohe morpankh','Kaanha so dheeraj dhaar'],
  notation:"G P N S' N P G R S"},
 taans:[{name:'Drut Taan',notes:"S R G P N S' N P G R S",bpm:220},
        {name:'Firat Taan',notes:"G P G R S R G P N P G R S ,N S",bpm:240}]},
{id:'bihag',name:'Bihag',hindi:'बिहाग',level:'medium',thaat:'Bilawal',time:'Night (9 pm–12 am)',hours:[21,24],vadi:'Ga',samvadi:'Ni',jati:'Audav–Sampurna',
 aaroha:",N S G m P N S'",avaroha:"S' N D P M P G m G R S",pakad:",N S G m P G m G R S",
 mood:'Romantic midnight sweetness. Teevra Ma appears only as a grace between Pa-s in descent.',
 guru:{practice:'Bihag enters S–G directly (Re is skipped going up). Practise P–M–P–G as one curl — that teevra Ma is a passing jewel, never a resting note.',
  mistakes:'Resting on teevra Ma (it is strictly ornamental), and giving Re weight in ascent.',
  listen:'Rashid Khan\'s Bihag, Kishori Amonkar\'s Jhanjhariya (Bihag), Vilayat Khan\'s sitar Bihag.'},
 bandish:{title:'Lat Uljhi Suljha Ja Balam',taal:'Teentaal',
  sthayi:['Lat uljhi suljha ja balam','Maathe ki bindiya bikhar gayi'],
  antara:['Raat anokhi piya sang beeti','Bhor bhaye ghar ja balam'],
  notation:"G m P N S' N D P M P G m G R S"},
 taans:[{name:'Night Taan',notes:"S G m P N S' N D P G m G R S",bpm:200},
        {name:'Vakra Taan',notes:"P N S' N D P M P G m G R S ,N S",bpm:220}]},
{id:'kedar',name:'Kedar',hindi:'केदार',level:'medium',thaat:'Kalyan',time:'Night (9 pm–12 am)',hours:[21,24],vadi:'Ma',samvadi:'Sa',jati:'Audav–Shadav (vakra)',
 aaroha:"S m m P D P N D S'",avaroha:"S' N D P M P D P m G m R S",pakad:"S m m P D P m m R S",
 mood:'Devotional grandeur — the S–m leap is its signature. Both Ma-s; zigzag by nature.',
 guru:{practice:'Master the Sa→Ma leap (a perfect fourth, landing soft as a cat). Kedar never walks straight — practise the vakra curls m–P–D–P and M–P–D–P until the zigzag feels natural.',
  mistakes:'Straightening the crooked lines into a scale, and confusing the two Ma-s — shuddha m is the king, teevra M only glances in descent.',
  listen:'D.V. Paluskar\'s Kedar, Faiyaz Khan\'s archival Kedar, Rashid Khan in concert.'},
 bandish:{title:'Kanha Re Nanda Nandan',taal:'Teentaal',
  sthayi:['Kanha re nanda nandan','Mori gali aana'],
  antara:['Murali ki dhun sun sun','Jiyara jaaye'],
  notation:"S m m P D P N D S' N D P m R S"},
 taans:[{name:'Leap Taan',notes:"S m P D S' D P m P m R S",bpm:190},
        {name:'Vakra Taan',notes:"m P D P N D S' N D P M P m G m R S",bpm:210}]},
{id:'kamod',name:'Kamod',hindi:'कामोद',level:'medium',thaat:'Kalyan',time:'Night (9 pm–12 am)',hours:[21,24],vadi:'Pa',samvadi:'Re',jati:'Sampurna (vakra)',
 aaroha:"S R P m P D P N D S'",avaroha:"S' N D P M P D P G m P G m R S",pakad:"R P G m P G m R S",
 mood:'Regal, festive night raaga — the R–P jump and P–G–m–P swing are unmistakable.',
 guru:{practice:'Drill the Re→Pa leap until it rings true, then the descent cluster P–G–m–P–G–m–R–S which is pure Kamod. Both Ma-s appear; let context choose them.',
  mistakes:'Flattening the R–P leap into steps, and confusing Kamod\'s swing with Kedar\'s — Kamod pivots on Pa, Kedar on Ma.',
  listen:'The bandish Jabse Laagi Lagan in Kamod; Faiyaz Khan and Mallikarjun Mansur\'s Kamod.'},
 bandish:{title:'Jabse Laagi Lagan',taal:'Ektaal (madhya) / Drut Teentaal',
  sthayi:['Jabse laagi lagan tose preetam','Chhin chhin yaad aave'],
  antara:['Birha ki maari phirun dwaare dwaare','Koi sandeswa laave'],
  notation:"R P G m P G m R S ,N S"},
 taans:[{name:'Leap Taan',notes:"S R P m P D S' D P G m R S",bpm:190},
        {name:'Swing Taan',notes:"P D P G m P G m R S ,N S R S",bpm:210}]},
{id:'shuddhakalyan',name:'Shuddha Kalyan',hindi:'शुद्ध कल्याण',level:'medium',thaat:'Kalyan',time:'Evening (7–10 pm)',hours:[19,22],vadi:'Ga',samvadi:'Dha',jati:'Audav–Sampurna',
 aaroha:"S R G P D S'",avaroha:"S' N D P M G R S",pakad:"G R S ,N ,D S R G P G R S",
 mood:'Bhupali\'s body with Yaman\'s soul: pentatonic going up, teevra Ma and Ni glancing in on the way down (as meend only).',
 guru:{practice:'Ascend pure Bhupali; descend letting N and M appear only inside glides, never struck. Practise S\'–N–D–P as one falling breath.',
  mistakes:'Striking Ni or teevra Ma as full notes (they live only inside meend), and singing it like plain Bhupali.',
  listen:'Bhimsen Joshi owned this raaga — his 1987 Shuddha Kalyan is the reference. Also Ulhas Kashalkar.'},
 bandish:{title:'Mandir Dekh Dare',taal:'Teentaal (vilambit)',
  sthayi:['Mandir dekh dare sundarva','Jhuki aavat more mandirva'],
  antara:['Saanjh bhaye ghar aavo balma','Deep jalaaun mandirva'],
  notation:"G P D S' N D P M G R S"},
 taans:[{name:'Kalyan Taan',notes:"S R G P D S' D P G R S",bpm:190},
        {name:'Meend Taan',notes:"S' N D P M G R G R S ,N ,D S",bpm:200}]},
{id:'patdeep',name:'Patdeep',hindi:'पटदीप',level:'medium',thaat:'Kafi (anga)',time:'Afternoon (1–4 pm)',hours:[13,16],vadi:'Pa',samvadi:'Sa',jati:'Audav–Sampurna',
 aaroha:",n S g m P N S'",avaroha:"S' N P m g R S",pakad:",n S g m P N P m g R S",
 mood:'Bhimpalasi\'s cousin with a shuddha Ni that pierces like afternoon light through clouds.',
 guru:{practice:'Everything hangs on the shuddha Ni against komal ga — practise N–S\' and N–P until the brightness feels inevitable. Phrases resolve to Pa.',
  mistakes:'Singing komal ni by Bhimpalasi habit — Patdeep\'s Ni is shuddha, always.',
  listen:'Rashid Khan\'s Patdeep; the film song "Megha Chhaye Aadhi Raat" breathes this raaga.'},
 bandish:{title:'More Mandir Ab Lau Nahi Aaye',taal:'Teentaal',
  sthayi:['More mandir ab lau nahi aaye','Saanjh bhayi din beeta'],
  antara:['Baat takat mori ankhiyaan haari','Deepak jot jalaaye'],
  notation:"g m P N S' N P m g R S"},
 taans:[{name:'Afternoon Taan',notes:",n S g m P N S' N P m g R S",bpm:200},
        {name:'Pierce Taan',notes:"P N S' N P m P g m g R S ,n S",bpm:215}]},
{id:'madhuvanti',name:'Madhuvanti',hindi:'मधुवंती',level:'medium',thaat:'Todi (anga)',time:'Afternoon (2–5 pm)',hours:[14,17],vadi:'Pa',samvadi:'Sa',jati:'Audav–Sampurna',
 aaroha:",N S g M P N S'",avaroha:"S' N D P M g R S",pakad:",N S g M P M g R S",
 mood:'A 20th-century beauty — honeyed pathos: komal ga with teevra Ma, sweet and aching at once.',
 guru:{practice:'The g–M pair is the heart: a komal third reaching for a sharp fourth. Practise g–M–P rising and M–g–R–S falling until the bittersweetness sings.',
  mistakes:'Shuddha Ma by reflex (it is always teevra here), and rushing — Madhuvanti is honey, it pours slowly.',
  listen:'Shivkumar Sharma\'s santoor Madhuvanti, Mahesh Kale\'s vocal, Kishori Amonkar\'s rare recordings.'},
 bandish:{title:'Saanjh Bhayi Ghar Aaye',taal:'Teentaal',
  sthayi:['Saanjh bhayi ghar aaye balma','Mukh dekhat sukh paaye'],
  antara:['Deep jale mandir mein sajni','Mann ka timir mitaaye'],
  notation:"g M P N S' N D P M g R S"},
 taans:[{name:'Honey Taan',notes:",N S g M P N S' N D P M g R S",bpm:190},
        {name:'Ache Taan',notes:"P N S' N D P M g M g R S ,N S",bpm:210}]},
{id:'jog',name:'Jog',hindi:'जोग',level:'medium',thaat:'Khamaj (anga)',time:'Night (10 pm–1 am)',hours:[22,24],vadi:'Ma',samvadi:'Sa',jati:'Audav',
 aaroha:"S G m P n S'",avaroha:"S' n P m G m g S",pakad:"S G m P n P m G m g S",
 mood:'Modern classic with a blues heart — BOTH Gandhars: shuddha G rising, komal g falling home to Sa.',
 guru:{practice:'The signature is G–m–g–S: up with the bright third, home with the dark one. Practise that cadence a hundred times — it is the whole raaga in four notes.',
  mistakes:'Using only one Ga (the double-third IS Jog), and over-sweetening — Jog has grit.',
  listen:'Rashid Khan\'s Saajan More Ghar Aaye in Jog is era-defining. Also Ali Akbar Khan\'s sarod Jog.'},
 bandish:{title:'Saajan More Ghar Aaye',taal:'Teentaal',
  sthayi:['Saajan more ghar aaye','Bhaag bhale more jaage'],
  antara:['Mangal gaao ri sakhiyaan','Aangan utsav chhaaye'],
  notation:"S G m P n P m G m g S"},
 taans:[{name:'Blues Taan',notes:"S G m P n S' n P m G m g S",bpm:200},
        {name:'Cadence Taan',notes:"G m P G m g S G m g S ,n S",bpm:215}]},
{id:'charukeshi',name:'Charukeshi',hindi:'चारुकेशी',level:'medium',thaat:'(Carnatic import)',time:'Flexible / late night',hours:[23,24],vadi:'Ma',samvadi:'Sa',jati:'Sampurna',
 aaroha:"S R G m P d n S'",avaroha:"S' n d P m G R S",pakad:"P d n d P m G R S",
 mood:'Major scale on top, minor sorrow below — bright Ga with komal dha-ni. Romance and rain in one breath.',
 guru:{practice:'The colour flips at Pa: above it, all shadow (d, n); below, all light (G, R). Practise crossing Pa in both directions so the emotional turn is seamless.',
  mistakes:'Komal ga by instinct (Ga is shuddha!) and treating it as a "light" raaga — Hindustani Charukeshi carries real weight.',
  listen:'Rashid Khan\'s Charukeshi; Hariprasad Chaurasia\'s bansuri; countless film classics borrow it.'},
 bandish:{title:'Laagi Re Lagan',taal:'Teentaal',
  sthayi:['Laagi re lagan saanware se','Ab kaise chhute ri'],
  antara:['Roen akhiyaan baat na poochhe','Birha ki maari re'],
  notation:"P d n d P m G R S R G m P"},
 taans:[{name:'Twilight Taan',notes:"S R G m P d n S' n d P m G R S",bpm:190},
        {name:'Turn Taan',notes:"P d n d P m G m R G R S ,n S",bpm:210}]},
{id:'jaunpuri',name:'Jaunpuri',hindi:'जौनपुरी',level:'medium',thaat:'Asavari',time:'Late morning (9 am–12 pm)',hours:[9,12],vadi:'Dha (komal)',samvadi:'Ga (komal)',jati:'Shadav–Sampurna',
 aaroha:"S R m P d S'",avaroha:"S' n d P m g R S",pakad:"m P d n d P m g R S",
 mood:'Late-morning pathos — Asavari\'s plainer-spoken sibling, Ga omitted in ascent.',
 guru:{practice:'The d–n–d curl atop Pa is the crest of every phrase — practise it with a slight andolan on dha. Ga enters only descending, soft and komal.',
  mistakes:'Touching Ga on the way up, and confusing it with Asavari proper (Jaunpuri uses shuddha Re ascending boldly).',
  listen:'Ajoy Chakraborty\'s Jaunpuri, Mallikarjun Mansur\'s Jaipur version, sarangi masters like Ram Narayan.'},
 bandish:{title:'Payal Ki Jhankaar',taal:'Teentaal',
  sthayi:['Payal ki jhankaar suno ri','Aangan thumak thumak'],
  antara:['Daudat aavat nand kishore','Maiya dekh dekh muskaaye'],
  notation:"m P d n d P m g R S"},
 taans:[{name:'Morning Taan',notes:"S R m P d S' n d P m g R S",bpm:190},
        {name:'Crest Taan',notes:"P d n d P m g m R g R S ,n S",bpm:210}]},
{id:'megh',name:'Megh',hindi:'मेघ',level:'medium',thaat:'Kafi (anga)',time:'Monsoon / any hour',hours:[15,18],vadi:'Sa',samvadi:'Pa',jati:'Audav',
 aaroha:"S R m P n S'",avaroha:"S' n P m R S",pakad:"S R m R P m R ,n S",
 mood:'The ancient rain raaga — five notes of thunder. Re trembles with gamak; meends pour like water.',
 guru:{practice:'Megh\'s Re is heavy, sung with gamak from below. Practise R–m and m–R meends until they drip. Mandra ,n–S–R is the gathering cloud.',
  mistakes:'A light, plain Re (it must rumble), and confusing Megh with Madhmad Sarang (same notes — Megh is all weight and meend).',
  listen:'Pandit Jasraj\'s Megh is monumental; also Kumar Gandharva\'s monsoon recordings.'},
 bandish:{title:'Garaj Garaj Aaye Badarva',taal:'Teentaal',
  sthayi:['Garaj garaj aaye badarva','Karak karak damini damke'],
  antara:['Rimjhim rimjhim barse meharva','Mor papiha shor machaave'],
  notation:"S R m P n P m R S ,n S"},
 taans:[{name:'Thunder Taan',notes:"S R m P n S' n P m R S",bpm:180},
        {name:'Rain Taan',notes:"m P n P m R m R S ,n S R S",bpm:200}]},
{id:'darbari',name:'Darbari Kanada',hindi:'दरबारी कानड़ा',level:'expert',thaat:'Asavari',time:'Midnight (12–3 am)',hours:[0,3],vadi:'Re',samvadi:'Pa',jati:'Sampurna (vakra)',
 aaroha:",n S R g R S m P d n S'",avaroha:"S' d n P m P g m R S",pakad:"R R S ,d ,n S R S m P d n P m P g m R S",
 mood:'Majestic and profound — Tansen\'s court raaga. Slow andolan on komal Ga and Dha; demands gravity.',
 guru:{practice:'Darbari\'s komal ga and dha are slow oscillations sung BELOW pitch, rising from the note beneath. Practise g with andolan for weeks. Live in mandra saptak.',
  mistakes:'Singing ga/dha as plain flat notes (instantly Adana), fast taans too early, ignoring the vakra d–n–P descent.',
  listen:'Amir Khan\'s Darbari is scripture. Also Bade Ghulam Ali Khan, Faiyaz Khan, Ustad Sultan Khan\'s sarangi.'},
 bandish:{title:'Kin Bairan Kaan Bhare',taal:'Teentaal (vilambit)',
  sthayi:['Kin bairan kaan bhare','Mose saiyaan rooth gaye'],
  antara:['Unhi bairan ke kaan bharan se','Hamse bolat naahi'],
  notation:"R S ,d ,n S m P d n P g m R S"},
 taans:[{name:'Gamak Taan',notes:"S R g R S m P d n S' d n P m P g m R S",bpm:170},
        {name:'Mandra Taan',notes:"S ,d ,n S R g R S ,n ,d ,n S",bpm:160}]},
{id:'adana',name:'Adana',hindi:'अड़ाना',level:'expert',thaat:'Asavari (Kanada anga)',time:'Night (10 pm–1 am)',hours:[22,24],vadi:'Sa (taar)',samvadi:'Pa',jati:'Sampurna (vakra)',
 aaroha:"S R m P d n S'",avaroha:"S' d n P m P g m R S",pakad:"S' d n P m P g m R S R S",
 mood:'Darbari\'s quicksilver sibling — same Kanada bones but fast, bright, living in the taar saptak.',
 guru:{practice:'Adana is Darbari at double speed minus the andolan: ga is quick and clipped, phrases launch from taar Sa downward. Practise drut taans from S\' down.',
  mistakes:'Adding Darbari\'s slow oscillations (kills Adana\'s sparkle), and lingering in mandra — Adana lives high.',
  listen:'Jhanak Jhanak Payal Baaje (the classic Adana tarana); Ajoy Chakraborty\'s and Kumar Gandharva\'s Adana.'},
 bandish:{title:'Jhanak Jhanak Payal Baaje',taal:'Teentaal (drut)',
  sthayi:['Jhanak jhanak payal baaje','Mori chham chham naachat aaye'],
  antara:['Sur sangat raag rang saaje','Mridang dha dha dhamke'],
  notation:"S' d n P m P g m R S R S"},
 taans:[{name:'Drut Taan',notes:"S R m P d n S' d n P m P g m R S",bpm:230},
        {name:'Taar Taan',notes:"S' R' S' d n P m P g m R S ,n S",bpm:240}]},
{id:'miyamalhar',name:'Miyan ki Malhar',hindi:'मियाँ की मल्हार',level:'expert',thaat:'Kafi',time:'Monsoon / midnight',hours:[23,24],vadi:'Ma',samvadi:'Sa',jati:'Sampurna (vakra)',
 aaroha:"S R g m P n D N S'",avaroha:"S' n P m P g m R S",pakad:"R g R S ,n P ,n m P n D N S'",
 mood:'The rain raaga of Tansen — said to summon clouds. Signature: both Nishads in n–D–N–S\' ascent.',
 guru:{practice:'The cluster n–D–N–S\' is Malhar\'s thunder — one gesture, komal n sliding through Dha to shuddha N. The R–g–R–S opening falls like first raindrops.',
  mistakes:'Rushing the two-Ni cluster, forgetting the trembling meend on komal ga.',
  listen:'Bhimsen Joshi\'s monsoon Malhar concerts, Kishori Amonkar\'s Miyan Malhar, Vilayat Khan in actual rain.'},
 bandish:{title:'Karim Naam Tero',taal:'Teentaal',
  sthayi:['Karim naam tero','Tu saaheb sattaar'],
  antara:['Tu jag daata sab thaayin','Tero naam adhaar'],
  notation:"m P n D N S' n P m P g m R S"},
 taans:[{name:'Megha Taan',notes:"S R g m P n D N S' n P m P g m R S",bpm:180},
        {name:'Barkha Taan',notes:"P n D N S' R' S' n P m P g m R S",bpm:200}]},
{id:'marwa',name:'Marwa',hindi:'मारवा',level:'expert',thaat:'Marwa',time:'Sunset (4–7 pm)',hours:[16,19],vadi:'Re (komal)',samvadi:'Dha',jati:'Shadav (no Pa)',
 aaroha:",N r G M D N S'",avaroha:"S' N D M G r S",pakad:",D ,N r G M D M G r ,N ,D S",
 mood:'Restless dusk anxiety — Sa is deliberately avoided, creating suspense. No Pa at all.',
 guru:{practice:'Marwa\'s art is avoiding Sa. Practise phrases that circle it — r–G–M–D–M–G–r — landing on komal re or Dha. Granting Sa at last should feel like dusk resolving into night.',
  mistakes:'Resting on Sa (destroys the tension), letting komal re sharpen, any accidental Pa.',
  listen:'Amir Khan\'s Guru Bina Gyan, Mallikarjun Mansur\'s Marwa, Nikhil Banerjee\'s tense sitar Marwa.'},
 bandish:{title:'Guru Bina Gyan',taal:'Ektaal',
  sthayi:['Guru bina gyan na paave','Jo koi kotin jatan karaave'],
  antara:['Bhatakat phire bhulaayo','Saache guru bin paar na paave'],
  notation:"r G M D N D M G r ,N ,D S"},
 taans:[{name:'Avirbhav Taan',notes:",N r G M D N S' N D M G r S",bpm:170},
        {name:'Khandmeru Taan',notes:"G M D M G r G r ,N r S ,N ,D S",bpm:190}]},
{id:'puriyadhanashree',name:'Puriya Dhanashree',hindi:'पूरिया धनाश्री',level:'expert',thaat:'Poorvi',time:'Dusk (5–8 pm)',hours:[17,20],vadi:'Pa',samvadi:'Re (komal)',jati:'Sampurna',
 aaroha:",N r G M P d N S'",avaroha:"S' N d P M G r S",pakad:",N r G M P d P M G M r G r S",
 mood:'The lamp-lighting raaga — Poorvi\'s dusk colours with a sensuous swing around Pa.',
 guru:{practice:'The cell M–G–M–r–G–r–S closes nearly every phrase — practise it as a falling ribbon. Komal re and dha low, teevra Ma shining between.',
  mistakes:'Confusing it with Puriya (no Pa there — Pa is PD\'s pillar!) and a casual dha; it must ache.',
  listen:'Parveen Sultana\'s Paayaliya Jhankaar is iconic; also Rashid Khan and Vilayat Khan at dusk.'},
 bandish:{title:'Paayaliya Jhankaar Mori',taal:'Teentaal',
  sthayi:['Paayaliya jhankaar mori','Jhanan jhanan baaje jhanakaar'],
  antara:['Piya samjhaaun samjhat naahi','Saas nanad mori degi gaari'],
  notation:"P d P M G M r G r S ,N S"},
 taans:[{name:'Dusk Taan',notes:",N r G M P d N S' N d P M G r S",bpm:180},
        {name:'Ribbon Taan',notes:"M P d P M G M r G r S ,N S",bpm:200}]},
{id:'shree',name:'Shree',hindi:'श्री',level:'expert',thaat:'Poorvi',time:'Sunset (4–6 pm)',hours:[16,18],vadi:'Re (komal)',samvadi:'Pa',jati:'Audav–Sampurna',
 aaroha:"S r M P N S'",avaroha:"S' N d P M G r S",pakad:"S r r P P r G r S",
 mood:'Ancient, austere sunset raaga — the stark r–P leap is its banner; solemn as temple bells.',
 guru:{practice:'Everything is the komal re: heavy, oscillating, sung almost into Sa. Then the bare fourth-leap r→P, open as a temple doorway. Practise just S–r–P for days.',
  mistakes:'A thin komal re (it carries the whole raaga), and filling the r–P leap with Ga-Ma steps.',
  listen:'Gur Bin Kaun Batave (classic Shree bandish), Mallikarjun Mansur, the Gundecha Brothers\' dhrupad Shree.'},
 bandish:{title:'Gur Bin Kaun Batave Baat',taal:'Teentaal',
  sthayi:['Gur bin kaun batave baat','Bada vikat yam ghaat'],
  antara:['Bhram ke taale lage mandir mein','Khole gur ke baat'],
  notation:"S r r P P r G r S ,N S"},
 taans:[{name:'Temple Taan',notes:"S r M P N S' N d P M G r S",bpm:170},
        {name:'Leap Taan',notes:"r P N S' N d P M G r G r S",bpm:185}]},
{id:'multani',name:'Multani',hindi:'मुल्तानी',level:'expert',thaat:'Todi',time:'Afternoon (3–6 pm)',hours:[15,18],vadi:'Pa',samvadi:'Sa',jati:'Audav–Sampurna',
 aaroha:",N S g M P N S'",avaroha:"S' N d P M g r S",pakad:",N S M g P g r S",
 mood:'Todi\'s notes burning in afternoon sun — re and dha appear only descending, like long shadows.',
 guru:{practice:'Ascend without re or dha (,N S g M P), descend granting them as shadows. The g–r–S close, sung low and slow, is Multani\'s seal.',
  mistakes:'Using re/dha in ascent, and singing it like morning Todi — Multani is hotter, prouder.',
  listen:'Venkatesh Kumar\'s Multani, Amir Khan\'s LP, Bade Ghulam Ali Khan\'s rare Multani.'},
 bandish:{title:'Gokul Gaon Ko Chhoro',taal:'Teentaal',
  sthayi:['Gokul gaon ko chhoro kanha','Jamuna kinaare dera'],
  antara:['Brij ki gaiyaan ban ban dolen','Saanjh bhaye ghar phera'],
  notation:"g M P N S' N d P M g r S"},
 taans:[{name:'Sun Taan',notes:",N S g M P N S' N d P M g r S",bpm:180},
        {name:'Shadow Taan',notes:"P N S' N d P M g M g r S ,N S",bpm:200}]},
{id:'lalit',name:'Lalit',hindi:'ललित',level:'expert',thaat:'Marwa (anga)',time:'Pre-dawn (3–6 am)',hours:[3,6],vadi:'Ma',samvadi:'Sa',jati:'Shadav (no Pa)',
 aaroha:",N r G m M m G m d N S'",avaroha:"S' N d m M m G r S",pakad:",N r G m M m G m d m M m G r S",
 mood:'The pre-dawn enigma — BOTH Madhyams side by side, no Pa. Walking between worlds before sunrise.',
 guru:{practice:'Lalit\'s soul is m–M–m: shuddha and teevra Ma touching like night touching day. Practise that semitone pair until it stops sounding "wrong" and starts sounding inevitable.',
  mistakes:'Treating one Ma as an ornament (both are full citizens), and any Pa — there is none.',
  listen:'Rajan-Sajan Mishra\'s Lalit, Amir Khan\'s legendary recording, Hariprasad Chaurasia before dawn.'},
 bandish:{title:'Jogiya More Ghar Aaye',taal:'Teentaal',
  sthayi:['Jogiya more ghar aaye','Bhor bhayi jab rain ganvaayi'],
  antara:['Alakh jagaave dwaar hamaare','Darshan det sukh paaye'],
  notation:"m M m G m d N d m M m G r S"},
 taans:[{name:'Twin-Ma Taan',notes:",N r G m M m G m d N S' N d m G r S",bpm:170},
        {name:'Dawn Taan',notes:"d N S' N d m M m G m G r S ,N S",bpm:185}]},
{id:'todi',name:'Miyan ki Todi',hindi:'मियाँ की तोड़ी',level:'expert',thaat:'Todi',time:'Late morning (9 am–12 pm)',hours:[9,12],vadi:'Dha (komal)',samvadi:'Ga (komal)',jati:'Sampurna',
 aaroha:"S r g M d N S'",avaroha:"S' N d P M g r S",pakad:",d ,N S r g r S M g r g r S",
 mood:'Deep pathos and surrender — komal Re, Ga, Dha with teevra Ma. The deer-charming raaga.',
 guru:{practice:'Todi\'s komal re and ga sit unusually low — almost touching the note below. Practise against the drone until the dissonance glows. The g–r–S descent is the signature tear.',
  mistakes:'Singing re/ga at "normal" komal pitch (too high for Todi), and a weak teevra Ma.',
  listen:'Kesarbai Kerkar\'s Langar Kankariya is immortal. Then Mallikarjun Mansur, Vilayat Khan\'s morning Todi.'},
 bandish:{title:'Langar Kankariya Jin Maaro',taal:'Teentaal',
  sthayi:['Langar kankariya jin maaro','Mori naajuk badaiyaan'],
  antara:['Jaaungi main apne saas nanad pe','Dadungi tihaari duhaiyaan'],
  notation:"g M d N S' N d P M g r S"},
 taans:[{name:'Komal Taan',notes:"S r g M d N S' N d P M g r S",bpm:170},
        {name:'Meend Taan',notes:"M d N S' r' S' N d M g r S ,N S",bpm:190}]},
{id:'bhairavi',name:'Bhairavi',hindi:'भैरवी',level:'expert',thaat:'Bhairavi',time:'Morning / concert finale',hours:[7,9],vadi:'Ma',samvadi:'Sa',jati:'Sampurna',
 aaroha:"S r g m P d n S'",avaroha:"S' n d P m g r S",pakad:"m g S r S ,d ,n S g m P d m g r S",
 mood:'The queen of morning raagas and the traditional concert closer — all four komal swaras. In Bhairavi, sab kuchh maaf.',
 guru:{practice:'Learn Bhairavi last and sing it forever. Start strict (komal set only), then earn the "all 12 notes" freedom as ornament. Practise it as thumri: words first.',
  mistakes:'Using the all-notes licence too early, and closing a session with anything else — tradition ends every mehfil with Bhairavi.',
  listen:'Bhimsen Joshi\'s Babul Mora, K.L. Saigal\'s film version, Bade Ghulam Ali Khan\'s Bhairavi thumris.'},
 bandish:{title:'Babul Mora Naihar',taal:'Deepchandi (thumri)',
  sthayi:['Babul mora naihar chhooto hi jaaye','Chaar kahaar mil mori doliya uthaaye'],
  antara:['Angana to parbat bhayo','Aur dehri bhayi bidesh'],
  notation:"m P d m g r S ,n S g m P d m g r S"},
 taans:[{name:'Bhairavi Taan',notes:"S r g m P d n S' n d P m g r S",bpm:180},
        {name:'Meend Phrase',notes:"d P m g r S r ,n ,d S r g r S",bpm:160}]}
];

/* ============ TAALS (15) ============ */
const TAALS=[
{id:'teentaal',name:'Teentaal',hindi:'तीनताल',level:'simple',matras:16,vibhag:'4+4+4+4',
 desc:'The king of taals — 16 matras in 4 vibhags. Sam on 1, khali on 9. Most khyal and instrumental music lives here.',
 guru:{practice:'Before touching the drum: padhant. Recite the theka aloud clapping 1, 5, 13 and waving at 9 — daily. On the drum, play each bol 16 times solo before joining them.',
  mistakes:'A weak khali — beat 9\'s Tin must be clearly open and bayan-less. Uneven Dhin-Dhin pairs: record yourself; the second Dhin always rushes.',
  listen:'Any Zakir Hussain Teentaal solo; Ahmed Jan Thirakwa\'s archival recordings.'},
 theka:['Dha','Dhin','Dhin','Dha','Dha','Dhin','Dhin','Dha','Dha','Tin','Tin','Ta','Ta','Dhin','Dhin','Dha'],
 marks:{1:'sam',5:'taali',9:'khali',13:'taali'},
 kaida:{name:'Basic Kaida (Dha Dha TiTa)',bols:['Dha','Dha','Ti','Ta','Dha','Dha','Tin','Na','Ta','Ta','Ti','Ta','Dha','Dha','Dhin','Na']},
 tihai:{name:'Simple Tihai',bols:['Dha','Ti','Ta','Dha','-','Dha','Ti','Ta','Dha','-','Dha','Ti','Ta','Dha']}},
{id:'keherwa',name:'Keherwa',hindi:'कहरवा',level:'simple',matras:8,vibhag:'4+4',
 desc:'8-matra folk and bhajan taal. The heartbeat of light music, film songs and bhajans.',
 guru:{practice:'Keherwa breathes in two halves: solid (Dha Ge Na Tin) and airy (Na Ke Dhin Na). Practise with any bhajan recording — lock your Dha to its first beat.',
  mistakes:'Playing it like a metronome — Keherwa needs lift. Muddy Ge: keep the bayan crisp.',
  listen:'Classic bhajans and ghazals — hear how the tabla disappears into the song.'},
 theka:['Dha','Ge','Na','Tin','Na','Ke','Dhin','Na'],
 marks:{1:'sam',5:'khali'},
 kaida:{name:'Bhajan Variation',bols:['Dha','Ge','Na','Tin','Na','Ke','Dhin','Na','Dha','Ge','Tin','Na','Ke','Na','Dhin','Na']},
 tihai:{name:'Short Tihai',bols:['Dha','Ge','Na','-','Dha','Ge','Na','-','Dha','Ge','Na','Dha']}},
{id:'dadra',name:'Dadra',hindi:'दादरा',level:'simple',matras:6,vibhag:'3+3',
 desc:'6-matra taal for thumri, dadra, ghazals and light classical. Gentle swing of 3+3.',
 guru:{practice:'Count 1-2-3, 4-5-6 with a sway. Clap on 1, wave on 4. Play along with thumri recordings; Dadra is learnt by accompanying.',
  mistakes:'Squaring it off — Dadra lilts. The third matra of each half should be a touch unhurried.',
  listen:'Begum Akhtar\'s dadras — genre and taal at their peak in one voice.'},
 theka:['Dha','Dhin','Na','Dha','Tin','Na'],
 marks:{1:'sam',4:'khali'},
 kaida:{name:'Dadra Variation',bols:['Dha','Dhin','Na','Dha','Tin','Na','Dha','Dha','Dhin','Na','Tin','Na']},
 tihai:{name:'Dadra Tihai',bols:['Dha','Tin','Na','Dha','Tin','Na','Dha','Tin','Na','Dha']}},
{id:'jhaptaal',name:'Jhaptaal',hindi:'झपताल',level:'medium',matras:10,vibhag:'2+3+2+3',
 desc:'10 matras in asymmetric 2+3+2+3. Common in madhyalaya khyal. Khali on 6.',
 guru:{practice:'Internalise the limp: TWO-three, TWO-three. Clap 1, clap 3, wave 6, clap 8. Walk while reciting — two short steps, three long.',
  mistakes:'Evening it out into 5+5, and a vague khali on 6.',
  listen:'Alla Rakha with Ravi Shankar in Jhaptaal; Kumar Gandharva\'s Jhaptaal bandishes.'},
 theka:['Dhi','Na','Dhi','Dhi','Na','Ti','Na','Dhi','Dhi','Na'],
 marks:{1:'sam',3:'taali',6:'khali',8:'taali'},
 kaida:{name:'Jhaptaal Kaida',bols:['Dhi','Na','Dhi','Dhi','Na','Dha','Ge','Ti','Ta','Ge','Ti','Na','Ti','Ti','Na','Dhi','Dhi','Na','Dhin','Na']},
 tihai:{name:'Jhaptaal Tihai',bols:['Dha','Ge','Ti','Ta','-','Dha','Ge','Ti','Ta','-','Dha','Ge','Ti','Ta','Dha']}},
{id:'rupak',name:'Rupak',hindi:'रूपक',level:'medium',matras:7,vibhag:'3+2+2',
 desc:'7-matra taal — unique because sam itself is khali (empty). Begins with Tin, not Dha.',
 guru:{practice:'Rupak inverts your instincts: the cycle STARTS with a wave. Recite "Tin Tin Na | Dhin Na | Dhin Na" waving-clap-clap until the khali sam feels weightless.',
  mistakes:'Putting a Dha on beat 1 (the cardinal sin) and stressing sam — Rupak\'s sam is an exhale.',
  listen:'Rupak in Jasraj\'s and Rashid Khan\'s madhyalaya bandishes; Zakir Hussain\'s rare Rupak solos.'},
 theka:['Tin','Tin','Na','Dhin','Na','Dhin','Na'],
 marks:{1:'khali',4:'taali',6:'taali'},
 kaida:{name:'Rupak Variation',bols:['Tin','Tin','Na','Dhin','Na','Dhin','Na','Ti','Ti','Na','Dhin','Dhin','Na','Dha']},
 tihai:{name:'Rupak Tihai',bols:['Dhin','Na','Dha','-','Dhin','Na','Dha','-','Dhin','Na','Dha']}},
{id:'ektaal',name:'Ektaal',hindi:'एकताल',level:'medium',matras:12,vibhag:'2+2+2+2+2+2',
 desc:'12 matras in six vibhags of 2. The taal of vilambit khyal (bada khyal) and drut tarana.',
 guru:{practice:'Master TiRaKiTa first as four even grains — slow, then fast, on one breath. In vilambit each matra stretches to seconds: subdivide silently to keep place.',
  mistakes:'Lumpy TiRaKiTa, and losing the cycle in vilambit — count subdivisions on your fingers like the masters.',
  listen:'Amir Khan in vilambit Ektaal defined the bada khyal. For drut, Nissar Hussain Khan\'s taranas.'},
 theka:['Dhin','Dhin','DhaGe','TiRaKiTa','Tun','Na','Ka','Ta','DhaGe','TiRaKiTa','Dhin','Na'],
 marks:{1:'sam',5:'taali',7:'khali',11:'taali'},
 kaida:{name:'Ektaal Theka Bharav',bols:['Dhin','Dhin','Dha','Ge','TiRaKiTa','Tun','Na','Ka','Ta','Dha','Ge','TiRaKiTa','Dhin','Na']},
 tihai:{name:'Ektaal Tihai',bols:['Dha','TiRaKiTa','Dha','-','Dha','TiRaKiTa','Dha','-','Dha','TiRaKiTa','Dha']}},
{id:'deepchandi',name:'Deepchandi',hindi:'दीपचंदी',level:'medium',matras:14,vibhag:'3+4+3+4',
 desc:'14 matras with a lilting 3+4+3+4 sway — the taal of thumri and hori. Its rests give singers room to glide.',
 guru:{practice:'The rests (3, 7, 10, 14) are where the singer breathes and bends — keep them full-length. Sway 3-4, 3-4.',
  mistakes:'Filling every rest with extra bols, and metronomic evenness — Deepchandi rocks like a boat.',
  listen:'Girija Devi\'s and Shobha Gurtu\'s thumris — focus on the tabla\'s restraint underneath.'},
 theka:['Dha','Dhin','-','Dha','Dha','Tin','-','Ta','Tin','-','Dha','Dha','Dhin','-'],
 marks:{1:'sam',4:'taali',8:'khali',11:'taali'},
 kaida:{name:'Thumri Laggi',bols:['Dha','Dhin','Dha','Dha','Dhin','Dha','Ge','Na','Tin','Na','Ke','Na','Dhin','Na','Dha','Ge','Dhin','Na']},
 tihai:{name:'Deepchandi Tihai',bols:['Dha','Dhin','-','Dha','Dhin','-','Dha','Dhin','Dha']}},
{id:'jhumra',name:'Jhumra',hindi:'झूमरा',level:'medium',matras:14,vibhag:'3+4+3+4',
 desc:'14 matras (3+4+3+4) reserved for the slowest vilambit khyal — a swaying giant that can stretch one cycle past a minute.',
 guru:{practice:'Jhumra exists only in vilambit — never speed it up. Each TiRaKiTa is wide and grainy. Subdivide every matra in four silently; singers depend on your steadiness.',
  mistakes:'Treating it like Deepchandi (same skeleton, utterly different gait) and clipping the long Dhins.',
  listen:'Amir Khan\'s and Bhimsen Joshi\'s bada khyals in Jhumra — the deepest waters of khyal.'},
 theka:['Dhin','-','Dha','TiRaKiTa','Dhin','Dhin','DhaGe','TiRaKiTa','Tin','-','Ta','TiRaKiTa','Dhin','Dhin'],
 marks:{1:'sam',4:'taali',8:'khali',11:'taali'},
 kaida:{name:'Jhumra Bharav',bols:['Dhin','Dha','TiRaKiTa','Dhin','Dhin','DhaGe','TiRaKiTa','Tin','Ta','TiRaKiTa','Dhin','Dhin','DhaGe','TiRaKiTa']},
 tihai:{name:'Jhumra Tihai',bols:['Dha','TiRaKiTa','Dhin','-','Dha','TiRaKiTa','Dhin','-','Dha','TiRaKiTa','Dhin']}},
{id:'punjabi',name:'Punjabi (Sitarkhani)',hindi:'पंजाबी ठेका',level:'medium',matras:16,vibhag:'4+4+4+4',
 desc:'Teentaal\'s laid-back cousin — 16 matras with a swung, broken bol (Dha – Dhin) that gives thumri and ghazal their saunter.',
 guru:{practice:'The swing is everything: each pair lands "Dha…Dhin", the gap slightly longer than written. Play along with ghazal recordings until the lope is in your wrist.',
  mistakes:'Straightening the swing into plain Teentaal, and heavy bayan — Sitarkhani stays light on its feet.',
  listen:'Ghazal and thumri accompaniment of Shafaat Ahmed Khan and Tari Khan — the saunter perfected.'},
 theka:['Dha','-','Dhin','Dha','Dha','-','Dhin','Dha','Dha','-','Tin','Ta','Ta','-','Dhin','Dha'],
 marks:{1:'sam',5:'taali',9:'khali',13:'taali'},
 kaida:{name:'Sitarkhani Laggi',bols:['Dha','Dhin','Dha','Dha','Dhin','Dha','Dha','Tin','Ta','Dhin','Dha','Dha','Ge','Dhin','Na','Dha']},
 tihai:{name:'Sitarkhani Tihai',bols:['Dha','Dhin','Dha','-','Dha','Dhin','Dha','-','Dha','Dhin','Dha']}},
{id:'dhamar',name:'Dhamar',hindi:'धमार',level:'expert',matras:14,vibhag:'5+2+3+4',
 desc:'14 matras (5+2+3+4) for the dhrupad-family dhamar style, sung for Holi. Played with pakhawaj-style open bols.',
 guru:{practice:'Learn 5+2+3+4 by syllables: "ka-dhi-ta-dhi-ta | dha-- | ti-ta-ti | ta-ta--". Drill the opening five-vibhag a hundred times. Full open-palm strokes.',
  mistakes:'Tabla-style closed fingering (dhamar wants pakhawaj weight), gliding past the 5-matra vibhag\'s accents.',
  listen:'The Gundecha Brothers\' dhamar with pakhawaj; Kishan Maharaj accompanying dhamar on tabla.'},
 theka:['Ka','Dhi','Ta','Dhi','Ta','Dha','-','Ga','Ti','Ta','Ti','Ta','Ta','-'],
 marks:{1:'sam',6:'taali',8:'khali',11:'taali'},
 kaida:{name:'Dhamar Laggi',bols:['Ka','Dhi','Ta','Dhi','Ta','Dha','Ge','Ga','Ti','Ta','Ti','Ta','Ta','Ge','Dha','Ge','Ti','Ta','Ka','Ta','Dha','-']},
 tihai:{name:'Dhamar Tihai',bols:['Dha','Ge','Ti','Ta','Ta','-','Dha','Ge','Ti','Ta','Ta','-','Dha','Ge','Ti','Ta','Dha']}},
{id:'chautal',name:'Chautal',hindi:'चौताल',level:'expert',matras:12,vibhag:'2+2+2+2+2+2',
 desc:'12-matra dhrupad taal played on pakhawaj with powerful open strokes. Companion of the oldest vocal style.',
 guru:{practice:'Chautal is recited before it is played — the dhrupad way. Memorise the theka as poetry. Strike from the wrist with weight; every bol open and ringing.',
  mistakes:'Confusing it with Ektaal (same 12, different gait), and timid strokes — Chautal whispered is Chautal lost.',
  listen:'Dagar-vani dhrupad with pakhawaj; the Gundechas with Akhilesh Gundecha.'},
 theka:['Dha','Dha','Din','Ta','Kita','Dha','Din','Ta','Tita','Kata','Ge','Di'],
 marks:{1:'sam',5:'taali',9:'taali',3:'khali',7:'khali'},
 kaida:{name:'Chautal Paran',bols:['Dha','Dha','Din','Ta','Kita','Dha','Din','Ta','Tita','Kata','Ge','Di','Dha','Ge','TiRaKiTa','Dha']},
 tihai:{name:'Chautal Tihai',bols:['Kita','Ta','Ka','Dha','-','Kita','Ta','Ka','Dha','-','Kita','Ta','Ka','Dha']}},
{id:'sultaal',name:'Sultaal',hindi:'सूलताल',level:'expert',matras:10,vibhag:'2+2+2+2+2',
 desc:'10-matra pakhawaj taal of dhrupad — Jhaptaal\'s fierce cousin, all open strokes, five even vibhags.',
 guru:{practice:'Same 10 as Jhaptaal but even pairs and pakhawaj voice. Chant "Dha Dha | Din Ta | Kita Dha | Tita Kata | Gadi Gana" with claps on 1, 5, 7.',
  mistakes:'Sliding into Jhaptaal\'s 2+3 limp — Sultaal marches in straight twos.',
  listen:'Pakhawaj solos in Sultaal by Bhawani Shankar and younger Benares pakhawajis.'},
 theka:['Dha','Dha','Din','Ta','Kita','Dha','Tita','Kata','Ge','Di'],
 marks:{1:'sam',3:'khali',5:'taali',7:'taali',9:'khali'},
 kaida:{name:'Sultaal Rela',bols:['Dha','Dha','Din','Ta','Kita','Dha','Tita','Kata','Ge','Di','Dha','Ge','TiRaKiTa','Dha','Kita','Ta']},
 tihai:{name:'Sultaal Tihai',bols:['Kita','Ta','Dha','-','Kita','Ta','Dha','-','Kita','Ta','Dha']}},
{id:'tivra',name:'Tivra',hindi:'तीव्रा',level:'expert',matras:7,vibhag:'3+2+2',
 desc:'7-matra pakhawaj taal — Rupak\'s ancient ancestor with no khali at all; every vibhag claps.',
 guru:{practice:'Three claps, no waves: 1, 4, 6. Chant "Dha Din Ta | Tita Kata | Gadi Gana". The seven must feel complete, not like a limping eight.',
  mistakes:'Importing Rupak\'s empty sam — Tivra\'s sam is struck with full weight.',
  listen:'Dhrupad compositions in Tivra; pakhawaj lehras in odd meters.'},
 theka:['Dha','Din','Ta','Tita','Kata','Gadi','Gana'],
 marks:{1:'sam',4:'taali',6:'taali'},
 kaida:{name:'Tivra Paran',bols:['Dha','Din','Ta','Tita','Kata','Gadi','Gana','Dha','Ge','TiRaKiTa','Dha','Kita','Ta','Dha']},
 tihai:{name:'Tivra Tihai',bols:['Ta','Ka','Dha','-','Ta','Ka','Dha','-','Ta','Ka','Dha']}},
{id:'adachautal',name:'Ada Chautal',hindi:'आड़ा चौताल',level:'expert',matras:14,vibhag:'2+2+2+2+2+2+2',
 desc:'14 matras in seven vibhags of 2. Used in madhyalaya khyal — tricky khali placement.',
 guru:{practice:'Seven pairs — chant them marking taali/khali on your knee. The alternating khali pattern is the whole game; map it before speed.',
  mistakes:'Losing count past beat 8 (slow down), and blurring the khali waves together.',
  listen:'Khyal recordings of Bhimsen Joshi in Ada Chautal; a Benares-gharana rite of passage.'},
 theka:['Dhin','TiRaKiTa','Dhin','Na','Tu','Na','Ka','Ta','TiRaKiTa','Dhin','Na','Dhin','Dhin','Na'],
 marks:{1:'sam',3:'taali',7:'taali',11:'taali',5:'khali',9:'khali',13:'khali'},
 kaida:{name:'Ada Chautal Bharav',bols:['Dhin','TiRaKiTa','Dhin','Na','Tu','Na','Ka','Ta','TiRaKiTa','Dhin','Na','Dhin','Dhin','Na','Dha','Ge','TiRaKiTa','Dha']},
 tihai:{name:'Ada Chautal Tihai',bols:['Ka','Ta','Dhin','-','Ka','Ta','Dhin','-','Ka','Ta','Dhin']}},
{id:'tilwada',name:'Tilwada',hindi:'तिलवाड़ा',level:'expert',matras:16,vibhag:'4+4+4+4',
 desc:'16 matras like Teentaal but with a heavier, vilambit gait — used for slow khyal.',
 guru:{practice:'Tilwada is Teentaal wearing a heavy shawl. Play it only vilambit. The TiRaKiTa on matra 2 must be unhurried — wide grains. Let every Dhin sink.',
  mistakes:'Playing it at Teentaal speed, and clipping the long Dhins that give it gravity.',
  listen:'Vilambit khyals of the Agra and Gwalior gharanas — Faiyaz Khan\'s recordings show why this taal exists.'},
 theka:['Dha','TiRaKiTa','Dhin','Dhin','Dha','Dha','Tin','Tin','Ta','TiRaKiTa','Dhin','Dhin','Dha','Dha','Dhin','Dhin'],
 marks:{1:'sam',5:'taali',9:'khali',13:'taali'},
 kaida:{name:'Tilwada Bharav',bols:['Dha','TiRaKiTa','Dhin','Dhin','Dha','Dha','Tin','Tin','Ta','TiRaKiTa','Dhin','Dhin','Dha','Ge','TiRaKiTa','Dha']},
 tihai:{name:'Tilwada Tihai',bols:['Dha','TiRaKiTa','Dha','-','-','Dha','TiRaKiTa','Dha','-','-','Dha','TiRaKiTa','Dha']}}
];

/* ============ LEGENDS ============ */
const LEGENDS=[
 // vocal
 {id:'tansen',kind:'vocal',name:'Miyan Tansen',years:'c. 1500–1586',gharana:'Gwalior court of Akbar',
  why:'The fountainhead — one of Akbar\'s navratnas. Miyan ki Malhar, Miyan ki Todi and Darbari are credited to him; most khyal lineages trace themselves to his house.',
  listen:'No recordings exist — his monuments are the raagas themselves.'},
 {id:'karimkhan',kind:'vocal',name:'Ustad Abdul Karim Khan',years:'1872–1937',gharana:'Kirana (founder)',
  why:'Gave khyal its modern sweetness — long, pleading swara-by-swara development. Bhimsen Joshi\'s grand-guru.',
  listen:'His 78s of Jhinjhoti (Piya Bin) and Basant — a voice like a prayer.'},
 {id:'faiyazkhan',kind:'vocal',name:'Ustad Faiyaz Khan',years:'1886–1950',gharana:'Agra',
  why:'"Aftab-e-Mausiqi" (Sun of Music) — thunderous nom-tom alaap from dhrupad roots, swaggering bol-baant. The most commanding stage presence of his era.',
  listen:'Archival Kedar, Jaijaiwanti, and his nom-tom alaaps.'},
 {id:'kesarbai',kind:'vocal',name:'Kesarbai Kerkar',years:'1892–1977',gharana:'Jaipur-Atrauli',
  why:'Alladiya Khan\'s fiercest disciple — seamless gamak-laden taans across three octaves. Her Bhairavi went to space on the Voyager Golden Record.',
  listen:'Jaat Kahan Ho (on Voyager!), Langar Kankariya in Todi.'},
 {id:'bgak',kind:'vocal',name:'Ustad Bade Ghulam Ali Khan',years:'1902–1968',gharana:'Patiala',
  why:'Perhaps the most complete voice ever recorded in India — khyal authority and thumri intimacy in one throat. "Sabrang" was his pen-name as composer.',
  listen:'Yaad Piya Ki Aaye, Aaye Na Baalam, his Malkauns and Darbari.'},
 {id:'amirkhan',kind:'vocal',name:'Ustad Amir Khan',years:'1912–1974',gharana:'Indore (founder)',
  why:'The philosopher of khyal — vast, slow merukhand alaap of absolute calm. Modern vilambit singing is unthinkable without him.',
  listen:'Marwa, Malkauns, Darbari — each the reference recording of that raaga.'},
 {id:'paluskar',kind:'vocal',name:'Pt. D.V. Paluskar',years:'1921–1955',gharana:'Gwalior',
  why:'Died at 34 yet left a perfect catalogue — clarity, sweetness and devotional repose. Son of V.D. Paluskar who took classical music to the public.',
  listen:'Raghupati Raghav, his Kedar and Shree — pure ganga-jal.'},
 {id:'bhimsen',kind:'vocal',name:'Pt. Bhimsen Joshi',years:'1922–2011',gharana:'Kirana',
  why:'The most beloved khyal voice of the 20th century — volcanic breath control, the immortal Sahyadri baritone. Bharat Ratna 2008.',
  listen:'Shuddha Kalyan, Miyan ki Malhar, abhangs, Babul Mora.'},
 {id:'kumarg',kind:'vocal',name:'Pt. Kumar Gandharva',years:'1924–1992',gharana:'Gwalior (rebel)',
  why:'Lost a lung to TB, rebuilt singing itself — short dazzling phrases, Kabir bhajans, self-made raagas. The great original.',
  listen:'Ud Jaayega Hans Akela (Kabir), Raag Sanjari, his Malwa folk-raagas.'},
 {id:'mansur',kind:'vocal',name:'Pt. Mallikarjun Mansur',years:'1910–1992',gharana:'Jaipur-Atrauli',
  why:'Sang rare, thorny raagas as if breathing — egoless, endless spirals of joy. Musicians\' musician.',
  listen:'Shuddha Sarang, Adambari Kedar, Sampurna Malkauns.'},
 {id:'kishori',kind:'vocal',name:'Kishori Amonkar',years:'1932–2017',gharana:'Jaipur-Atrauli (expanded)',
  why:'Kesarbai\'s lineage filtered through a seeker\'s heart — she slowed Jaipur\'s fire into pure rasa. Sahela Re is a national treasure.',
  listen:'Sahela Re (Bhupali), Bageshri, her bhajans.'},
 {id:'jasraj',kind:'vocal',name:'Pt. Jasraj',years:'1930–2020',gharana:'Mewati',
  why:'Devotion as technique — haveli sangeet\'s lushness brought into khyal, a honeyed voice spanning 3½ octaves.',
  listen:'Om Namo Bhagavate, Raag Megh, Adana ke Nirgun bhajans.'},
 {id:'girijadevi',kind:'vocal',name:'Girija Devi',years:'1929–2017',gharana:'Benares (Seniya)',
  why:'The Thumri Queen — kept the entire Purab ang (thumri, dadra, kajri, chaiti, hori) alive single-handed.',
  listen:'Her kajris and the thumri Babul Mora.'},
 {id:'begumakhtar',kind:'vocal',name:'Begum Akhtar',years:'1914–1974',gharana:'(ghazal/thumri)',
  why:'Mallika-e-Ghazal — the crack in her voice carried more pain than others\' perfection. Defined ghazal and dadra singing forever.',
  listen:'Aye Mohabbat Tere Anjaam Pe Rona Aaya; her dadras.'},
 {id:'rashidkhan',kind:'vocal',name:'Ustad Rashid Khan',years:'1968–2024',gharana:'Rampur-Sahaswan',
  why:'The torchbearer of his generation — Amir Khan\'s depth with a Tansen-line voice. Bhimsen called him "the assurance of khyal\'s future."',
  listen:'Yaman (Albela Sajan film version too), Jog, Bihag.'},
 {id:'parveen',kind:'vocal',name:'Begum Parveen Sultana',years:'b. 1950',gharana:'Patiala',
  why:'Three-and-a-half octaves of lightning — taar-saptak brilliance no one has matched. Still performing.',
  listen:'Puriya Dhanashree (Paayaliya), Maru Bihag, Bhavani Dayani.'},
 // tabla
 {id:'siddharkhan',kind:'tabla',name:'Ustad Siddhar Khan Dhadhi',years:'c. 1700s',gharana:'Delhi (founder)',
  why:'The legendary father of tabla itself — credited with shaping the instrument and the first baaj (two-finger Delhi style). Every gharana descends from his house.',
  listen:'No recordings — his legacy is the instrument on every stage.'},
 {id:'thirakwa',kind:'tabla',name:'Ustad Ahmed Jan Thirakwa',years:'1892–1976',gharana:'Farrukhabad',
  why:'Universally called the greatest tabla player of the 20th century — crystalline clarity at any speed, encyclopaedic repertoire from four gharanas.',
  listen:'AIR archival solos — his peshkar is the gold standard.'},
 {id:'habibuddin',kind:'tabla',name:'Ustad Habibuddin Khan',years:'1899–1972',gharana:'Ajrada',
  why:'Ajrada\'s crown — twisted aad-laya kaidas of impossible mathematics delivered with regal calm.',
  listen:'Rare AIR recordings; his kaidas live on through his disciples.'},
 {id:'allarakha',kind:'tabla',name:'Ustad Alla Rakha',years:'1919–2000',gharana:'Punjab',
  why:'Took tabla to the world stage beside Ravi Shankar (Monterey, Woodstock) — and fathered/taught Zakir Hussain. Made rhythm itself a global language.',
  listen:'Concert for Bangladesh; his Jhaptaal solos with Ravi Shankar.'},
 {id:'kishanmaharaj',kind:'tabla',name:'Pt. Kishan Maharaj',years:'1923–2008',gharana:'Benares',
  why:'Born on Krishna Janmashtami, played like the god\'s own drummer — thunderous Benares baaj, legendary command of dhamar and sawaal-jawaab.',
  listen:'Duets with Ravi Shankar and Ali Akbar Khan; solo dhamar.'},
 {id:'samtaprasad',kind:'tabla',name:'Pt. Samta Prasad',years:'1921–1994',gharana:'Benares',
  why:'"Gudai Maharaj" — volcanic power with farmer\'s-hand earthiness. His film work (Sholay\'s Mehbooba!) hid a colossal classical artist.',
  listen:'AIR solos; accompaniment for Bismillah Khan.'},
 {id:'zakir',kind:'tabla',name:'Ustad Zakir Hussain',years:'1951–2024',gharana:'Punjab',
  why:'The most famous Indian musician of his era — took his father\'s art everywhere (Shakti, Planet Drum, every great soloist). Speed, wit and showmanship in service of tradition.',
  listen:'Making Music, any Shakti album, his Teentaal solos.'},
 {id:'swapan',kind:'tabla',name:'Pt. Swapan Chaudhuri',years:'b. 1945',gharana:'Lucknow',
  why:'Lucknow\'s living treasure — rounded, singing bols and peerless accompaniment (decades with Ali Akbar Khan).',
  listen:'His solos at the Ali Akbar College; duets with AAK.'},
 {id:'anindo',kind:'tabla',name:'Pt. Anindo Chatterjee',years:'b. 1954',gharana:'Farrukhabad (Lucknow line)',
  why:'Thirakwa\'s lineage via Jnan Prakash Ghosh — possibly the cleanest hands alive; the modern reference for kaida architecture.',
  listen:'Solo albums; accompaniment with Nikhil Banerjee.'},
 {id:'kumarbose',kind:'tabla',name:'Pt. Kumar Bose',years:'b. 1953',gharana:'Benares',
  why:'Kishan Maharaj\'s firebrand disciple — theatrical Benares power, decades beside Ravi Shankar.',
  listen:'Solos with trademark chakradar fireworks.'},
 {id:'talwalkar',kind:'tabla',name:'Pt. Suresh Talwalkar',years:'b. 1948',gharana:'Keramatullah/Farrukhabad line',
  why:'The great guru of Pune — married tabla to Carnatic laya-vidya; trained half of today\'s Maharashtrian tabla generation.',
  listen:'Solo recitals with konnakol-style recitation.'},
 {id:'yogesh',kind:'tabla',name:'Pt. Yogesh Samsi',years:'b. 1968',gharana:'Punjab',
  why:'Alla Rakha\'s prize student beyond Zakir — scholarly Punjab baaj, today\'s most sought-after khyal accompanist-teacher.',
  listen:'Accompaniment for Bhimsen Joshi\'s late concerts; solo lecture-demos.'}
];

/* ============ INSTRUMENTS ============ */
/* sf = soundfont folder on jsDelivr (FluidR3_GM); null = internal synth */
const INSTRUMENTS=[
 {id:'tanpura',name:'Tanpura',hindi:'तानपूरा',icon:'🪕',sf:null,synth:'tanpura',
  what:'The four-string drone lute that underpins every performance. Its jvari (buzzing bridge) fills the air with overtones of Sa and Pa.',
  note:'No melody, no rhythm — pure harmonic ground. The first instrument every student "plays" by listening.'},
 {id:'sitar',name:'Sitar',hindi:'सितार',icon:'🎸',sf:'sitar',oct:0,phrase:",N R G M G R S ,N R S",dur:520,
  what:'The iconic 18–21-string plucked lute with curved frets and taraf (sympathetic) strings. Perfected by the Imdadkhani and Maihar lineages.',
  note:'Masters: Vilayat Khan, Ravi Shankar, Nikhil Banerjee, Shahid Parvez. Meend on one fret can bend five notes.'},
 {id:'surbahar',name:'Surbahar',hindi:'सुरबहार',icon:'🎸',sf:'sitar',oct:-1,phrase:"S ,N ,D ,P ,D ,N S R S",dur:850,
  what:'The bass sitar — broader, deeper, slower. Built for dhrupad-style alaap an octave below the sitar.',
  note:'Hear Imrat Khan or Annapurna Devi. A whole evening can live in its mandra saptak.'},
 {id:'sarod',name:'Sarod',hindi:'सरोद',icon:'🪕',sf:'koto',oct:0,phrase:"S g m d n d m g m g S",dur:480,
  what:'Fretless steel-fingerboard lute played with a coconut-shell pick — meend flows like water because there are no frets at all.',
  note:'The house of Ali Akbar Khan and Amjad Ali Khan. Carved from one block of teak.'},
 {id:'sarangi',name:'Sarangi',hindi:'सारंगी',icon:'🎻',sf:'violin',oct:0,phrase:"g m P m g R S ,n S",dur:700,
  what:'The bowed soul of Hindustani music — three gut strings, ~36 sympathetic strings, played with cuticles. Closest of all instruments to the human voice.',
  note:'Ram Narayan made it a solo voice; Sultan Khan made it weep. The traditional shadow of every khyal singer.'},
 {id:'esraj',name:'Esraj / Dilruba',hindi:'इसराज',icon:'🎻',sf:'violin',oct:-1,phrase:"S R g R S ,n ,d ,n S",dur:780,
  what:'Bowed cousins of the sitar (frets + bow) from Bengal and Punjab — gentler than sarangi, beloved of Tagore\'s Santiniketan.',
  note:'Heard in Rabindra sangeet and Sikh kirtan traditions alike.'},
 {id:'bansuri',name:'Bansuri',hindi:'बाँसुरी',icon:'🪈',sf:'flute',oct:0,phrase:"S R m P N S' n D P m G R S",dur:480,
  what:'Krishna\'s bamboo flute — six holes, no keys. Pannalal Ghosh sized it up for classical depth; Hariprasad Chaurasia gave it the world.',
  note:'Half-hole fingering and breath bends produce every shruti.'},
 {id:'shehnai',name:'Shehnai',hindi:'शहनाई',icon:'🎺',sf:'shanai',oct:0,phrase:"S G m P N S' N D P m G R S",dur:520,
  what:'The auspicious double-reed of weddings and temples. Ustad Bismillah Khan single-handedly raised it to the concert stage (and opened India\'s 1947 independence with it).',
  note:'GM even names this patch "shanai" — you are hearing its real cousin.'},
 {id:'santoor',name:'Santoor',hindi:'संतूर',icon:'🔨',sf:'dulcimer',oct:0,phrase:"S R G m P D N S' D P G R S",dur:300,
  what:'Hundred-string hammered dulcimer from Kashmir\'s Sufiana tradition — Pt. Shivkumar Sharma re-invented it for raagdari with glittering tremolo.',
  note:'Struck with curved walnut mallets (kalam); meend is impossible, so masters weave illusion with speed.'},
 {id:'swarmandal',name:'Swarmandal',hindi:'स्वरमंडल',icon:'🪄',sf:'orchestral_harp',oct:0,phrase:"S R G m P D N S' N D P m G R S",dur:160,
  what:'The small harp-zither singers strum between phrases — tuned to the raaga\'s exact notes, it showers the stage in its scale.',
  note:'Listen for it under Jasraj, Rashid Khan and Parveen Sultana — that waterfall before the alaap resumes.'},
 {id:'jaltarang',name:'Jaltarang',hindi:'जलतरंग',icon:'🥣',sf:'celesta',oct:1,phrase:"S R G P D S' D P G R S",dur:340,
  what:'Music from water — porcelain bowls filled to tuned levels, struck with bamboo sticks. One of the world\'s oldest melodic percussion ideas.',
  note:'Nearly extinct on stage; a handful of artists keep the ripple alive.'},
 {id:'harmonium',name:'Harmonium',hindi:'हारमोनियम',icon:'🪗',sf:'reed_organ',oct:0,phrase:"S R G m P m G R S",dur:550,
  what:'The hand-pumped reed organ — colonial import turned indispensable accompanist for khyal, thumri, ghazal, bhajan and qawwali.',
  note:'Bellows in the left hand, raaga in the right. This app\'s default melodic voice is its sampled cousin.'},
 {id:'tabla',name:'Tabla',hindi:'तबला',icon:'🥁',sf:null,synth:'tabla',
  what:'The voice of North Indian rhythm — wooden dayan (right, tuned to Sa) and metal bayan (left, the bending bass). The syahi (black paste) makes its overtones harmonic — why tabla "speaks".',
  note:'Tap below to hear the main bols; the Tabla tab is its full home.'},
 {id:'pakhawaj',name:'Pakhawaj',hindi:'पखावज',icon:'🛢️',sf:null,synth:'pakhawaj',
  what:'The ancient barrel drum of dhrupad and dhamar — tabla\'s grandfather. One body, two heads, thunder and wheat-flour bass.',
  note:'Hear it under the Gundecha Brothers or in Chautal/Dhamar pages here.'}
];

/* ============ BASICS COURSE ============ */
const ALANKAARS=[
 {name:'Palta 1 — Sapaat (the straight ladder)',notes:"S R G m P D N S' S' N D P m G R S"},
 {name:'Palta 2 — Doubles (har swara do baar)',notes:"S S R R G G m m P P D D N N S' S' S' S' N N D D P P m m G G R R S S"},
 {name:'Palta 3 — Threes (S R G, R G m…)',notes:"S R G R G m G m P m P D P D N D N S' S' N D N D P D P m P m G m G R G R S"},
 {name:'Palta 4 — Fours (S R G m, R G m P…)',notes:"S R G m R G m P G m P D m P D N P D N S' S' N D P N D P m D P m G P m G R m G R S"},
 {name:'Palta 5 — Vakra (zigzag agility)',notes:"S G R m G P m D P N D S' S' D N P D m P G m R G S"}
];
const BASICS=[
{id:'b1',ord:1,name:'Welcome to Hindustani Music',hindi:'स्वागत',level:'simple',icon:'🙏',
 sub:'What this music is, its three pillars, and how it is learnt',
 render(){return `
  <p class="prose">Hindustani classical music is the art music of North India — a living tradition over 700 years old, passed mouth-to-ear from <b>guru to shishya</b>. It is not written and "performed"; it is <b>improvised live within strict grammar</b>. No two renditions of a raaga are ever the same.</p>
  <p class="prose">Everything rests on three pillars, and you will meet all three in this app:</p>
  <p class="prose">🪕 <b>The drone (tanpura)</b> — an eternal Sa humming beneath everything, the canvas.<br>
  🎵 <b>Melody (raaga)</b> — a melodic personality with moods, rules and a time of day.<br>
  🥁 <b>Rhythm (taal)</b> — cycles of beats you can clap, carried by the tabla.</p>
  <div class="section"><h4>Hear all three together <button class="playbtn" onclick="playTrinity(this)">▶ Drone + melody + theka</button></h4>
  <p class="desc">A glimpse of Yaman over a Teentaal pulse with the tanpura beneath — the seed of every concert you will ever hear.</p></div>
  <p class="prose">The main vocal forms: <b>dhrupad</b> (the oldest, austere), <b>khyal</b> (the dominant form — "imagination"), <b>thumri</b> (light, romantic), <b>tarana</b> (rhythmic syllables). Instruments — sitar, sarod, bansuri, sarangi — speak the same raaga language (meet them all in the 🎻 Instruments tab).</p>
  <p class="prose"><b>How to use this app as your guru:</b> finish these Basics lessons in order → pick one 🌱 simple raaga and one taal and live with them for weeks → use 📚 Gyan as your reference shelf and 🌟 Legends as your listening map. Slow is fast in this music.</p>
  <button class="nextbtn" onclick="openBasics('b2')">Next lesson: Sa — your foundation →</button>`;}},
{id:'b2',ord:2,name:'Sa — Your Foundation',hindi:'षड्ज साधना',level:'simple',icon:'🧘',
 sub:'Finding your Sa and befriending the drone',
 render(){return `
  <p class="prose">Every journey begins with <b>Sa (षड्ज, shadja)</b> — the tonic. It is not a fixed pitch: <b>you choose your Sa</b> wherever your voice is comfortable, and every other note is defined relative to it. Sa and Pa never alter — they are <b>achal</b> (immovable) — which is why the tanpura drones exactly those two.</p>
  <p class="prose"><b>Your first and forever exercise — kharaj sadhana:</b> turn on the tanpura (🪕 button above), take a slow breath, and sing/hum Sa with it. Hold it 10 full seconds. Listen for the moment your voice and the drone "lock". That lock is called being <b>in sur</b> — the foundation of everything.</p>
  <div class="section"><h4>Hear Sa, low and high <button class="playbtn" onclick="playRow('b2sa','${esc(",S S S'")}',900,this)">▶ Play</button></h4>
   ${swaraRow('b2sa',",S S S'")}
   <p class="desc">The same Sa in mandra (low), madhya (middle) and taar (high) saptak. Match the middle one first.</p></div>
  <div class="section"><h4>Sa–Pa — the pillars <button class="playbtn" onclick="playRow('b2sp','${esc("S P S' P S")}',850,this)">▶ Play</button></h4>
   ${swaraRow('b2sp',"S P S' P S")}
   <p class="desc">Sa to Pa is the perfect fifth — the most stable interval in nature. The tanpura sings Pa-Sa-Sa-Sa endlessly.</p></div>
  <p class="prose">🧑‍🏫 <b>Guru's rule:</b> ten minutes of Sa with the drone, every single day, before anything else. Singers of fifty years still do it. It is not a beginner exercise; it is THE exercise.</p>
  <button class="nextbtn" onclick="openBasics('b3')">Next lesson: the 12 swaras →</button>`;}},
{id:'b3',ord:3,name:'The 12 Swaras',hindi:'बारह स्वर',level:'simple',icon:'🎼',
 sub:'Shuddha, komal, teevra — the complete alphabet',
 render(){return `
  <p class="prose">Seven <b>shuddha</b> (pure) swaras: <b>Sa Re Ga Ma Pa Dha Ni</b> — sargam, the solfège of India. Four of them (Re Ga Dha Ni) can be lowered a half-step to <b>komal</b> (soft — lowercase here), and Ma alone rises to <b>teevra</b> (sharp — written M). With immovable Sa and Pa, that completes 12 notes.</p>
  <div class="section"><h4>The full ladder — tap any note <button class="playbtn" onclick="playRow('b3all','${esc("S r R g G m M P d D n N S'")}',430,this)">▶ Play all 12</button></h4>
   ${swaraRow('b3all',"S r R g G m M P d D n N S'")}</div>
  <div class="section"><h4>Hear a pair: shuddha vs komal <button class="playbtn" onclick="playRow('b3pair','${esc("R r R G g G N n N")}',650,this)">▶ Compare</button></h4>
   ${swaraRow('b3pair',"R r R G g G N n N")}
   <p class="desc">Komal notes carry shadow and pathos; shuddha notes carry light. Raagas are painted with this contrast.</p></div>
  <div class="section"><h4>Three saptaks (octaves)</h4>
   <p class="desc"><b>Mandra</b> (,S — chest voice, dark) · <b>Madhya</b> (S — speaking range, home) · <b>Taar</b> (S' — head voice, brilliance).</p></div>
  <p class="prose">🧑‍🏫 <b>Guru's rule:</b> sing the 12 notes slowly against the drone daily, spending extra breath on whichever feels unsteady. Most students discover komal re and komal dha are strangers — befriend them early.</p>
  <button class="nextbtn" onclick="openBasics('b4')">Next lesson: alankaar practice →</button>`;}},
{id:'b4',ord:4,name:'Alankaar — Daily Paltas',hindi:'अलंकार',level:'simple',icon:'🪜',
 sub:'The note-patterns every musician practises for life',
 render(){return `
  <p class="prose"><b>Alankaars (paltas)</b> are systematic note-patterns — the scales-and-arpeggios of Hindustani music, but sung. They build sur, breath, and the finger-memory of the voice. Every gharana, every instrument, every age: alankaars are universal.</p>
  <p class="prose">🧑‍🏫 <b>Method:</b> drone on → sing the palta SLOWLY with full names ("Sa Re Ga…") → then in akaar (just "aaa") → only then increase speed. Speed without sur is noise.</p>
  <div class="tempo-row"><span>Speed</span>
   <input type="range" id="alspeed" min="60" max="240" value="120" oninput="document.getElementById('alspv').textContent=this.value+' bpm'">
   <span id="alspv">120 bpm</span></div>
  ${ALANKAARS.map((a,i)=>`
  <div class="section"><h4>${a.name} <button class="playbtn" onclick="playAlankaar(${i},this)">▶ Play</button></h4>
   ${swaraRow('al'+i,a.notes)}</div>`).join('')}
  <p class="prose" style="margin-top:10px">When these five are clean at 200 bpm, repeat them all in raaga-scales: Bhupali's notes only, then Yaman's (teevra M!), then Kafi's. That single habit will carry you for years.</p>
  <button class="nextbtn" onclick="openBasics('b5')">Next lesson: your first raaga →</button>`;}},
{id:'b5',ord:5,name:'Your First Raaga',hindi:'पहला राग',level:'simple',icon:'🌄',
 sub:'A guided walk into Bhupali',
 render(){return `
  <p class="prose">Tradition starts students with <b>Bhupali</b> — five notes, no half-steps, impossible to get badly lost. Your guided path:</p>
  <p class="prose"><b>Step 1.</b> Drone on. Sing its five notes up and down until they feel inevitable:</p>
  <div class="section"><h4>Bhupali's ladder <button class="playbtn" onclick="playRow('b5l','${esc("S R G P D S' S' D P G R S")}',600,this)">▶ Play</button></h4>
   ${swaraRow('b5l',"S R G P D S' S' D P G R S")}</div>
  <p class="prose"><b>Step 2.</b> Now the <b>pakad</b> — the signature turn that makes it Bhupali and not just five notes:</p>
  <div class="section"><h4>The pakad — taste it slowly <button class="playbtn" onclick="playRow('b5p','${esc("G R S ,D S R G P G R S")}',640,this)">▶ Play</button></h4>
   ${swaraRow('b5p',"G R S ,D S R G P G R S")}</div>
  <p class="prose"><b>Step 3.</b> Notice what your ear already knows: Ga feels like home (the <b>vadi</b>), and the dip to mandra ,D feels like dusk. You are already doing raagadari.</p>
  <p class="prose"><b>Step 4.</b> Open the full Bhupali page — bandish, taans, guru's notes, and the Kishori Amonkar reference video — and spend two weeks there.</p>
  <button class="nextbtn" onclick="switchTab('raaga');openRaaga('bhupali')">Open Raag Bhupali →</button>
  <button class="nextbtn" style="background:var(--panel2);border:1px solid var(--violet)" onclick="openBasics('b6')">Next lesson: feeling the beat →</button>`;}},
{id:'b6',ord:6,name:'Feeling the Beat',hindi:'ताल परिचय',level:'simple',icon:'👏',
 sub:'Matra, sam, taali, khali — rhythm you can clap',
 render(){return `
  <p class="prose">Rhythm in Hindustani music is a <b>circle</b>, not a line. A <b>taal</b> is a cycle of beats (<b>matras</b>) that turns forever, and everyone keeps it on their hands: <b>clap</b> on taali, <b>wave</b> on khali, and feel the homecoming at <b>sam</b>, beat one.</p>
  <p class="prose">Learn the audience skill first: clapping Teentaal. Clap-2-3-4, clap-2-3-4, <i>wave</i>-2-3-4, clap-2-3-4 — then SAM!</p>
  <div class="section"><h4>Clap along — 2 slow cycles of Teentaal <button class="playbtn" onclick="playBasicsTaal(this)">▶ Play</button></h4>
   ${thekaGrid('b6t',['Dha','Dhin','Dhin','Dha','Dha','Dhin','Dhin','Dha','Dha','Tin','Tin','Ta','Ta','Dhin','Dhin','Dha'],{1:'sam',5:'taali',9:'khali',13:'taali'})}
   <p class="desc">Watch the highlight, clap on ✕ and 👏, wave on ○. When the highlight returns to 1 — that arrival is sam, the most satisfying moment in Indian music.</p></div>
  <p class="prose">Each drum syllable (<b>bol</b>) is a stroke: <b>Dha</b> = both drums, <b>Dhin</b> = ring + bass, <b>Tin/Ta</b> = right drum alone (why khali has no bass: the left hand lifts). Tap any cell above to hear it. The full bol dictionary lives in 📚 Gyan.</p>
  <p class="prose">🧑‍🏫 <b>Guru's rule:</b> for one week, clap the cycle along with any film song or bhajan (most are Keherwa or Dadra). Rhythm must move from your head into your body.</p>
  <button class="nextbtn" onclick="switchTab('tabla');openTaal('teentaal')">Open Teentaal in the Tabla tab →</button>
  <button class="nextbtn" style="background:var(--panel2);border:1px solid var(--violet)" onclick="openBasics('b7')">Next lesson: anatomy of a concert →</button>`;}},
{id:'b7',ord:7,name:'Anatomy of a Performance',hindi:'महफ़िल',level:'medium',icon:'🎭',
 sub:'How a khyal unfolds — and what to listen for',
 render(){return `
  <p class="prose">A khyal performance is a slow sunrise. Knowing its arc transforms you from a polite listener into a participant:</p>
  <table class="rtable">
   <tr><th>Stage</th><th>What happens</th><th>Listen for</th></tr>
   <tr><td>Alaap</td><td>Unmetered, wordless unfolding of the raaga</td><td>Which notes the artist caresses or avoids</td></tr>
   <tr><td>Bada khyal</td><td>Slow (vilambit) bandish with tabla, often Ektaal/Jhumra</td><td>The mukhda returning to sam each cycle</td></tr>
   <tr><td>Badhat &amp; bol-alaap</td><td>The raaga expands inside the cycle, using the lyrics</td><td>Tension between melodic freedom and the taal's law</td></tr>
   <tr><td>Chhota khyal</td><td>Fast (drut) bandish, usually Teentaal</td><td>The lift when laya doubles</td></tr>
   <tr><td>Taans</td><td>Cascading fast runs — sapaat, vakra, gamak, sargam</td><td>Clean landings on sam; the tabla's answering fire</td></tr>
   <tr><td>Tihai &amp; finish</td><td>A phrase thrice, nailing the final sam — often into Bhairavi</td><td>The "wah!" moment — now you'll know exactly why</td></tr>
  </table>
  <div class="section" style="margin-top:14px"><h4>Hear the contrast <button class="playbtn" onclick="playRow('b7a','${esc(",N R G R S P M G R ,N R S")}',1000,this)">▶ Alaap pace</button>
   <button class="playbtn alt" onclick="playRow('b7t','${esc(",N R G M D N S' N D M G R S")}',290,this)">▶ Taan pace</button></h4>
   ${swaraRow('b7a',",N R G R S P M G R ,N R S")}
   <div style="height:8px"></div>
   ${swaraRow('b7t',",N R G M D N S' N D M G R S")}
   <p class="desc">Same Yaman, two speeds — the whole evening lives between these two.</p></div>
  <p class="prose">🧑‍🏫 <b>Concert etiquette bonus:</b> the head-nod and soft "wah" after a beautiful sam is welcomed; applause mid-raaga is not. Now you belong.</p>
  <button class="nextbtn" onclick="openBasics('b8')">Final lesson: how to practise →</button>`;}},
{id:'b8',ord:8,name:'Riyaaz — How to Practise',hindi:'रियाज़',level:'medium',icon:'🔥',
 sub:'Daily routines for the singer and the tabla player',
 render(){return `
  <p class="prose"><b>Riyaaz</b> is not practice; it is devotion with a schedule. The tradition's open secret: modest daily work beats heroic weekend bursts, every time. Honest starter routines — 30 minutes each:</p>
  <table class="rtable"><tr><th colspan="2">🎵 Vocal riyaaz (30 min daily)</th></tr>
   <tr><td>10 min</td><td>Kharaj sadhana — long Sa, then ,P ,D ,N S slow holds with the drone (Lesson 2)</td></tr>
   <tr><td>10 min</td><td>Alankaars 1–5 in your current raaga's notes, slow → medium (Lesson 4)</td></tr>
   <tr><td>8 min</td><td>Current raaga: aaroha/avaroha ×5, pakad ×10, then the bandish sthayi</td></tr>
   <tr><td>2 min</td><td>Free singing — close eyes, wander inside the raaga. This is the reward.</td></tr></table>
  <table class="rtable" style="margin-top:12px"><tr><th colspan="2">🥁 Tabla riyaaz (30 min daily)</th></tr>
   <tr><td>5 min</td><td>Padhant — recite today's theka with claps/waves before touching the drum</td></tr>
   <tr><td>10 min</td><td>Single bols: Na ×50, Tin ×50, Ge ×50, Dha ×50 — tone-building, slow</td></tr>
   <tr><td>10 min</td><td>Theka loop at ONE tempo (use the loop player!) — steadiness over speed</td></tr>
   <tr><td>5 min</td><td>Kaida of the week: theme + 2 variations, ending with its tihai</td></tr></table>
  <p class="prose" style="margin-top:12px">🧑‍🏫 <b>The three laws of riyaaz:</b> (1) the drone/loop is always on; (2) slower than comfortable, always; (3) never end angry — finish with the one thing you do well, so tomorrow begins with hunger.</p>
  <p class="prose">Your streak counter in the header is watching. 🔥 Come back tomorrow — that is the entire secret.</p>
  <button class="nextbtn" onclick="switchTab('raaga')">Begin your journey: explore the raagas →</button>`;}}
];

/* ============ GYAN (THEORY + TABLA KB) ============ */
const THAAT_SCALES={
 Bilawal:"S R G m P D N S'",Kalyan:"S R G M P D N S'",Khamaj:"S R G m P D n S'",
 Bhairav:"S r G m P d N S'",Poorvi:"S r G M P d N S'",Marwa:"S r G M P D N S'",
 Kafi:"S R g m P D n S'",Asavari:"S R g m P d n S'",Bhairavi:"S r g m P d n S'",Todi:"S r g M P d N S'"};
const BOL_DICT=[
 ['Na','Dayan','Index finger strikes the kinar (rim) while ring finger rests on the syahi — bright, pinging. The most-played bol in tabla.'],
 ['Ta','Dayan','Same family as Na (in many gharanas identical); full crisp rim stroke.'],
 ['Tin','Dayan','Index gently on the sur (between syahi and kinar), other fingers lifted — soft open ring. The khali voice.'],
 ['Tun','Dayan','Index strikes the centre syahi and lifts instantly — the fullest open tone, long sustain.'],
 ['Te','Dayan','Middle+ring fingertips slap the syahi, staying down — dead, closed. (Delhi: 2 fingers; Benares: full palm.)'],
 ['Ti','Dayan','Single finger version of Te — closed click.'],
 ['Ra','Dayan','Quick index flick — filler in fast runs (Ti-Ra-Ki-Ta).'],
 ['Ge','Bayan','Index+middle strike the bayan while the heel of the hand presses-and-slides — the famous bending bass "goom".'],
 ['Ghe','Bayan','Open deeper Ge with more wrist weight.'],
 ['Ke / Ki','Bayan','Flat fingers slap the bayan, staying down — dry, closed thwack.'],
 ['Kat','Bayan','Full flat palm on bayan — emphatic dead stroke.'],
 ['Dha','Both','Na + Ge together — the king bol, the sound of sam.'],
 ['Dhin','Both','Tin + Ge together — ringing + bass; the theka\'s heartbeat.'],
 ['Din','Both','Tun + Ge — open centre tone with bass under it.'],
 ['TiRaKiTa','Both','Four-stroke run: Ti-Ra (dayan) Ki-Ta (bayan-dayan) — the basic "filler" of kaidas, must be perfectly even.'],
 ['DhaGe','Both','Dha then Ge — paired bass figure inside Ektaal/kaidas.'],
 ['TiTa','Dayan','Two closed strokes — Ti then Ta; the crisp answer-figure in kaidas.'],
 ['Kita','Both','Ki-Ta pair, pakhawaj-flavoured; powers Chautal and relas.'],
 ['Gadi / Gana','Pakhawaj','Open resonant pakhawaj pair closing Chautal/Tivra — full-palm thunder.'],
 ['Dhet','Both','Heavy combined slap used in parans — arrives like a door slamming.']
];
const GYAN=[
{id:'thaat',name:'The 10 Thaats',hindi:'दस थाट',level:'simple',icon:'🏛️',
 sub:'Bhatkhande\'s parent scales — hear each one',
 render(){return `
  <p class="prose">Pandit Vishnu Narayan <b>Bhatkhande</b> (1860–1936) organised hundreds of raagas under ten parent scales called <b>thaats</b>. A thaat is just a note-set; raagas born from it add rules, emphasis and life. Play each scale and hear how one changed note transforms the colour.</p>
  ${Object.entries(THAAT_SCALES).map(([n,s],i)=>`
   <div class="section"><h4>${n} <span style="text-transform:none;color:var(--muted);letter-spacing:0">${{Bilawal:'all shuddha — the "major scale"',Kalyan:'teevra Ma — evening serenity (Yaman)',Khamaj:'komal Ni — thumri sweetness',Bhairav:'komal Re+Dha — dawn gravity',Poorvi:'komal Re+Dha, teevra Ma — dusk',Marwa:'komal Re, teevra Ma — sunset tension',Kafi:'komal Ga+Ni — folk warmth',Asavari:'komal Ga+Dha+Ni — pathos',Bhairavi:'all four komal — the queen',Todi:'komal Re+Ga+Dha, teevra Ma — deepest pathos'}[n]}</span>
    <button class="playbtn" onclick="playRow('th${i}','${esc(s)}',430,this)">▶ Play</button></h4>
   ${swaraRow('th'+i,s)}</div>`).join('')}`;}},
{id:'anatomy',name:'Anatomy of a Raaga',hindi:'राग की रचना',level:'medium',icon:'🔬',
 sub:'Vadi, samvadi, pakad, jati — what makes a raaga a raaga',
 render(){return `
  <p class="prose"><b>A raaga is not a scale.</b> Two raagas can share every note yet sound utterly different. What defines a raaga:</p>
  <p class="prose">• <b>Aaroha / Avaroha</b> — which notes are allowed going up vs down, and in what order.<br>
  • <b>Vadi &amp; Samvadi</b> — the king note and its minister a fourth/fifth away.<br>
  • <b>Pakad</b> — the signature phrase that names the raaga in three notes.<br>
  • <b>Jati</b> — note-count: audav (5), shadav (6), sampurna (7), or mixed.<br>
  • <b>Varjit swaras</b> — forbidden notes. Bhupali simply has no Ma or Ni.<br>
  • <b>Samay</b> — the prahar (3-hour watch) of day assigned to it.<br>
  • <b>Chalan / rasa</b> — characteristic movement and emotion.</p>
  <p class="prose">Example: <b>Bhupali</b> and <b>Deshkar</b> use the same five notes (S R G P D), but Bhupali rests on Ga low-and-middle while Deshkar rests on Dha and lives high — different raagas entirely.</p>
  <div class="section"><h4>Bhupali colour (Ga-centred) <button class="playbtn" onclick="playRow('an1','${esc("G R S ,D S R G P G R S")}',460,this)">▶ Play</button></h4>${swaraRow('an1',"G R S ,D S R G P G R S")}</div>
  <div class="section"><h4>Deshkar colour (Dha-centred) <button class="playbtn" onclick="playRow('an2','${esc("D P G P D S' D P D S'")}',460,this)">▶ Play</button></h4>${swaraRow('an2',"D P G P D S' D P D S'")}</div>`;}},
{id:'taaltheory',name:'Taal Theory',hindi:'ताल सिद्धांत',level:'medium',icon:'⏱️',
 sub:'Sam, taali, khali, laya — the architecture of rhythm',
 render(){return `
  <p class="prose">A <b>taal</b> is a repeating cycle of <b>matras</b> grouped into <b>vibhags</b>. You keep the cycle on your hands: clap on <b>taali</b>, wave on <b>khali</b>. Beat one is <b>sam</b> (✕) — where soloist and tabla land together to audible delight.</p>
  <p class="prose"><b>Laya</b> is tempo: vilambit (slow, ~30–60 bpm), madhya, drut (160+). The same taal feels utterly different across layas — vilambit Ektaal carries a bada khyal half an hour; drut Teentaal closes the night in fireworks. Beyond tempo lives <b>layakari</b> — playing 2, 3, 4… notes per beat (dugun, tigun, chaugun) and odd ratios (aad = 1.5×) that make audiences gasp.</p>
  <div class="section"><h4>Feel sam: 4 cycles of Dadra at 120 <button class="playbtn" onclick="playTheoryTaal(this)">▶ Play 4 cycles</button></h4>
   ${thekaGrid('ttd',['Dha','Dhin','Na','Dha','Tin','Na'],{1:'sam',4:'khali'})}</div>`;}},
{id:'tablanatomy',name:'Tabla: Anatomy & Tuning',hindi:'तबला रचना',level:'medium',icon:'🛠️',
 sub:'Dayan, bayan, syahi, pudi — and how to tune to Sa',
 render(){return `
  <p class="prose">The tabla is two drums with different souls:</p>
  <p class="prose">🥁 <b>Dayan (right)</b> — carved sheesham/neem wood, tuned PRECISELY to the soloist\'s Sa (or Pa/Ma). Its goatskin head (<b>pudi</b>) has three zones: the <b>kinar</b> (rim — Na lives here), the <b>sur/maidan</b> (middle ring — Tin), and the <b>syahi</b> (the black centre — Te, Tun).<br>
  🛢️ <b>Bayan (left)</b> — metal/clay kettle, loosely tuned a fourth-to-octave below. The heel of the hand slides on it to bend pitch — the "goom" that makes tabla talk.</p>
  <p class="prose"><b>The syahi is the genius.</b> That black disc — iron filings, rice paste, applied in dozens of micro-layers — loads the membrane so its overtones become <b>harmonic</b> (whole-number multiples), which is physically why tabla rings with a definite pitch while most drums thud. (C.V. Raman published on this in 1920!)</p>
  <p class="prose"><b>Tuning ritual:</b> strike Na, compare with the tanpura\'s Sa; tap the <b>gajra</b> (woven rim) downward with the hammer to raise pitch, upward on the braid to lower; fine-tune by sliding the wooden <b>gatta</b> dowels under the straps. Check Na at 4–5 points around the rim — all must sing the same pitch.</p>
  <div class="section"><h4>Hear the three zones <span style="text-transform:none;color:var(--muted)">tap:</span></h4>
   ${thekaGrid('zones',['Na','Tin','Tun','Te','Ge','Ke'])}
   <p class="desc">Na (kinar) → Tin (sur) → Tun (syahi, open) → Te (syahi, closed) → Ge/Ke (bayan). Six sounds, one instrument, infinite music.</p></div>`;}},
{id:'boldict',name:'Bol Dictionary',hindi:'बोल कोश',level:'medium',icon:'🗣️',
 sub:'Every stroke: how it\'s played, where it lives — tap to hear',
 render(){return `
  <p class="prose">Tabla is a spoken language — every stroke has a syllable (<b>bol</b>), and compositions are recited (<b>padhant</b>) before they are played. Tap any bol\'s chip to hear it; read how the hand makes it.</p>
  ${BOL_DICT.map(([b,drum,how],i)=>`
  <div class="section" style="padding:10px 16px"><h4 style="margin-bottom:6px">
    <span class="matra" style="min-width:64px;display:inline-block" onclick="clickBol(this,'${b.split(' ')[0].replace(/[^A-Za-z]/g,'')}')"><span class="bol">${b}</span></span>
    <span style="color:var(--rose);text-transform:none;letter-spacing:0">${drum}</span></h4>
   <p class="desc" style="margin:0">${how}</p></div>`).join('')}`;}},
{id:'compforms',name:'Tabla Composition Forms',hindi:'रचना प्रकार',level:'expert',icon:'📜',
 sub:'Peshkar to chakradar — the full architecture of a tabla solo',
 render(){return `
  <p class="prose">A tabla solo is a formal journey through fixed forms — knowing them turns noise into narrative:</p>
  <table class="rtable">
   <tr><th>Form</th><th>What it is</th></tr>
   <tr><td>Theka</td><td>The base pattern that voices the taal — home position.</td></tr>
   <tr><td>Peshkar</td><td>The slow, exploratory opener — theka stretched and ornamented, the tabla\'s "alaap".</td></tr>
   <tr><td>Kaida</td><td>"Rule" — a theme whose bols are permuted into variations (paltas), each ending in the theme\'s tail. The intellectual core.</td></tr>
   <tr><td>Rela</td><td>A torrent — kaida-like but built from fast flowing bols (TiRaKiTa, DhinGine); rain on a tin roof.</td></tr>
   <tr><td>Tukda</td><td>Short fixed showpiece burst, ending in a tihai.</td></tr>
   <tr><td>Gat</td><td>Lucknow/Farrukhabad fixed composition — quirky, picture-painting (gats imitating elephants, kites, trains!).</td></tr>
   <tr><td>Paran</td><td>Pakhawaj-language showpiece — open, thunderous, from the dhrupad world.</td></tr>
   <tr><td>Laggi</td><td>Light fast groove for thumri/bhajan climaxes — the crowd-pleaser.</td></tr>
   <tr><td>Mohra / Mukhda</td><td>Tiny cadential phrases that flick back to sam.</td></tr>
   <tr><td>Tihai</td><td>A phrase ×3 landing exactly on sam. <b>Bedam</b> = no gap; <b>damdar</b> = with gaps.</td></tr>
   <tr><td>Chakradar</td><td>A complete tihai itself repeated ×3 — nine landings, the last nailing sam. The showstopper.</td></tr>
  </table>
  <div class="section" style="margin-top:14px"><h4>Hear a damdar tihai (Teentaal) <button class="playbtn alt" onclick="playGyanTihai(this)">▶ Play</button></h4>
   ${thekaGrid('gtihai',['Dha','Ti','Ta','Dha','-','Dha','Ti','Ta','Dha','-','Dha','Ti','Ta','Dha'])}
   <p class="desc">Dha-Ti-Ta-Dha (gap) ×3 — count how the last Dha lands on 1. Every tihai is this arithmetic: phrase×3 + gaps = cycle.</p></div>
  <p class="prose">🧑‍🏫 <b>Solo running order</b> (Delhi/Farrukhabad convention): peshkar → kaida(s) with paltas → rela → tukdas/gats → paran → chakradar — over a lehra (looping melody) that holds the taal steady.</p>`;}},
{id:'gharana',name:'Tabla Gharanas & Baaj',hindi:'तबला घराने',level:'expert',icon:'🏠',
 sub:'Six schools, six accents — and how to tell them apart by ear',
 render(){return `
  <p class="prose">A <b>gharana</b> is a stylistic lineage. Two grand divisions: <b>Dilli baaj</b> (kinar-dominant, two-finger finesse — Delhi, Ajrada) and <b>Purab baaj</b> (open full-hand resonance — Lucknow, Farrukhabad, Benares), with Punjab as the pakhawaj-blooded outlier.</p>
  <p class="prose">• <b>Delhi</b> (Siddhar Khan, ~1700s) — "do ungaliyon ka baaj", crisp kinar work, kaida supremacy. <i>Ear-mark: delicate, conversational, chamber-music intimacy.</i><br>
  • <b>Ajrada</b> (Kallu-Miru Khan) — Delhi\'s twisted genius child: aad (1.5×) laya, complex bayan. <i>Ear-mark: kaidas that limp beautifully.</i><br>
  • <b>Lucknow</b> (dance-born) — open resonant strokes for kathak, gats and parans. <i>Ear-mark: theatrical pictures in sound.</i><br>
  • <b>Farrukhabad</b> (Haji Vilayat Ali) — Lucknow\'s scholarly cousin: vast gat-tukda treasury, sublime chakradars. <i>Ear-mark: architecture — every phrase placed like masonry.</i><br>
  • <b>Benares</b> (Ram Sahai) — full-palm power for solo and kathak, the mighty "Benares theka". <i>Ear-mark: thunder, uthhan openings, wrestling-akhada energy.</i><br>
  • <b>Punjab</b> (from pakhawaj) — muscular, mathematically daring, home of Alla Rakha and Zakir Hussain. <i>Ear-mark: heavy gamak strokes, breathtaking laya games.</i></p>
  <p class="prose">Meet the masters of each in the 🌟 Legends tab.</p>`;}},
{id:'glossary',name:'Glossary',hindi:'शब्दकोश',level:'simple',icon:'📖',
 sub:'Every term in one searchable list',
 render(){return `
  <input class="glsearch" placeholder="Search terms… (e.g. tihai, meend, vadi)" oninput="filterGlossary(this.value)">
  <div id="gllist">${GLOSSARY.map(([t,d])=>`<div class="glterm"><b>${t}</b> — <span class="gd">${d}</span></div>`).join('')}</div>`;}}
];
const GLOSSARY=[
 ['Swara','A musical note. Seven shuddha swaras: Sa Re Ga Ma Pa Dha Ni.'],
 ['Saptak','An octave. Mandra (low), Madhya (middle), Taar (high).'],
 ['Komal','A flattened note (Re, Ga, Dha, Ni can be komal). Written lowercase here.'],
 ['Teevra','A sharpened note — only Ma. Written M here.'],
 ['Achal','Immovable — Sa and Pa, which never alter.'],
 ['Shruti','The 22 microtonal divisions of the octave — the spaces between the 12 notes where raagas truly live.'],
 ['Thaat','A parent scale. Bhatkhande organised raagas under 10 thaats.'],
 ['Raaga','A melodic framework with rules of ascent, descent, emphasis and mood.'],
 ['Aaroha / Avaroha','The ascending / descending note pattern of a raaga.'],
 ['Pakad','The catch-phrase that instantly identifies a raaga.'],
 ['Vadi / Samvadi','The king note and its minister.'],
 ['Jati','Class by note-count: Audav (5), Shadav (6), Sampurna (7).'],
 ['Vakra','Zigzag — crooked note order.'],
 ['Samay','The traditional time of day assigned to each raaga.'],
 ['Prahar','A three-hour watch of the day — eight prahars map the raaga clock.'],
 ['Bandish','A fixed composition: sthayi (refrain) + antara (second section).'],
 ['Mukhda','The opening phrase of a bandish that returns to sam each cycle.'],
 ['Taan','A fast melodic run. Sapaat (straight), vakra, gamak, bol-taan, sargam-taan.'],
 ['Alankaar / Palta','Systematic note-patterns practised daily.'],
 ['Alaap','Slow, unmetered unfolding of a raaga.'],
 ['Nom-tom','Dhrupad-style rhythmic alaap on syllables (no-m, to-m).'],
 ['Meend','A glide between notes — the soul of Hindustani ornament.'],
 ['Murki','A quick, light ornamental cluster.'],
 ['Kan','A grace-note touch of an adjacent swara.'],
 ['Gamak','A heavy oscillation on a note.'],
 ['Andolan','A gentle slow swing on certain notes (komal Ga in Darbari).'],
 ['Khatka / Zamzama','Crisp ornamental jerks of 2–4 notes (instrumental especially).'],
 ['Kharaj','Low-octave voice practice — foundation of tone.'],
 ['Khyal','The dominant vocal genre: bada (slow) and chhota (fast).'],
 ['Dhrupad','The oldest surviving style — austere, with pakhawaj.'],
 ['Dhamar','Dhrupad\'s Holi sibling, in 14-beat Dhamar taal.'],
 ['Thumri','Light-classical romance — Khamaj/Kafi/Bhairavi country.'],
 ['Dadra (genre)','Lighter thumri cousin, usually in 6-beat Dadra taal.'],
 ['Tarana','Fast composition of rhythmic syllables (ta-na-dere-na).'],
 ['Tappa','Lightning zigzag genre from Punjabi camel-drivers\' songs.'],
 ['Bhajan / Abhang','Devotional song forms (Hindi / Marathi).'],
 ['Taal','A rhythmic cycle of matras grouped into vibhags.'],
 ['Matra','One beat of a taal.'],
 ['Sam','Beat 1 — the gravitational centre. Marked ✕.'],
 ['Taali / Khali','Clapped vs waved vibhag markers — 👏 / ○.'],
 ['Theka','The standard bol pattern voicing a taal.'],
 ['Bol','A spoken tabla syllable mapping to a stroke.'],
 ['Padhant','Reciting bols aloud with claps before playing.'],
 ['Peshkar','Slow exploratory opening of a tabla solo.'],
 ['Kaida','Theme-and-variation tabla composition ("rule").'],
 ['Palta (tabla)','A variation of a kaida\'s theme.'],
 ['Rela','A fast flowing "torrent" composition.'],
 ['Tukda / Gat / Paran','Fixed showpiece compositions (see Composition Forms).'],
 ['Laggi','Light fast groove for thumri climaxes.'],
 ['Tihai','A phrase played three times, landing on sam. Bedam/damdar = without/with gaps.'],
 ['Chakradar','A tihai of tihais — nine landings, the last on sam.'],
 ['Laya','Tempo: vilambit, madhya, drut.'],
 ['Layakari','Rhythmic play: dugun (2×), tigun (3×), chaugun (4×), aad (1.5×).'],
 ['Lehra / Nagma','A looping melody that accompanies tabla solos.'],
 ['Sawaal-jawaab','Question-answer duel between soloist and tabla.'],
 ['Dayan / Bayan','Right (wooden, tuned) and left (metal, bass) tabla drums.'],
 ['Syahi','The black tuning paste — makes tabla\'s overtones harmonic.'],
 ['Kinar / Sur / Maidan','Rim / middle / open zones of the tabla head.'],
 ['Gajra / Gatta','Woven rim braid / wooden tuning dowels.'],
 ['Gharana','A stylistic lineage passed guru to disciple.'],
 ['Baaj','A playing style — Dilli (closed) vs Purab (open).'],
 ['Guru-shishya parampara','The master-disciple tradition of oral transmission.'],
 ['Riyaaz','Daily disciplined practice — the path itself.']];
