// Personal avatar and photographic stationery crops. See ASSET-NOTES.md.
const STATIONERY = { // width in board units at scale 1
  'Finnick': 175,
  'pin-bow': 150,
  'pin-denim': 193,
  'pin-tartan': 186,
  'pin-nickel': 146,
  'pin-ruby': 132,
  'pin-peg': 120,
  'pin-silver': 133,
  'pin-matcha': 172,
  'pin-lemon': 192,
  'pin-wine': 184,
  'pin-lost': 180,
  'pin-chrome': 134,
  'pin-dotroll': 189,
  'pin-rose': 115,
  'pin-binderink': 123,
  'pin-skyclip': 161,
  'pin-thumbtack': 87,
  'pin-twist': 83,
  'pin-cherryclip': 130,
  'pin-lime': 180,
  'pin-lock': 141,
  'pin-blush': 147,
  'pin-poolclip': 95,
  'pin-cloverclip': 147,
  'pin-spotclip': 95,
  'pin-espresso': 156,
  cup: 185, camera: 270, tulip: 215, cherry: 200, croissant: 220, cake: 215, cat: 300, matches: 230, cassette: 220, orange: 150,
  star: 150, 'star-gold': 150, bulldog: 170, 'bulldog-gold': 170, binder: 165, 'binder-red': 165, pin: 90, 'pin-cream': 90, paperclip: 62, safety: 170,
};
// Pre-cut transparent pieces. Width and localized names live with each collection.
const SCRAP_PACKS = [
  {id:'jot', en:'Diary', cn:'撕纸', items:[
    {kind:'cork-flag',width:242,en:'Lucky pennant',cn:'幸运旗'}, {kind:'cork-pocket',width:184,en:'Ticket pocket',cn:'票根口袋'},
    {kind:'cork-heart',width:98,en:'Heart pin',cn:'红心徽章'}, {kind:'cork-cat',width:158,en:'Cap kitten',cn:'戴帽小猫'},
    {"kind":"jot-pig","width":147,"en":"Crayon pig","cn":"蜡笔小猪"},
    {"kind":"jot-passport","width":243,"en":"Travel stamps","cn":"旅行印章"},
    {"kind":"jot-booth","width":194,"en":"Photo booth","cn":"大头贴"},
    {"kind":"jot-pup","width":188,"en":"Inky dog","cn":"蜡笔小狗"},
    {"kind":"jot-whatif","width":205,"en":"What if?","cn":"如果呢"},
    {"kind":"jot-burst","width":224,"en":"Oh wait!","cn":"好事发生"},
    {"kind":"jot-sign","width":155,"en":"Adventures","cn":"冒险路牌"},
    {"kind":"jot-books","width":158,"en":"Paperback stack","cn":"书堆"},
    {"kind":"jot-cotton","width":325,"en":"Cotton paper","cn":"棉纸"},
    {"kind":"jot-rag","width":251,"en":"Torn note","cn":"碎纸"},
    {"kind":"jot-kraft","width":209,"en":"Kraft paper","cn":"牛皮纸角"},
    {"kind":"jot-ticket","width":246,"en":"Worn ticket","cn":"旧票根"}
  ]},
  {id:'fortune', en:'2027', cn:'2027', items:[
    {"kind":"zine-date","width":320,"en":"Cutout 2027","cn":"剪报 2027"},
    {"kind":"zine-bundle","width":238,"en":"Cash gift","cn":"现金礼物"},
    {"kind":"zine-cat","width":180,"en":"Newspaper cat","cn":"报纸招财猫"},
    {"kind":"zine-fan","width":252,"en":"Cash fan","cn":"钞票扇"},
    {"kind":"fortune-year","width":355,"en":"Chrome 2027","cn":"银色 2027"},
    {"kind":"fortune-neko","width":168,"en":"Lucky cat","cn":"招财猫"},
    {"kind":"fortune-eight","width":120,"en":"Blue eight","cn":"蓝色八号球"},
    {"kind":"fortune-bow","width":196,"en":"Cash bow","cn":"钞票蝴蝶结"},
    {"kind":"fortune-clover","width":133,"en":"Pressed clover","cn":"四叶草"},
    {"kind":"fortune-stack","width":235,"en":"Stacks","cn":"成捆现金"},
    {"kind":"fortune-magnet","width":256,"en":"Money magnet","cn":"吸金体质"},
    {"kind":"fortune-star","width":105,"en":"Chrome star","cn":"银色星星"},
    {"kind":"fortune-wings","width":160,"en":"Blue butterfly","cn":"蓝蝴蝶"},
    {"kind":"fortune-tower","width":101,"en":"Offer Tower","cn":"Offer 大厦"},
    {"kind":"fortune-fortune","width":282,"en":"Prosperity","cn":"财富剪报"},
    {"kind":"fortune-wind","width":205,"en":"Cash trail","cn":"飞舞钞票"},
    {"kind":"fortune-hand","width":132,"en":"Fingers crossed","cn":"好运手势"}
  ]},
  {id:'luck', en:'Lucky', cn:'好运', items:[
    {"kind":"offer-lotus","width":290,"en":"Pink lotus","cn":"粉荷花"},
    {"kind":"offer-bill","width":175,"en":"Flying bill","cn":"飞舞的钞票"},
    {"kind":"offer-letter","width":222,"en":"Offer letter","cn":"录用信"},
    {"kind":"offer-fan","width":235,"en":"Cash fan","cn":"钞票扇"},
    {"kind":"offer-dollar","width":105,"en":"Dollar charm","cn":"水钻美元"},
    {"kind":"offer-phone","width":154,"en":"Flip phone","cn":"翻盖手机"},
    {"kind":"offer-koi","width":205,"en":"Lucky koi","cn":"锦鲤"},
    {"kind":"offer-heart","width":110,"en":"Pink diamond","cn":"粉色心钻"},
    {"kind":"offer-spark","width":134,"en":"Crystal stars","cn":"水晶星芒"}
  ]},
  {id:'stars', en:'Stars', cn:'星星', items:[
    {kind:'scrap-gingham-star', width:135, en:'Gingham star', cn:'黄格布星'},
    {kind:'scrap-denim-star', width:145, en:'Denim star', cn:'毛边牛仔星'},
    {kind:'scrap-mirror-star', width:125, en:'Mirror star', cn:'镜面银星'},
    {kind:'scrap-swirl-star', width:139, en:'Spiral star', cn:'漩涡纸星'},
    {kind:'scrap-pink-button', width:107, en:'Star button', cn:'粉色纽扣星'},
    {kind:'scrap-pencil-burst', width:161, en:'Pencil burst', cn:'红蓝铅笔星'},
    {kind:'scrap-gold-thread', width:111, en:'Gold thread star', cn:'金线绣星'},
    {kind:'scrap-glazed-star', width:122, en:'Ceramic star', cn:'蓝釉陶瓷星'}
  ]},
  {id:'love', en:'Love', cn:'手账', items:[
    {kind:'scrap-denim-grin', width:147, en:'Denim smile', cn:'牛仔笑脸'},
    {kind:'scrap-sewn-heart', width:129, en:'Stitched heart', cn:'刺绣红心'},
    {kind:'scrap-ink-print', width:150, en:'Fingerprint heart', cn:'指纹心形'},
    {kind:'scrap-kiss-print', width:154, en:'Lipstick print', cn:'复古唇印'},
    {kind:'scrap-matchbox', width:178, en:'Matchbox', cn:'火柴盒'},
    {kind:'scrap-sun-pin', width:132, en:'Sun brooch', cn:'太阳胸针'},
    {kind:'scrap-heart-patch', width:155, en:'Heart bandage', cn:'爱心创可贴'},
    {kind:'scrap-check-frame', width:320, en:'Gingham frame', cn:'红格相框'}
  ]},
  {id:'zine', en:'Zine', cn:'剪报', items:[
    {kind:'scrap-film-camera', width:190, en:'Film camera', cn:'胶片相机'},
    {kind:'scrap-megaphone', width:172, en:'Megaphone', cn:'扩音器'},
    {kind:'scrap-music-note', width:115, en:'Ink note', cn:'手绘音符'},
    {kind:'scrap-super-eight', width:197, en:'Movie camera', cn:'手持摄影机'},
    {kind:'scrap-comic-type', width:133, en:'Comic punctuation', cn:'漫画标点'},
    {kind:'scrap-marker-flower', width:133, en:'Marker daisy', cn:'马克笔小花'},
    {kind:'scrap-marker-rays', width:122, en:'Emphasis lines', cn:'强调线'},
    {kind:'scrap-love-type', width:197, en:'I love you', cn:'拼字情书'}
  ]}
];
// A clip appears in just one section, retaining its original identifier in saved boards.
const CLIP_GROUPS = [
  {id:'wires', en:'Paper clips', cn:'回形针', items:[
    {kind:'clip-wire-heart', width:134, en:'Wire heart', cn:'银色爱心回形针'},
    {kind:'clip-red-star', width:171, en:'Star paper clip', cn:'红星回形针'},
    {kind:'clip-grass', width:153, en:'Green paper clip', cn:'草绿回形针'},
    {kind:'clip-gold', width:151, en:'Gold paper clip', cn:'金色回形针'},
    {kind:'clip-candy-heart', width:79, en:'Striped heart clip', cn:'条纹爱心回形针'}, 'pin-ruby', 'pin-chrome', 'pin-twist', 'paperclip'
  ]},
  {id:'clamps', en:'Clamps & binders', cn:'票夹和长尾夹', items:[
    {kind:'clip-tomato', width:175, en:'Tomato red clip', cn:'番茄红票夹'},
    {kind:'clip-silver', width:177, en:'Polished clip', cn:'亮银票夹'},
    {kind:'clip-mint', width:172, en:'Mint clip', cn:'薄荷绿票夹'},
    {kind:'clip-yellow-dot', width:135, en:'Yellow dot clip', cn:'黄波点票夹'},
    {kind:'clip-sky', width:127, en:'Sky blue binder', cn:'天蓝长尾夹'},
    {kind:'clip-brass', width:151, en:'Brass clip', cn:'黄铜票夹'},
    {kind:'clip-berry-dot', width:133, en:'Berry dot clip', cn:'莓红波点票夹'},
    {kind:'clip-black', width:122, en:'Black binder', cn:'黑色长尾夹'}, 'pin-nickel', 'pin-peg', 'pin-rose', 'pin-binderink', 'pin-skyclip', 'pin-cherryclip', 'pin-poolclip', 'pin-cloverclip', 'pin-spotclip', 'pin-espresso', 'bulldog', 'bulldog-gold', 'binder', 'binder-red'
  ]},
  {id:'tacks', en:'Pins', cn:'图钉和别针', items:[
    {kind:'clip-blue-pin', width:70, en:'Cobalt pushpin', cn:'钴蓝图钉'},
    {kind:'clip-pearl', width:78, en:'Pink pearl pin', cn:'粉色珠针'},
    {kind:'clip-red-pin', width:82, en:'Cherry pushpin', cn:'樱桃红图钉'}, 'pin-thumbtack', 'pin-lock', 'pin', 'pin-cream', 'safety'
  ]}
];
const CLIP_KINDS = new Set();
const OBJECTS = {...STATIONERY};
for (const group of CLIP_GROUPS) {
  for (const item of group.items) {
    if (typeof item === 'string') CLIP_KINDS.add(item);
    else { CLIP_KINDS.add(item.kind); OBJECTS[item.kind] = item.width; }
  }
}
const OTHER_OBJECTS = Object.keys(STATIONERY).filter(id=>!CLIP_KINDS.has(id));
for (const pack of SCRAP_PACKS) for (const piece of pack.items) OBJECTS[piece.kind] = piece.width;
const objectImages = {};
const objectsReady = Promise.all(Object.keys(OBJECTS).map(name => new Promise(done => {
  const img = new Image(); img.onload = () => { objectImages[name] = img; done(); }; img.onerror = done; img.src = `assets/${name}.webp`;
})));

const petal = a => { // one looped petal around (50, 34)
  const p = (r, d) => `${(50 + Math.cos(a + d) * r).toFixed(1)} ${(34 + Math.sin(a + d) * r).toFixed(1)}`;
  return `M${p(7, -0.5)} C${p(32, -0.75)} ${p(38, 0.55)} ${p(7, 0.5)}`;
};
const PEN_MARKS = {
  daffodil:'M44 36C6 20 40 0 48 26C47 5 82 8 60 33C93 11 94 52 62 43C81 64 50 77 48 47C36 75 9 46 44 36M46 34C56 23 64 39 54 43C42 48 39 36 46 34M49 54Q44 76 54 94M49 82Q31 82 24 64Q42 64 49 82M52 89Q61 64 81 67Q71 85 52 89',
  sprout:'M43 90Q53 55 44 28M46 49C26 50 16 32 14 10Q47 12 46 49M48 65Q50 32 85 28Q80 59 48 65M24 92Q48 84 75 90',
  cap:'M41 54Q40 71 35 88C40 96 62 92 65 89Q57 62 59 54M48 11C27 12 10 38 11 48C16 60 91 58 90 43Q79 9 48 11M33 25C21 30 28 42 37 36C44 29 40 21 33 25M61 28C50 39 69 42 69 35Q68 25 61 28M30 77L18 67M20 82L9 78M72 80L85 71',
  bunny:'M24 47C10 -6 48 -5 46 43L54 42C62 -12 95 7 75 47C100 65 80 91 48 90C9 91 1 58 24 47M32 59L33 62M65 59L65 63M45 71L51 75M51 70L45 75M22 68L5 65M21 73L5 76M76 68L94 65M76 73L94 76',
  shine:'M43 20Q44 51 71 54Q43 57 42 86Q39 55 12 54Q41 52 43 20M76 5Q78 22 93 23Q79 24 77 39Q73 24 61 23Q74 21 76 5',
  flower: [0, 1, 2, 3, 4].map(i => petal(i * 1.257 - 1.4)).join(' ') + ' M50 29 C56 29 57 38 51 39 C45 40 44 30 50 29 M51 60 C49 70 52 80 50 94 M50 80 C42 78 35 72 33 64 C42 65 49 71 50 80',
  heart: 'M50 82 C20 62 12 44 20 30 C28 18 44 22 50 38 C56 21 74 19 81 31 C88 46 76 64 50 82',
  'pen-star': 'M25 87 L48 12 L75 84 L12 40 L89 36 L25 87',
  arrow: 'M14 26 C30 78 48 20 54 44 C58 62 34 60 46 46 C58 34 76 54 84 78 M66 74 L85 80 L90 60',
  underline: 'M6 46 C24 40 44 50 62 43 C74 39 84 44 94 40 M14 58 C34 53 54 61 84 54',
  circle: 'M58 16 C26 10 6 32 8 52 C10 78 40 90 62 86 C86 80 96 58 88 38 C80 18 54 12 34 22',
};
const inkCache = new Map();
function inkPath(d, seed = 1, amp = 0.9, step = 5) {
  if (!document.createElementNS) return d;
  const key = seed + '|' + amp + '|' + d;
  if (inkCache.has(key)) return inkCache.get(key);
  let s = seed * 7919 >>> 0;
  const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 - 0.5; };
  const el = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  const out = d.split(/(?=M)/).map(part => {
    el.setAttribute('d', part);
    const len = el.getTotalLength(), n = Math.max(1, Math.round(len / step)), pts = [];
    if (len < 8) return part.trim();
    for (let i = 0; i <= n; i++) { const p = el.getPointAtLength(len * i / n); pts.push([p.x + rnd() * amp * 2, p.y + rnd() * amp * 2]); }
    let r = `M${pts[0].map(v => v.toFixed(1)).join(' ')}`;
    for (let i = 1; i < n; i++) r += ` Q${pts[i].map(v => v.toFixed(1)).join(' ')} ${((pts[i][0] + pts[i + 1][0]) / 2).toFixed(1)} ${((pts[i][1] + pts[i + 1][1]) / 2).toFixed(1)}`;
    return r + ` L${pts[n].map(v => v.toFixed(1)).join(' ')}`;
  }).join(' ');
  inkCache.set(key, out);
  return out;
}
