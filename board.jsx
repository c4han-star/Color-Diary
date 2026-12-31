// Vision board: free collage of photos, cut-outs, stickers and text.
// Shares globals with ui.jsx (hooks, controls) and the inline app script (getTextColor, savePng).
const BOARD_SIZES = { post: [1000, 1400], phone: [900, 1950], desktop: [1760, 1100] };
const SIZE_SCALE = { post: 1, phone: 0.95, desktop: 0.78 }; // items shrink to suit a shorter or narrower board
const CLOCK_SPACE = { post: 0, phone: 400, desktop: 0 }; // keeps a phone's lock-screen clock clear
const boardY = (size, f) => CLOCK_SPACE[size] + f * (BOARD_SIZES[size][1] - CLOCK_SPACE[size]); // 0–1 down the usable area
const BOARD_UNIT = 400;      // a photo at scale 1 covers BOARD_UNIT² board units
const BOARD_FONT_PX = 150;   // text sprites are drawn at this size, then scaled
const STICKER_UNIT = 150;    // sticker width in board units at scale 1

const BT = {
  en: {
    uploadSticker:'Upload stickers',uploadPaper:'Upload background',personal:'My stickers',ownPaper:'My photo',clearPaper:'Remove background',loading:'Opening…',layouts:'Layouts', olive:'Journal',cork:'Pinboard',p_cork:'Cork', yearbook:'2027',cash:'Kris · Rich', pages:'Notes', press:'Remix', coast:'Postcards', darkroom:'35 mm', s_lab:'Lab slip', s_scrap:'Scrap', s_press:'Letters', empty:'Blank', replace:'Replace photo', s_oval:'Oval', x_peg:'Peg', sans:'Bold', allStickers:'All', clips:'Clips', marks:'Ink', objects:'Cut-outs', bgLabel:'Paper', photo: 'Photos', cut: 'Cut-out', text: 'Text', sticker: 'Stickers', bg: 'Background', size: 'Size', undo: 'Undo', save: 'Save image',
    ghost: 'Add photo', newText: 'dream big', drop: 'Drop to add', cutting: 'Cutting out…', firstCut: 'Getting the cut-out tool ready. Only the first one takes this long.',
    cutout: 'Cut out', whole: 'Whole photo', front: 'Bring to front', back: 'Send to back', dup: 'Duplicate', del: 'Delete', edit: 'Edit text',
    frame: 'Frame', f_none: 'None', f_white: 'White', f_polaroid: 'Instant', f_torn: 'Torn', f_stamp: 'Stamp', f_film: 'Film',
    fix: 'Attach with', x_none: 'Nothing', x_tape: 'Tape', x_pin: 'Pin', x_clip: 'Clip',
    style: 'Style', s_plain: 'Plain', s_poster:'Poster', s_gloss:'Gloss', s_tape: 'Tape', s_card: 'Card', s_receipt: 'Receipt', font: 'Font', hand: 'Hand', serif: 'Serif', mono: 'Typed', color: 'Color', paper: 'Paper',
    pattern: 'Pattern', p_plain: 'Plain', p_wash: 'Fade', p_dots: 'Dots', p_grid: 'Grid', p_meadow: 'Meadow', p_hill: 'Hills', p_street: 'Street', p_pool: 'Pool', p_kraft: 'Kraft', p_bliss:'Bliss', scene: 'Scene',
    z_post: 'Post', z_phone: 'Phone', z_desktop: 'Desktop', preview: 'Preview as wallpaper', content: 'Words',
    errRead: "That file didn't open. Try a JPG or PNG.", errCut: "The cut-out tool didn't load. Check your connection and try again.", errEmpty: "No clear subject found, so the photo was kept whole.",
  },
  cn: {
    uploadSticker:'上传贴纸',uploadPaper:'上传背景',personal:'我的贴纸',ownPaper:'我的背景',clearPaper:'移除背景',loading:'正在读取…',layouts:'版式', olive:'剪贴簿',cork:'软木板',p_cork:'软木板', yearbook:'2027',cash:'Kris · 暴富', pages:'撕纸笔记', press:'杂志剪报', coast:'明信片', darkroom:'胶片', s_lab:'冲印单', s_scrap:'撕纸', s_press:'剪字', empty:'空白', replace:'替换照片', s_oval:'椭圆', x_peg:'木夹', sans:'粗体', allStickers:'全部', clips:'夹子', marks:'手绘', objects:'实物', bgLabel:'背景', photo: '照片', cut: '抠图', text: '文字', sticker: '贴纸', bg: '背景', size: '尺寸', undo: '撤销', save: '保存图片',
    ghost: '添加照片', newText: '一切都会实现', drop: '松开添加', cutting: '抠图中…', firstCut: '正在准备抠图工具，只有第一次需要等',
    cutout: '抠图', whole: '还原照片', front: '置顶', back: '置底', dup: '复制', del: '删除', edit: '编辑文字',
    frame: '相框', f_none: '无', f_white: '白边', f_polaroid: '拍立得', f_torn: '撕纸', f_stamp: '邮票', f_film: '胶片',
    fix: '固定方式', x_none: '无', x_tape: '胶带', x_pin: '图钉', x_clip: '夹子',
    style: '样式', s_plain: '纯文字', s_poster:'海报', s_gloss:'闪耀', s_tape: '纸条', s_card: '卡片', s_receipt: '小票', font: '字体', hand: '手写', serif: '衬线', mono: '打字机', color: '颜色', paper: '纸张',
    pattern: '图案', p_plain: '纯色', p_wash: '渐变', p_dots: '圆点', p_grid: '网格', p_meadow: '草地', p_hill: '草坡', p_street: '街角', p_pool: '泳池', p_kraft: '牛皮纸', p_bliss:'蓝天草地', scene: '实景',
    z_post: '帖子', z_phone: '手机壁纸', z_desktop: '电脑壁纸', preview: '预览壁纸效果', content: '内容',
    errRead: '这个文件打不开，请换成 JPG 或 PNG', errCut: '抠图工具没有加载成功，请检查网络后重试', errEmpty: '没有找到清晰的主体，已保留原图',
  },
};
// Photo colours adjusted to sit together: same hue, matte strength
const paperTone = (hex) => { const [h, q, l] = hexToHsl(hex); return hslToHex(h, Math.min(0.5, Math.max(0.3, q)), Math.min(0.8, Math.max(0.66, l))); };
// Drops colours that would look the same side by side
const distinct = (list) => list.reduce((out, x) => {
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), a = rgb(x);
  return out.some(o => { const b = rgb(o); return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 42; }) ? out : [...out, x];
}, []);
const MATTE = ['#211f1d', '#ffffff', '#f1eee8', '#dccfb6', '#8fa7b8', '#a7b09a', '#5d6b52', '#c9a59a', '#8c3a2f', '#d8b86a'];

const BOARD_FONTS = {
  hand:  px => `400 ${px}px JournalPen, Caveat, "Bradley Hand", Yozai, "Kaiti SC", "STKaiti", KaiTi, "Hiragino Sans GB", "Microsoft YaHei", cursive`,
  sans: px => `700 ${px}px "Helvetica Neue", Arial, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif`,
  serif: px => `italic 400 ${px}px "DM Serif Display", "Noto Serif SC", "Songti SC", "Hiragino Sans GB", serif`,
  mono:  px => `400 ${px}px "Courier Prime", "Noto Serif SC", "Hiragino Sans GB", monospace`,
};
const BOARD_FONT_CSS = 'https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@1&family=Noto+Serif+SC:wght@600&display=swap';

// Where new photos land: [x, y, rotation°] on a 1000×1400 board, stretched to other sizes. Fills the edges first so the title stays readable.
const BOARD_SLOTS = [
  [250, 235, -4], [740, 250, 3], [255, 1130, 3], [745, 1140, -3], [180, 700, 2], [825, 690, -2],
  [495, 180, 2], [500, 1210, -2], [495, 960, 3], [500, 440, -3],
];

// Around the title, as fractions of the board
const STICKER_SPOTS = [[0.9, 0.42], [0.1, 0.6], [0.5, 0.07], [0.9, 0.93], [0.5, 0.74], [0.09, 0.4], [0.1, 0.94], [0.91, 0.62]];
const BOARD_CUT_SLOTS = [
  [500, 300, 3], [165, 935, -5], [850, 925, 5], [500, 1200, -3], [120, 470, 4], [890, 470, -4],
];

function boardRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let v = Math.imul(s ^ (s >>> 15), 1 | s);
    v = (v + Math.imul(v ^ (v >>> 7), 61 | v)) ^ v;
    return ((v ^ (v >>> 14)) >>> 0) / 4294967296;
  };
}
let boardId = 1;
const nextBoardId = () => boardId++;
const makeCanvas = (w, h) => {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h));
  return c;
};
const setSoftShadow = (ctx, k) => { ctx.shadowColor = 'rgba(30,28,25,0.3)'; ctx.shadowBlur = 12 * k; ctx.shadowOffsetY = 4 * k; };
const clearShadow = ctx => { ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0; };

// Rectangle whose listed sides are ragged, like torn paper
function tornPath(ctx, x, y, w, h, amp, step, rnd, sides) {
  const pts = [];
  const side = (x0, y0, x1, y1, nx, ny, torn) => {
    const n = torn ? Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / step)) : 1;
    for (let i = 0; i < n; i++) {
      const j = torn && i > 0 ? (rnd() - 0.5) * 2 * amp : 0;
      pts.push([x0 + (x1 - x0) * i / n + nx * j, y0 + (y1 - y0) * i / n + ny * j]);
    }
  };
  side(x, y, x + w, y, 0, 1, sides.includes('t'));
  side(x + w, y, x + w, y + h, 1, 0, sides.includes('r'));
  side(x + w, y + h, x, y + h, 0, 1, sides.includes('b'));
  side(x, y + h, x, y, 1, 0, sides.includes('l'));
  ctx.beginPath();
  pts.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py));
  ctx.closePath();
}

// Every item becomes a sprite { canvas, w, h, cw, ch } in board units at scale 1.
// w/h is the whole canvas; cw/ch leaves out the shadow margin and is what gets selected.
// Crops are a property of the slot, never a destructive change to a personal photo.
function photoUnit(asset, ratio) {
  const {width,height}=asset.src;
  return (ratio ? Math.min(width,height*ratio) : Math.sqrt(width*height))/BOARD_UNIT;
}
function sampleSilhouette(source,mask) {
  const c=makeCanvas(306,306),p=c.getContext('2d');
  const path=mask==='plate' ? new Path2D('M153 4 A149 149 0 1 1 152.9 4Z') :
    new Path2D('M133 48L124 39L126 18L134 7L146 2L157 6L168 18L172 35L164 43L165 50Q189 51 193 65L208 110L202 131L180 147L196 206L194 285L208 292L205 304L124 303L123 282L117 267L114 186L96 186Q73 180 77 151L89 122L86 110L113 58Z');
  p.lineJoin='round';p.lineWidth=mask==='plate'?4:7;
  p.strokeStyle=mask==='plate'?'#fcf4df':'#f5df90';p.stroke(path);p.clip(path);p.drawImage(source,0,0,306,306);
  return c;
}
// A die-cut window on the sample portrait. Replacing the photo removes the mask.
function luckPortrait(src,news=false){
  const canvas=makeCanvas(1060,1060), p=canvas.getContext('2d');
  p.translate(30,40);p.scale(2,2);
  const edge=new Path2D('M45 490 Q53 418 89 390 Q114 371 141 365 L191 348 L200 331 Q171 301 163 267 L157 226 Q136 218 125 187 Q115 179 123 140 Q111 89 148 49 Q167 14 204 16 C242 -2 277 20 288 39 Q323 24 351 64 Q366 80 363 120 L373 179 L366 194 Q362 256 345 262 L342 279 Q370 301 386 343 Q432 370 469 387 L500 409 L500 490Z');
  p.lineJoin='round'; p.strokeStyle='#fffdf3';p.lineWidth=news?6:15;p.stroke(edge);
  p.strokeStyle='#1d2119';p.lineWidth=news?0.7:3;p.stroke(edge);
  p.clip(edge);p.drawImage(src,0,0,500,490);
  return {canvas,w:400,h:400,cw:400,ch:400};
}

// Screen the template portrait like a printed photograph, keeping the original for swaps.
function newsPortrait(src) {
  const pic=luckPortrait(src,true),c=pic.canvas,p=c.getContext('2d');
  p.resetTransform();const frame=p.getImageData(0,0,c.width,c.height);
  if(!frame)return pic;
  const a=frame.data,rnd=boardRng(324);
  for(let y=0;y<c.height;y++)for(let x=0,i=y*c.width*4;x<c.width;x++,i+=4){
    if(!a[i+3])continue;
    const grey=.3*a[i]+.58*a[i+1]+.12*a[i+2];
    const ink=Math.min(1,Math.max(0,(grey-42)*.0055));
    const grain=(rnd()+rnd()+rnd()-1.5)*(.065+.26*ink*(1-ink));
    const v=Math.max(0,Math.min(1,ink+grain));
    a[i]=14+235*v;a[i+1]=12+229*v;a[i+2]=15+219*v;
  }
  const plate=makeCanvas(c.width,c.height);plate.getContext('2d').putImageData(frame,0,0);return {...pic,canvas:plate};
}

// Crop to the actual ink box so the editable masthead keeps its proportions across platforms.
function masthead(item){
  const val=item.text||' ',font='bold 390px "Times New Roman", Times, serif';
  boardMeasure.font=font;
  const m=boardMeasure.measureText(val), h=(m.actualBoundingBoxAscent||270)+(m.actualBoundingBoxDescent||0);
  const w=Math.max(1,m.width);
  const canvas=makeCanvas(1920,600),p=canvas.getContext('2d');
  p.scale(1820/w,544/h);p.font=font;p.fillStyle=item.color;
  p.fillText(val,w*.025,(m.actualBoundingBoxAscent||270)+h*.044);
  p.globalCompositeOperation='source-atop';p.fillStyle=p.createPattern(paperGrain,'repeat');p.fillRect(0,0,w*1.1,h*1.1);
  return {canvas,w:960,h:300,cw:960,ch:300};
}

// Keepsakes are live photo or type layers. The texture is only a backing.
function pinPrint(it) {
  const w=720, calendar=it.print==='calendar',strip=it.print==='strip',h=calendar?1010:strip?814:520;
  const canvas=makeCanvas(w+64,h+64),p=canvas.getContext('2d');
  p.translate(32,32);setSoftShadow(p,2);
  p.fillStyle=calendar?'#f3ecda':strip?'#211e1c':'#492c1d';
  p.fillRect(0,0,w,h);clearShadow(p);
  const img=it.asset.src,x=calendar?54:strip?31:54,y=calendar?53:strip?33:55,iw=w-x*2,ih=calendar?433:h-2*y;
  const k=Math.min(img.width/iw,img.height/ih);
  p.save();
  if(strip)p.filter='grayscale(1) sepia(.22) contrast(1.18)';
  p.drawImage(img,(img.width-iw*k)/2,(img.height-ih*k)*(calendar?.12:.5),iw*k,ih*k,x,y,iw,ih);p.restore();
  if(calendar){
    p.font='bold 81px Georgia,serif';p.textAlign='center';p.fillStyle='#fdf2de';p.fillText('september',364,501);
    p.fillStyle='#a33528';p.fillText('september',358,497);
    p.fillStyle='#352b23';p.font='bold 19px monospace';
    const dx=iw/7;
    ['SUN','MON','TUE','WED','THU','FRI','SAT'].forEach((s,i)=>p.fillText(s,x+dx*(i+.5),565));
    const first=new Date(Number(it.year),8,1).getDay(),weekCount=Math.ceil((first+30)/7),dy=365/weekCount;
    p.lineWidth=1.6;p.strokeStyle='#796e60';p.font='21px Georgia,serif';
    for(let j=0;j<weekCount*7;j++){
      const l=x+dx*(j%7),top=582+Math.floor(j/7)*dy;
      p.strokeRect(l,top,dx,dy);
      if(j>=first&&j<first+30)p.fillText(String(j-first+1),l+18,top+25);
      if(j===first+16){p.strokeStyle='#af261e';p.lineWidth=4;p.beginPath();p.ellipse(l+26,top+21,32,23,-.22,0,Math.PI*2);p.stroke();p.lineWidth=1.6;p.strokeStyle='#796e60'}
    }
  }else if(!strip){
    p.strokeStyle='#f6dfaf';p.lineWidth=3;p.strokeRect(9,9,w-18,h-18);p.strokeRect(48,48,w-96,h-96);
    p.fillStyle='#ffedc9';p.textAlign='center';p.font='34px serif';
    for(let i=0;i<13;i++)for(const y of [41,h-16])p.fillText('★',50+i*51.5,y);
    for(let i=0;i<6;i++)for(const x of [29,w-29])p.fillText('★',x,96+i*69);
  }
  p.fillStyle=p.createPattern(paperGrain,'repeat');p.fillRect(0,0,w,h);
  return {canvas,w:784*400/w,h:(h+64)*400/w,cw:400,ch:h*400/w};
}
function pinNote(it){
  const stub=it.memo==='stub',stars=it.memo==='stars',w=660,h=stub?1230:stars?780:680;
  const canvas=makeCanvas(w+60,h+60),p=canvas.getContext('2d');p.translate(30,30);
  setSoftShadow(p,2);p.fillStyle=it.paper;p.fillRect(0,0,w,h);clearShadow(p);
  p.fillStyle=it.color;p.strokeStyle=it.color;p.textAlign='center';
  if(stars){
    for(const [x,y,rad,solid] of [[96,108,75,0],[418,96,63,1],[576,165,46,0],[106,639,61,1],[490,657,89,0],[313,708,39,1]]){
      p.beginPath();
      for(let i=0;i<20;i++){
        const a=i*Math.PI/10+.25,r=i%2?rad:rad*.32;
        p.lineTo(x+r*Math.cos(a),y+r*Math.sin(a));
      }
      p.closePath();p.lineWidth=4;if(solid)p.fill();else p.stroke();
    }
  }else if(stub){
    p.font='700 54px monospace';p.fillText('GOOD LUCK',330,114);p.font='28px monospace';p.fillText('ORDER #'+it.year,330,168);
    p.font='28px monospace';p.fillText('--------------------------------',330,239);
    p.fillText('--------------------------------',330,882);
    const rnd=boardRng(87);
    for(let i=60;i<600;){const r=2+Math.floor(rnd()*9);p.fillRect(i,929,r,121);i+=r+2+rnd()*8}
    p.fillText('PAID IN FULL',330,1120);
  }else{
    p.lineWidth=10;p.setLineDash([13,10]);p.strokeRect(24,24,w-48,h-48);p.setLineDash([]);
  }
  const lines=(it.text||' ').split('\n'),wide=hasWideType(it.text);
  const face=px=>it.font==='serif'?'bold italic '+px+'px Georgia,"Songti SC",serif':BOARD_FONTS[it.font](px);
  p.font=face(120);
  const unit=Math.max(1,...lines.map(l=>p.measureText(l).width/120));
  const px=Math.min((stars?534:518)/unit,(stub?504:stars?354:494)/(lines.length*1.17),stub?63:135);
  p.textBaseline='middle';p.font=face(px);
  lines.forEach((line,j)=>p.fillText(line,330,(stub?552:stars?389:340)+(j-(lines.length-1)/2)*px*(wide?1.23:1.1),550));
  p.fillStyle=p.createPattern(paperGrain,'repeat');p.fillRect(0,0,w,h);
  return {canvas,w:720*400/w,h:(h+60)*400/w,cw:400,ch:h*400/w};
}

function photoSprite(item) {
  const { asset } = item, cut = item.cut && asset.cut, fix = cut ? 'none' : item.fix;
  const mask=!cut && item.sample!=null && item.edge==='none' && item.fix==='none' && item.mask;
  const key = `${mask||''}-${item.ratio || 0}-${cut ? 'cut' : 'photo'}-${item.edge}-${fix}-${fix === 'tape' ? item.accent : objectImages['pin-peg'] && objectImages['pin-nickel'] && objectImages['pin-thumbtack'] ? 1 : 0}`;
  if(item.print&&item.ratio&&!cut&&fix==='none'&&item.edge==='none'){
    const code=key+item.print+item.year;
    return asset.sprites[code] || (asset.sprites[code]=pinPrint(item));
  }
  if (asset.sprites[key]) return asset.sprites[key];
  if(mask==='news')return asset.sprites[key]=newsPortrait(asset.src);
  if(mask==='kris')return asset.sprites[key]=luckPortrait(asset.src);
  const k = photoUnit(asset,item.ratio);
  let src = cut ? asset.cut.canvas : asset.src;
  if (item.ratio && !cut && item.edge==='none' && fix==='none') {
    const w=k*BOARD_UNIT,h=w/item.ratio,z=BOARD_UNIT/item.ratio;
    if(!mask) return {canvas:src,rect:[(src.width-w)*(item.sample===41 ? .83 : item.sample===69 ? .04 : .5),(src.height-h)/2,w,h],w:BOARD_UNIT,h:z,cw:BOARD_UNIT,ch:z};
    return asset.sprites[key]={canvas:sampleSilhouette(src,mask),w:BOARD_UNIT,h:BOARD_UNIT,cw:BOARD_UNIT,ch:BOARD_UNIT};
  }
  if (item.ratio && !cut) {
    const w=k*BOARD_UNIT, h=w/item.ratio, crop=makeCanvas(w,h);
    crop.getContext('2d').drawImage(src,(src.width-w)/2,(src.height-h)/2,w,h,0,0,crop.width,crop.height);
    src=crop;
  }
  const sw=src.width, sh=src.height;
  let canvas = src, cw = sw, ch = sh;
  if (!cut || item.edge !== 'none') {
    const b = { none: 0, white: 11, polaroid: 15, torn: 6, stamp: 15, film: 27 }[item.edge] * k * (cut ? 0.65 : 1);
    const foot = !cut && item.edge === 'polaroid' ? 46 * k : 0;
    const pad = Math.ceil(b + (fix === 'none' ? 18 : fix === 'tape' ? 34 : 84) * k);
    canvas = makeCanvas(sw + pad * 2, sh + pad * 2 + foot); cw = sw + b * 2; ch = sh + b * 2 + foot;
    const ctx = canvas.getContext('2d'), paper = makeCanvas(canvas.width, canvas.height), p = paper.getContext('2d');
    p.fillStyle = '#fbf9f6';
    if (cut) {
      const sil = makeCanvas(sw, sh), sx = sil.getContext('2d');
      sx.drawImage(src, 0, 0);
      const d = sx.getImageData(0, 0, sw, sh), q = d.data; // solid silhouette, so soft edges don't leave a halo
      for (let i = 0; i < q.length; i += 4) { q[i] = 251; q[i + 1] = 249; q[i + 2] = 246; q[i + 3] = q[i + 3] > 128 ? 255 : 0; }
      sx.putImageData(d, 0, 0);
      for (let i = 0; i < 40; i++) p.drawImage(sil, pad + Math.cos(i * Math.PI / 20) * b, pad + Math.sin(i * Math.PI / 20) * b);
      p.drawImage(sil, pad, pad); p.drawImage(src, pad, pad);
    } else if (item.edge === 'torn') {
      const rnd = boardRng(item.seed);
      tornPath(p, pad - b, pad - b, sw + b * 2, sh + b * 2, 5 * k, 9 * k, rnd, 'trbl'); p.fill(); p.save();
      tornPath(p, pad + 5 * k, pad + 5 * k, sw - 10 * k, sh - 10 * k, 4 * k, 7 * k, rnd, 'trbl'); p.clip();
      p.drawImage(src, pad, pad); p.restore();
    } else {
      const x = pad - b, y = pad - b, w = sw + b * 2, h = sh + b * 2 + foot;
      if (item.edge === 'film') p.fillStyle = '#191816';
      p.fillRect(x, y, w, h);
      if (item.edge === 'film') { // sprocket holes along both long sides
        p.globalCompositeOperation = 'destination-out';
        const wide = w >= h, n = Math.round((wide ? w : h) / (24 * k)), a = 12 * k, c = 9 * k;
        for (let i = 0; i < n; i++) for (const far of [0, 1]) {
          const along = (wide ? w : h) * (i + 0.5) / n - a / 2, across = far ? (wide ? h : w) - 9 * k - c : 9 * k;
          p.beginPath(); p.roundRect(wide ? x + along : x + across, wide ? y + across : y + along, wide ? a : c, wide ? c : a, 2.5 * k); p.fill();
        }
        p.globalCompositeOperation = 'source-over';
      } else if (item.edge === 'stamp') { // punched perforations
        p.globalCompositeOperation = 'destination-out';
        const hole = (hx, hy) => { p.beginPath(); p.arc(hx, hy, 5.5 * k, 0, 7); p.fill(); };
        const nx = Math.round(w / (17 * k)), ny = Math.round(h / (17 * k));
        for (let i = 0; i <= nx; i++) { hole(x + w * i / nx, y); hole(x + w * i / nx, y + h); }
        for (let i = 0; i <= ny; i++) { hole(x, y + h * i / ny); hole(x + w, y + h * i / ny); }
        p.globalCompositeOperation = 'source-over';
      }
      p.drawImage(src, pad, pad);
    }
    setSoftShadow(ctx, k); ctx.drawImage(paper, 0, 0); clearShadow(ctx);
    const cx = canvas.width / 2, top = pad - b;
    if (fix === 'tape') {
      const rnd = boardRng(item.seed + 3), tw = 120 * k, th = 34 * k;
      ctx.save(); ctx.translate(cx, top + 3 * k); ctx.rotate((rnd() - 0.5) * 0.16); ctx.globalAlpha = 0.86; ctx.fillStyle = item.accent;
      tornPath(ctx, -tw / 2, -th / 2, tw, th, 3 * k, 5 * k, rnd, 'rl'); ctx.fill(); ctx.clip();
      ctx.globalAlpha = 0.22; ctx.fillStyle = '#fff';
      for (let i = -6; i < 7; i++) ctx.fillRect(i * 11 * k, -th, 4 * k, th * 2);
      ctx.restore();
    } else if (fix === 'peg') {
      const img=objectImages['pin-peg'];
      if(img) {
        ctx.save(); ctx.translate(cx,top-12*k);ctx.rotate(1.2);
        ctx.drawImage(img,-67*k,-35*k,134*k,70*k);ctx.restore();
      }
    } else if (fix !== 'none') {
      const img = objectImages[fix === 'pin' ? 'pin-thumbtack' : 'pin-nickel'];
      if (img) {
        const iw = (fix === 'pin' ? 50 : 96) * k, ih = iw * img.height / img.width;
        ctx.save(); ctx.shadowColor = 'rgba(30,28,25,0.42)'; ctx.shadowBlur = 8 * k; ctx.shadowOffsetX = 2 * k; ctx.shadowOffsetY = 6 * k;
        if (fix === 'pin') ctx.drawImage(img, cx - iw * 0.04, top + 22 * k - ih, iw, ih); else ctx.drawImage(img, cx - iw / 2, top + 24 * k - ih, iw, ih);
        ctx.restore();
      }
    }
  }
  const keys = Object.keys(asset.sprites);
  if (keys.length > 3) delete asset.sprites[keys[0]]; // large canvases: keep only recent looks
  return (asset.sprites[key] = { canvas, w: canvas.width / k, h: canvas.height / k, cw: cw / k, ch: ch / k });
}

const PAPER_STAR='M2 40L39 36L51 3L62 37L99 44L70 62L80 98L49 75L16 92L28 59Z';
const stickerSprites = new Map();
function stickerSprite(item) {
  if(item.custom){
    const canvas=item.custom.src, k=Math.max(canvas.width,canvas.height)/200;
    return {canvas,w:canvas.width/k,h:canvas.height/k,cw:canvas.width/k,ch:canvas.height/k};
  }
  const key = item.kind + (item.color || '');
  if (stickerSprites.has(key)) return stickerSprites.get(key);
  const unit = OBJECTS[item.kind];
  let sprite;
  if (unit) {
    const img = objectImages[item.kind]; if (!img) return { canvas: makeCanvas(1, 1), w: unit, h: unit, cw: unit, ch: unit };
    const k = img.width / unit, m = 14 * k, canvas = makeCanvas(img.width + m * 2, img.height + m * 2), c = canvas.getContext('2d');
    setSoftShadow(c, k * 0.8); c.drawImage(img, m, m);
    sprite = { canvas, w: canvas.width / k, h: canvas.height / k, cw: unit, ch: img.height / k };
  } else {
    const canvas = makeCanvas(480, 480), c = canvas.getContext('2d');
    c.scale(4.4, 4.4); c.translate(4.5, 4.5); c.lineJoin = c.lineCap = 'round'; c.strokeStyle = item.color; c.lineWidth = 3.8;
    if(item.kind==='paper-star') {
      c.fillStyle=item.color;
      c.fill(new Path2D(PAPER_STAR));
      c.globalCompositeOperation='source-atop';c.fillStyle=c.createPattern(paperGrain,'repeat');c.fillRect(0,0,100,100);
    } else c.stroke(new Path2D(inkPath(PEN_MARKS[item.kind])));
    sprite = { canvas, w: STICKER_UNIT, h: STICKER_UNIT, cw: STICKER_UNIT * 0.92, ch: STICKER_UNIT * 0.92 };
  }
  if (stickerSprites.size > 80) stickerSprites.clear();
  stickerSprites.set(key, sprite);
  return sprite;
}

// Embossed lettering with a tinted rim. Re-measure after edits or font swaps.
function glossLabel(item) {
  const lines=(item.text||' ').split('\n');
  const font=px=>item.font==='serif'
    ? 'italic bold '+px+'px "Times New Roman", "Songti SC", serif'
    : BOARD_FONTS[item.font](px);
  boardMeasure.font=font(200);
  const width=Math.max(80,...lines.map(line=>boardMeasure.measureText(line).width));
  const F=Math.max(1,Math.min(250,460000/width,2500/lines.length));
  const canvas=makeCanvas((width/200+.55)*F,(lines.length*1.1+.48)*F);
  const p=canvas.getContext('2d'),x=canvas.width/2;
  p.font=font(F);p.textAlign='center';p.textBaseline='middle';p.lineJoin='round';
  lines.forEach((s,i)=>{
    const y=(i*1.1+.77)*F;
    p.save();
    p.strokeStyle=item.paper;p.lineWidth=.065*F;
    p.shadowColor='rgba(62,12,59,.55)';p.shadowOffsetY=.046*F;p.shadowBlur=.055*F;
    p.strokeText(s,x,y+.032*F);
    p.restore();
    p.strokeStyle=item.paper;p.lineWidth=.054*F;p.strokeText(s,x,y);
    p.strokeStyle='#fffcec';p.lineWidth=.018*F;p.strokeText(s,x,y-.006*F);
    const g=p.createLinearGradient(0,y-.44*F,0,y+.32*F);
    g.addColorStop(0,'#ffffff');g.addColorStop(.45,item.color);
    g.addColorStop(.53,'#fff8fa');g.addColorStop(1,item.color);
    p.fillStyle=g;p.fillText(s,x,y);
  });
  const w=canvas.width*100/F,h=canvas.height*100/F;
  return {canvas,w,h,cw:w-28,ch:h-24};
}

// Preserve full-width glyphs when the condensed English sample is replaced.
const hasWideType=text=>/[\u3000-\u9fff\uac00-\ud7af\uff00-\uffef]/.test(text);
function paintWideCaption(ctx,item,w,h){
  const font=px=>item.font==='serif'?'600 '+px+'px "Songti SC","Noto Serif SC",serif':BOARD_FONTS[item.font](px);
  ctx.font=font(100);ctx.fillStyle=item.color;ctx.textBaseline='middle';ctx.textAlign='center';
  const lines=item.text.split('\n').flatMap(line=>{
    const chars=Array.from(line);
    const count=Math.max(1,Math.ceil(ctx.measureText(line).width/(100*Math.max(6,Math.round(w/h*5)))));
    const span=Math.max(1,Math.ceil(chars.length/count));
    return Array.from({length:Math.ceil(chars.length/span)||1},(_,i)=>chars.slice(i*span,i*span+span).join(''));
  });
  const widest=Math.max(1,...lines.map(line=>ctx.measureText(line).width/100));
  const px=Math.min(w*.85/widest,h*.27,h*.78/(1+(lines.length-1)*1.23));
  ctx.font=font(px);
  lines.forEach((line,i)=>ctx.fillText(line,w/2,h/2+(i-(lines.length-1)/2)*px*1.23));
}

// A fixed rectangular type tile. Refit the words within the tile when edited.
function posterLabel(item) {
  const ratio=item.ratio || 1, w=720,h=Math.round(w/ratio);
  const canvas=makeCanvas(w,h),p=canvas.getContext('2d');
  const rows=(item.text||' ').split('\n'),serif=item.font==='serif';
  const font=px=>serif ? 'bold '+px+'px "Times New Roman", "Songti SC", serif' :
    item.font==='sans' ? '900 '+px+'px "Arial Black", "Helvetica Neue", Arial, sans-serif' : BOARD_FONTS[item.font](px);
  p.fillStyle=item.paper;p.fillRect(0,0,w,h);
  if(hasWideType(item.text)){
    paintWideCaption(p,item,w,h);
    return {canvas,w:400,h:400/ratio,cw:400,ch:400/ratio};
  }
  p.fillStyle=item.color;p.font=font(150);p.textBaseline='alphabetic';
  const width=Math.max(...rows.map(s=>p.measureText(s).width),1)/150;
  const stack=rows.length>1,leading=serif ? .96:1.02;
  // A single line uses condensed caps, longer affirmations sit flush left.
  const px=Math.min(h*(stack ? .77:.32)/((rows.length-1)*leading+.83),w*(stack ? .78:item.editorial?.91:2.02)/width);
  const squeeze=Math.min(1,w*(stack ? .78:.88)/(width*px));
  p.font=font(px);
  p.scale(squeeze,1);
  const left=(w/squeeze-width*px)/2,base=h/2+px*(.335-leading*(rows.length-1)/2);
  p.strokeStyle=item.color;p.lineWidth=px*.025;p.lineJoin='round';
  rows.forEach((row,i)=>{
    if(item.font==='sans')p.strokeText(row,left,base+i*px*leading);
    p.fillText(row,left,base+i*px*leading);
  });
  return {canvas,w:400,h:400/ratio,cw:400,ch:400/ratio};
}

// Store the facsimile writing separately from the paper. Editing always keeps the stock.
const noteCopy = {
  cn:'我许的愿\n正在变成\n随手就能\n拍到的日常\n\n2027 ♡',
  en:"MY WISH LIST\nIS TURNING\nINTO MY\nCAMERA ROLL\n\n2027 ♡"
};
const noteInk={};
const inkReady=Promise.all(Object.keys(noteCopy).map(lang=>new Promise(resolve=>{
  const img=new Image();
  img.onload=()=>{noteInk[lang]=img;resolve()};img.onerror=resolve;
  img.src = `assets/wish-${lang}.webp`;
})));
const noteStock={
  cotton:[1.21,.5,.5,.76,.80,.17],
  rag:[.68,.49,.51,.68,.55,.12],
  kraft:[.85,.42,.64,.62,.41,.102],
  ticket:[.74,.50,.5,.68,.57,.12]
};
function journalNote(item) {
  const [aspect,cx,cy,mw,mh,cap]=noteStock[item.stock],w=900,h=Math.round(w*aspect),m=40;
  const canvas=makeCanvas(w+2*m,h+2*m),p=canvas.getContext('2d');
  const paper=objectImages['jot-'+item.stock];
  p.translate(m,m);setSoftShadow(p,1.9);
  if(paper)p.drawImage(paper,0,0,w,h);else{p.fillStyle=item.paper;p.fillRect(0,0,w,h)}
  clearShadow(p);
  if(item.paper!=='#ffffff'){
    p.save();p.globalCompositeOperation='source-atop';p.globalAlpha=.42;
    p.fillStyle=item.paper;p.fillRect(0,0,w,h);p.restore();
  }
  // Match the original ink a line at a time, including on edits to the other lines.
  const lines=(item.text||' ').split('\n'),pen=item.font==='hand';
  p.translate(w*cx,h*cy);
  const master=pen && item.stock==='cotton' && item.color==='#172989' && lines.length===6 && !lines[4] &&
    Object.keys(noteCopy).find(k=>noteInk[k]&&noteCopy[k].split('\n').some((s,i)=>s && s===lines[i]));
  const preset=master?noteCopy[master].split('\n'):[];
  const bounds=master==='cn'?[0,.217,.405,.593,.807,.808,1]:[0,.199,.385,.58,.779,.784,1];
  const scan=noteInk[master],sw=scan?Math.min(mw*w,mh*h*scan.width/scan.height):0,sh=scan?sw*scan.height/scan.width:0;
  const font=px=>pen && hasWideType(item.text)?'400 '+px+'px JournalPen,"Kaiti SC",KaiTi,STKaiti,Yozai,"Songti SC",serif':BOARD_FONTS[item.font](px);
  p.font=font(100);
  const width=Math.max(1,...lines.map(s=>p.measureText(s).width/100));
  const common=Math.min(cap*w,mw*w/width,mh*h/(lines.length*1.17));
  p.fillStyle=p.strokeStyle=item.color;
  p.textAlign='center';p.textBaseline='middle';p.lineJoin='round';
  const rnd=boardRng(item.seed);
  lines.forEach((s,i)=>{
    if(!s)return;
    if(scan && preset[i]===s){
      const y=scan.height*bounds[i],band=scan.height*bounds[i+1]-y;
      p.save();p.globalCompositeOperation='multiply';
      p.drawImage(scan,0,y,scan.width,band,-sw/2,sh*(bounds[i]-.5),sw,band*sh/scan.height);
      p.restore();return;
    }
    p.save();p.font=font(100);
    const px=scan?Math.min(sh*.146,sw*100/Math.max(1,p.measureText(s).width)):common;
    p.font=font(px);p.lineWidth=px*(hasWideType(s)?.016:.029);
    const y=scan?sh*((bounds[i]+bounds[i+1])/2-.5):px*1.17*(i-(lines.length-1)/2);
    if(scan && i<4){p.textAlign='left';p.translate(-sw*.465,y)}else p.translate(0,y);
    if(pen)p.rotate((rnd()-.5)*.062);
    p.fillText(s,0,0,scan?sw*.945:mw*w);if(pen)p.strokeText(s,0,0,scan?sw*.945:mw*w);p.restore();
  });
  return {canvas,w:canvas.width*400/w,h:canvas.height*400/w,cw:400,ch:400*aspect};
}

// The original die cut is the initial print. Every label owns its copy, ink and paper.
const wordArt={
  'jot-whatif':['What if\nit all\nworks\nout?', 'serif','#20170f','#d0ae80','scrap'],
  'jot-sign':['YES TO\nNEW\nADVENTURES','sans','#1b1714','#eee2cf','scrap'],
  'jot-burst':["OH WAIT!\nIT’S HAPPENING!",'hand','#1d338c','#f5f1e6','scrap'],
  'fortune-year':['2027','sans','#3f4250','#e4e6ea','gloss'],
  'zine-date':['2027','sans','#193c37','#ffe8c4','press'],
  'scrap-love-type':['I love\nyou','serif','#2a2420','#b0c9b9','press'],
  'fortune-magnet':['MONEY\nMAGNET','serif','#92252b','#f5b5c0','oval'],
  'fortune-fortune':['PROSPERITY','serif','#353421','#d6c9a4','scrap'],
  'offer-letter':['OFFER','serif','#181614','#efe3e0','scrap']
};
function labelData(kind){
  if(!wordArt[kind])return {};
  const [text,font,color,paper,style]=wordArt[kind];
  return {type:'text',kind,text,font,color,paper,style,seed:102};
}
function cutLabel(it){
  const {kind,text,color,paper,font,style}=it, defaults=labelData(kind);
  if(['text','font','color','paper'].every(k=>it[k]===defaults[k]))return stickerSprite(it);
  const unit=OBJECTS[kind];
  if(style!=='scrap'){
    const s=textSprite({...it,kind:null});
    const k=unit/s.cw;
    return {...s,w:s.w*k,h:s.h*k,cw:unit,ch:s.ch*k};
  }
  const sign=kind==='jot-sign',burst=kind==='jot-burst',bill=kind==='fortune-fortune',letter=kind==='offer-letter',cut=kind==='jot-whatif';
  const img=objectImages[kind],h=img?Math.round(800*img.height/img.width):800;
  const canvas=makeCanvas(880,h+80),p=canvas.getContext('2d');
  p.translate(40,40);p.lineJoin='round';p.lineCap='round';
  if(!cut && img)p.drawImage(img,0,0,800,h);
  p.fillStyle=paper;
  if(sign)p.fillRect(59,.111*h,682,h*.59);
  if(letter)p.fillRect(88,h*.225,624,h*.282);
  if(bill)p.fillRect(77,h*.329,646,h*.324);
  if(burst){
    p.clearRect(0,0,800,h);
    p.beginPath();
    for(let i=0;i<32;i++){
      const a=i*Math.PI/16,k=i%2?.79:.94+.04*Math.cos(i*2);
      const x=i===12?39:400+390*k*Math.cos(a), y=i===12?h*.974:h*(.48+.469*k*Math.sin(a));
      if(!i)p.moveTo(x,y);else p.lineTo(x,y);
    }
    p.closePath();p.fill();p.strokeStyle=paper;p.lineWidth=24;p.stroke();p.strokeStyle=color;p.lineWidth=8;p.stroke();
  }
  const lines=(text||' ').split('\n'),aw=cut?664:sign?650:burst?525:606;
  const ah=h*(cut?.845:sign?.552:burst?.47:bill?.273:.237);
  const face=px=>font==='serif'?'900 '+px+'px Georgia,"Songti SC",serif':BOARD_FONTS[font](px);
  p.font=face(120);
  const width=Math.max(...lines.map(t=>p.measureText(t).width),1)/120;
  const leading=cut?.96:1.09;
  const px=Math.min(ah/(lines.length*leading),aw*(sign?1.65:1.13)/width);
  p.translate(400,h*(sign?.405:letter?.365:burst?.47:.5));
  if(burst)p.rotate(-.105);
  p.textAlign='center';p.textBaseline='middle';p.font=face(px);
  const print=(back)=>{
    p.strokeStyle=back?paper:color;p.fillStyle=color;
    p.lineWidth=px*(back?.34:cut?.055:.019);
    lines.forEach((t,i)=>{
      const y=px*leading*(i-(lines.length-1)/2)+px*.045;
      p.strokeText(t,0,y,aw);if(!back)p.fillText(t,0,y,aw)
    });
  };
  if(cut)print(true);
  print(false);
  p.globalCompositeOperation='source-atop';p.fillStyle=p.createPattern(paperGrain,'repeat');p.fillRect(-600,-h,1200,h*2);
  return {canvas,w:unit*1.1,h:unit*(h+80)/800,cw:unit,ch:unit*h/800};
}

const textSprites = new Map();
function textSprite(item) {
  const key = JSON.stringify([item.text, item.style, item.font, item.color, item.paper, item.seed,item.limit,item.heightLimit,item.ratio,item.condensed,item.headline,item.stock,item.kind,item.yearTiles,item.editorial,item.ticker,item.memo,item.year]);
  if (textSprites.has(key)) return textSprites.get(key);
  const sprite = item.memo && item.style==='card'?pinNote(item) : wordArt[item.kind] && wordArt[item.kind][4]===item.style ? cutLabel(item) : item.stock && item.style==='scrap' ? journalNote(item) : item.headline && item.font==='serif' && item.style==='plain' && !item.text.includes('\n') && item.text.length<=8 ? masthead(item) : item.style==='poster' ? posterLabel(item) : item.style==='gloss' ? glossLabel(item) : item.style==='lab' ? labLabel(item) : item.style==='oval' ? ovalLabel(item) : item.style==='press' ? pressLabel(item) : drawTextBlock(item);
  if(item.condensed && !hasWideType(item.text) && item.font==='sans' && item.style==='plain'){sprite.cw*=.73;sprite.w*=.73;}
  if(item.limit && (sprite.cw>item.limit || (item.heightLimit && sprite.ch>item.heightLimit))) {
    const k=Math.min(item.limit/sprite.cw,(item.heightLimit||Infinity)/sprite.ch);
    for(const dim of ['w','h','cw','ch'])sprite[dim]*=k;
  }
  if (textSprites.size > 150) textSprites.clear();
  textSprites.set(key, sprite);
  return sprite;
}

const boardMeasure = makeCanvas(1, 1).getContext('2d');
function drawTextBlock(item) {
  const lines = (item.text || ' ').split('\n');
  const widest = px => { boardMeasure.font = BOARD_FONTS[item.font](px); return Math.max(px * 0.4, ...lines.map(l => boardMeasure.measureText(l).width)); };
  const F = BOARD_FONT_PX * Math.min(1, 2600 / widest(BOARD_FONT_PX));
  const tw = widest(F), th = lines.length * F * 1.12;
  const [px, py] = { plain: [0.2, 0.15], scrap: [.47,.42], tape: [0.75, 0.22], card: [0.7, 0.55], receipt: [0.6, 0.6] }[item.style].map(v => v * F);
  const m = item.style === 'plain' ? 0 : F * 0.28; // room for the shadow and torn ends
  const c = makeCanvas(tw + (px + m) * 2, th + (py + m) * 2), ctx = c.getContext('2d');
  if (item.style !== 'plain') {
    const rnd = boardRng(item.seed);
    setSoftShadow(ctx, F / 75); ctx.fillStyle = item.paper;
    if (item.style === 'receipt') { // torn off the roll along a saw-toothed edge
      const w = c.width - m * 2, h = c.height - m * 2, n = Math.round(w / (F * 0.13)), t = F * 0.07;
      ctx.beginPath(); ctx.moveTo(m, m);
      for (let i = 0; i < n; i++) { ctx.lineTo(m + w * (i + 0.5) / n, m + t); ctx.lineTo(m + w * (i + 1) / n, m); }
      ctx.lineTo(m + w, m + h);
      for (let i = n; i > 0; i--) { ctx.lineTo(m + w * (i - 0.5) / n, m + h - t); ctx.lineTo(m + w * (i - 1) / n, m + h); }
      ctx.closePath();
    } else tornPath(ctx, m, m, c.width - m * 2, c.height - m * 2, F * 0.07, F * 0.14, rnd, item.style === 'tape' ? 'rl' : item.style==='scrap' ? 'trbl' : '');
    ctx.fill();
    clearShadow(ctx);
    if (item.style==='scrap') {
      ctx.save();ctx.clip();ctx.scale(.45,.45);
      ctx.fillStyle=ctx.createPattern(paperGrain,'repeat');ctx.globalAlpha=.98;
      for(let n=0;n<3;n++){ctx.fillRect(0,0,c.width*3,c.height*3);ctx.translate(-47,-29);}
      ctx.restore();
    }
    if (item.style === 'tape') { // paper fibres
      ctx.save(); ctx.globalCompositeOperation = 'source-atop'; ctx.lineWidth = Math.max(1, F * 0.012);
      for (let i = 0; i < 70; i++) {
        const x = rnd() * c.width, y = m + rnd() * (c.height - m * 2);
        ctx.strokeStyle = i % 2 ? 'rgba(255,255,255,0.22)' : 'rgba(87,70,50,0.07)';
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + F * (0.3 + rnd()), y + (rnd() - 0.5) * F * 0.06); ctx.stroke();
      }
      ctx.restore();
    }
  }
  ctx.font = BOARD_FONTS[item.font](F); ctx.fillStyle = item.color; ctx.textBaseline = 'middle';
  ctx.textAlign = item.style === 'card' ? 'left' : 'center';
  const x = item.style === 'card' ? m + px : c.width / 2;
  const bold=item.condensed && !hasWideType(item.text) && item.font==='sans' && item.style==='plain';
  if(bold){if(item.color==='#fff499'){ctx.shadowColor='#15132d';ctx.shadowOffsetX=F*.036;ctx.shadowOffsetY=F*.038;ctx.shadowBlur=F*.018;}ctx.strokeStyle=item.color;ctx.lineWidth=.067*F;ctx.lineJoin='round';}
  const pen=item.font==='hand' && item.style!=='receipt';
  if(pen) {
    ctx.strokeStyle=item.color;ctx.lineJoin='round';ctx.lineWidth=F*(item.style==='plain' ? .039 : .024);
    if(item.style==='plain' && item.color==='#f9e798'){ctx.shadowBlur=.065*F;ctx.shadowColor='#1d1c1459';ctx.shadowOffsetY=F*.035;}
  }
  lines.forEach((l,i)=>{
    const y=m+py+F*1.12*(i+.53);
    if(pen||bold)ctx.strokeText(l,x,y);
    ctx.fillText(l,x,y);
  });
  return { canvas: c, w: c.width * 100 / F, h: c.height * 100 / F, cw: (c.width - m * 2) * 100 / F, ch: (c.height - m * 2) * 100 / F };
}

const boardSprite = item => item.type === 'photo' ? photoSprite(item) : item.type === 'sticker' ? stickerSprite(item) : textSprite(item);

const paperGrain = (() => { // faint tooth so the board reads as matte paper
  const c = makeCanvas(220, 220), x = c.getContext('2d'), d = x.createImageData(220, 220), r = boardRng(7);
  for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 40; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 16; }
  x.putImageData(d, 0, 0); return c;
})();

const SCENES = ['meadow', 'hill', 'street', 'pool', 'kraft', 'bliss', 'cork'], sceneImages = {};
const scenesReady = Promise.all(SCENES.map(name => new Promise(done => {
  const img = new Image(); img.onload = () => { sceneImages[name] = img; done(); }; img.onerror = done; img.src = `assets/bg-${name}.webp`;
})));

function paintBackground(ctx, bg, W, H) {
  ctx.fillStyle = bg.color; ctx.fillRect(0, 0, W, H);
  const dark = getTextColor(bg.color) !== '#1c1917', ink = dark ? 'rgba(255,255,255,0.24)' : 'rgba(30,28,25,0.17)';
  if (bg.pattern === 'wash') {
    const [h, s, l] = hexToHsl(bg.color), g = ctx.createLinearGradient(0, 0, W * 0.4, H);
    g.addColorStop(0, bg.color); g.addColorStop(1, `hsl(${h + 32} ${Math.min(s, 0.45) * 100}% ${Math.min(92, l * 100 + 9)}%)`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  } else if (bg.pattern === 'dots') {
    ctx.fillStyle = ink;
    for (let y = 25; y < H; y += 50) for (let x = 25; x < W; x += 50) { ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fill(); }
  } else if (bg.pattern === 'grid') {
    ctx.strokeStyle = ink; ctx.lineWidth = 1.2; ctx.beginPath();
    for (let x = 50; x < W; x += 50) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
    for (let y = 50; y < H; y += 50) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
    ctx.stroke();
  } else if ((bg.pattern==='upload' && bg.custom) || sceneImages[bg.pattern]) {
    const img = bg.pattern==='upload' ? bg.custom : sceneImages[bg.pattern], k = Math.max(W / img.width, H / img.height);
    if(bg.pattern==='bliss'){
      const offset=H*(W>H ? .43 : H>W*1.8 ? .33 : .59);ctx.drawImage(img,0,-offset,W,H+offset);
    } else ctx.drawImage(img, (W - img.width * k) / 2, (H - img.height * k) / 2, img.width * k, img.height * k);

  }
  ctx.fillStyle = ctx.createPattern(paperGrain, 'repeat'); ctx.fillRect(0, 0, W, H);
}

// Used for both the screen and the export, so what you see is what you save.
// motion(id) → { grow, lift, alpha } is only passed on screen.
function renderBoard(ctx, { items, bg, size }, scale, motion) {
  const [W, H] = BOARD_SIZES[size];
  ctx.setTransform(scale, 0, 0, scale, 0, 0); ctx.imageSmoothingQuality = 'high';
  paintBackground(ctx, bg, W, H);
  for (const it of items) {
    const s = boardSprite(it), m = motion?.(it.id), z = it.scale * (m ? m.grow : 1), w = s.w * z, h = s.h * z;
    ctx.save(); ctx.translate(it.x, it.y); ctx.rotate(it.rot);
    if (m) { ctx.globalAlpha = m.alpha; if (m.lift) { ctx.shadowColor = `rgba(30,28,25,${0.34 * m.lift})`; ctx.shadowBlur = 34 * m.lift * scale; ctx.shadowOffsetY = 20 * m.lift * scale; } }
    ctx.drawImage(s.canvas, ...(s.rect || []), -w / 2, -h / 2, w, h);
    if(size==='phone' && it.anchor?.[7]?.[1]<270 && it.type==='photo' && it.edge==='none' && !it.cut){
      const shadow=ctx.createLinearGradient(0,-h/2,0,h/2);
      shadow.addColorStop(0,'#10172522');shadow.addColorStop(.54,'#10172550');shadow.addColorStop(1,'#10172500');ctx.fillStyle=shadow;ctx.fillRect(-w/2,-h/2,w,h);
    }
    if(it.exposure && it.edge==='none' && !it.cut && it.fix==='none'){
      ctx.fillStyle='#ef9c44';ctx.font='bold 13px monospace';ctx.textBaseline='middle';
      ctx.fillText('▶ '+String(it.exposure).padStart(2,'0')+' A',-w/2,-h/2-15);
      if(w>215)ctx.fillText('CD  400',w/2-65,-h/2-15);
    }
    ctx.restore();
  }
}

// Topmost item under a board point. Transparent parts of a cut-out let the click through.
const probe = makeCanvas(1, 1).getContext('2d', { willReadFrequently: true });
function hitBoard(items, x, y, slack) {
  for (let i = items.length - 1; i >= 0; i--) {
    const it = items[i], s = boardSprite(it), c = Math.cos(-it.rot), n = Math.sin(-it.rot);
    const dx = x - it.x, dy = y - it.y;
    const lx = dx * c - dy * n, ly = dx * n + dy * c, w = s.w * it.scale, h = s.h * it.scale;
    if (Math.abs(lx) > s.cw * it.scale / 2 + slack || Math.abs(ly) > s.ch * it.scale / 2 + slack) continue;
    if ((it.type === 'photo' && it.cut && it.asset.cut) || (it.mask && it.sample!=null) || it.type==='sticker' || it.style==='oval' || it.style==='press' || (it.stock && it.style==='scrap')) {
      const k = s.canvas.width / w, r = Math.max(1, slack * k);
      probe.clearRect(0, 0, 1, 1);
      probe.drawImage(s.canvas, (lx + w / 2) * k - r, (ly + h / 2) * k - r, r * 2, r * 2, 0, 0, 1, 1);
      if (probe.getImageData(0, 0, 1, 1).data[3] < 20) continue;
    }
    return it;
  }
  return null;
}

async function readBoardPhoto(file, maxSide, palette=true) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    await new Promise((ok, no) => { img.onload = ok; img.onerror = no; img.src = url; }); // decode() can stall while the tab is in the background
    const k = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
    const src = makeCanvas(img.naturalWidth * k, img.naturalHeight * k);
    const ctx = src.getContext('2d', { willReadFrequently: true });
    ctx.imageSmoothingQuality = 'high'; ctx.drawImage(img, 0, 0, src.width, src.height);
    let colors = [];
    if(palette)try { // most present colours first, near-greys last
      const p = await Vibrant.from(url).getPalette();
      colors = Object.values(p).filter(Boolean).map(c => ({ hex: c.hex, n: c.population * (0.12 + hexToHsl(c.hex)[1]) })).sort((a, b) => b.n - a.n).map(c => c.hex);
    } catch (e) {}
    return { asset: { src, cut: null, sprites: {} }, colors };
  } finally { URL.revokeObjectURL(url); }
}

// Individual images stay editable even though the demo rolls ship as compact contact prints.
const rolls=[['contact',3,0],['roll-daily',4,9],['roll-away',4,25],['roll-studio',3,41],['offer-kris',1,50],['roll-cash',3,51],['roll-lucky',3,60],['bg-offer',1,69],['roll-july',3,70],['riviera',1,79],['roll-booth',2,80]];
const samples=Array.from({length:rolls.reduce((n,[,grid])=>n+grid*grid,0)},()=>({src:makeCanvas(1,1),sprites:{},cut:null}));
const contactReady=Promise.all(rolls.map(([name,count,start])=>new Promise(done=>{
  const img=new Image();
  img.onload=()=>{
    const w=img.width/count,h=img.height/count;
    for(let i=0;i<count*count;i++) {
      const src=makeCanvas(w-8,h-8);
      src.getContext('2d').drawImage(img,i%count*w+4,Math.floor(i/count)*h+4,w-8,h-8,0,0,src.width,src.height);
      Object.assign(samples[start+i],{src,sprites:{},mini:null});
    }
    done();
  };
  img.onerror=done;
  img.src = `assets/${name}.webp`;
})));
const stockReady = Promise.all([contactReady, objectsReady, scenesReady, inkReady]);

// Marker alphabets use a deliberately loose baseline, not a system font.
const paintedCaps = {
  '0':'M31 5C8 0 0 73 25 74C50 77 60 0 29 5',
  '1':'M13 19L32 5L28 75',
  '2':'M8 22C19 -7 57 1 42 30Q36 40 8 71L48 70',
  '3':'M8 11Q43 -3 43 11Q42 24 21 35C59 24 56 79 9 72',
  '4':'M27 6Q18 24 5 47L48 46M39 28L40 74',
  '5':'M44 5Q24 5 14 7L10 35C46 18 65 74 10 73',
  '6':'M42 6C10 9 -9 74 27 74C55 74 53 21 12 43',
  '7':'M6 7L50 5Q24 51 18 74M18 38L42 36',
  '8':'M28 5C-1 5 7 28 26 36C56 51 51 77 23 73C-4 70 5 47 26 36C44 28 53 4 28 5',
  '9':'M46 26C47 -4 9 0 9 22C10 43 40 43 46 26Q47 58 17 74',
  V:'M4 9Q13 46 26 75L51 4', I:'M25 7Q24 47 28 73',
  S:'M45 14C38 -4 5 4 8 21C9 37 49 40 47 56C45 76 17 79 6 65',
  O:'M27 5C-1 5 -3 74 29 74C54 74 55 3 26 5',
  N:'M7 73L6 7Q19 27 46 74L45 5',
  B:'M9 7L9 73M8 8C52 -8 58 28 10 37C58 26 64 74 11 73',
  A:'M4 75Q16 25 29 5Q38 33 51 73M10 49L44 47',
  R:'M10 5L9 73M10 7C54 -6 60 36 11 39Q26 55 49 76',
  D:'M9 6L10 73M10 6C57 4 66 70 11 73'
};
function writeCaps(ctx,line,x,y,width,h) {
  const gap = ch => ch === 'I' ? 35 : 66, total = [...line].reduce((s,ch)=>s+gap(ch),0);
  ctx.save();ctx.translate(x-width/2,y-h/2);ctx.scale(width/total,h/80);
  ctx.lineCap=ctx.lineJoin='round';ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=12.1;
  [...line].forEach((ch,i)=>{
    ctx.save();ctx.translate(gap(ch)/2,i%2?-1:1);
    ctx.rotate([-.052,.042,-.03,.07,-.04,.01][i%6]);ctx.translate(-26,0);
    ctx.stroke(new Path2D(paintedCaps[ch]));ctx.restore();ctx.translate(gap(ch),0);
  });
  ctx.restore();
}
function ovalLabel(item) {
  const lines=(item.text || ' ').split('\n');
  const canvas=makeCanvas(800,972), c=canvas.getContext('2d'), rand=boardRng(item.seed);
  c.fillStyle=item.paper;c.beginPath();
  for(let i=0;i<=440;i++){
    const a=i*Math.PI/220, r=1+.016*Math.sin(3*a)+.006*Math.cos(a*7)+.004*rand();
    c.lineTo(400+375*r*Math.cos(a)+8*Math.cos(a*2),484+466*r*Math.sin(a));
  }
  c.closePath();c.fill();c.save();c.clip();
  c.fillStyle=c.createPattern(paperGrain,'repeat');c.fillRect(0,0,800,972);c.restore();
  c.fillStyle=item.color;c.textAlign='center';c.textBaseline='middle';
  const step=Math.min(282,685/lines.length);
  lines.forEach((l,i)=>{
    const y=492+(i-(lines.length-1)/2)*step;
    const max=640-(Math.abs(y-490)/step)*72;
    if(item.font==='hand' && /^(?:[0-9]{4}|VISION|BOARD)$/.test(l)) {
      writeCaps(c,l,400,y,Math.min(max,120*l.length+24),step*.69);
    } else {
      c.font=BOARD_FONTS[item.font](Math.max(1,step*.83));
      c.fillText(l,400,y,max);
    }
  });
  if(item.font==='hand' && /^\d{4}\nVISION\nBOARD$/.test(item.text)){
    for(const x of [237,405,563]){
      c.save();c.translate(x,377);c.rotate((x-350)*.0016);c.scale(.49,.49);c.translate(-50,-50);
      c.fill(new Path2D(PAPER_STAR));c.restore();
    }
  }
  return {canvas,w:385,h:468,cw:361,ch:450};
}
// Printed on individual hand-cut pieces. All positions are derived from the
// text layer, so editing a letter doesn't reshuffle its neighbours on export.
let printTooth;
function pressStock() {
  if(printTooth)return printTooth;
  const c=makeCanvas(450,450),p=c.getContext('2d'),r=boardRng(762);
  const pixels=p.createImageData(450,450),d=pixels.data;
  for(let i=0;i<d.length;i+=4){
    const v=r()>.48?255:35;
    d[i]=d[i+1]=v;d[i+2]=v-12;d[i+3]=r()**2*54;
  }
  p.putImageData(pixels,0,0);
  // Tiny dry spots where the ink didn't transfer, and short pulp fibres.
  for(let i=0;i<3300;i++){
    const x=450*r(),y=450*r();
    p.fillStyle=r()<.8?'rgba(255,248,229,.44)':'rgba(45,26,16,.23)';
    p.fillRect(x,y,.5+r()**4*3.5,.5+r()*1.5);
    if(i%7===0)p.fillRect(x+2,y+1,1+r()*4,.8);
  }
  printTooth=c;return c;
}
function snip(p,l,t,r,cut) {
  // Bias the long edges in different directions. Keep the ink inside the trim.
  const a=cut===0?.33:.06,b=cut===1?.29:.04;
  const pts=[[-1+a,-1+r()*.09],[.96-b,-1],[1,-1+b],[.94+r()*.06,.95-(cut===2?.18:0)],
    [cut===2?.67:.89,1],[-.97+r()*.07,.91+r()*.08],[-1,-1+a]];
  p.beginPath();
  pts.forEach(([x,y],i)=>{
    const [xx,yy]=pts[(i+1)%pts.length],n=Math.ceil(Math.hypot((xx-x)*l,(yy-y)*t)/4);
    if(!i)p.moveTo(x*l,y*t);
    for(let j=1;j<=n;j++) p.lineTo((x+(xx-x)*j/n)*l+(r()-.5)*1.9,(y+(yy-y)*j/n)*t+(r()-.5)*1.9);
  });
  p.closePath();
}
function pressLabel(item) {
  const {ticker,yearTiles}=item;
  const rows=(ticker ? Array.from(item.text.replace(/\s/g,'') || ' ').join('\n') : item.text || ' ').split('\n').map(s=>Array.from(s));
  const len=ch=>ch===' ' ? .4 : ticker?.91 : /[.,:;’'"!|ilI]/.test(ch)?.55 : /[ft1jr]/.test(ch)?.69 : /[mwMW]|[^\x00-\xff]/.test(ch)?1.1 : .91;
  const widths=rows.map(row=>row.reduce((n,ch)=>n+len(ch),0));
  const line=ticker?1.06:1.015, width=Math.max(1,...widths)+.55,height=rows.length*line+.56;
  const u=Math.min(222,3000/width,3000/height,Math.sqrt(3400000/(width*height)));
  const c=makeCanvas(u*width,u*height),p=c.getContext('2d');
  const digits=!yearTiles && /^\d{4}$/.test(item.text);
  const stock=[[item.paper,item.color],['#e1dfdd','#181515'],['#413971','#fce5c6'],['#62622b','#b7e3d8'],
    ['#6e5277','#f4b2a2'],['#e6e3dc','#131117'],['#9a484a','#ede398'],['#f0ece2','#171719'],
    ['#e782a2','#fff2d5'],['#155451','#febd9a'],['#efe5cd','#131112'],['#1c1a1b','#fff9dc']];
  const numbers=[[item.paper,item.color],['#53b8b4','#fff2d4'],['#274147','#e3ad31'],['#c7ce4e','#cc3960']];
  const fonts=['900 160px "Arial Black","Helvetica Neue",Arial,sans-serif','bold 160px Georgia,"Times New Roman",serif',
    'italic 160px "Times New Roman",serif','bold 160px "Courier New",monospace','bold 160px "Times New Roman",serif',
    'bold italic 160px Georgia,serif'];
  p.scale(u/160,u/160);
  let a=0;
  rows.forEach((row,j)=>{
    let x=(width-widths[j])/2;
    for(const ch of row){
      const w=len(ch);
      if(ch!==' '){
        const k=a%stock.length, r=boardRng(703+127*a+(item.seed||0));
        const [paper,ink]=ticker?stock[0]:digits && k>0?['#181514','#fff6e3']:yearTiles?numbers[a%4]:stock[k];
        const news=!digits&&!ticker&&!yearTiles&&(k===1||k===5||k===7);
        const l=w*(yearTiles?74:ticker?82:87),t=ticker?87:yearTiles?90:80+r()*9;
        const tilt=ticker?(r()-.5)*.054:yearTiles?[-.02,.05,.082,-.027][a%4]:
          [-.134,.04,-.056,.013,-.036,.056,-.08,.047,-.03,-.075,.118,-.023][k]+(r()-.5)*.065;
        p.save();p.translate((x+w/2)*160,(.28+(j+.5)*line)*160+(r()-.5)*(ticker?4:16));p.rotate(tilt);
        snip(p,l,t,r,ticker?3:[0,3,1,2,0,2,1,0,3,1,2,3][k]);
        p.shadowColor='rgba(23,11,2,.52)';p.shadowBlur=u*.033;p.shadowOffsetY=u*.025;
        p.lineJoin='round';p.lineWidth=ticker?1:yearTiles?2:4+4*r();p.strokeStyle='#f6efdf';p.stroke();
        p.fillStyle=paper;p.fill();clearShadow(p);p.clip();
        if(news){
          p.save();p.rotate(-.04);p.fillStyle='#514940';p.globalAlpha=.22;
          p.font='9px "Times New Roman",serif';
          for(let y=-95;y<103;y+=10)p.fillText('the morning edition   ·   arts & culture   ·   sunday paper',-112-r()*44,y);
          p.restore();
        }
        const face=ticker||digits||ch==="I"?4:yearTiles?[0,0,4,0][a%4]:[0,3,1,5,4,3,1,0,0,4,2,1][k];
        const cn=/[\u3400-\u9fff]/.test(ch);
        p.font=cn?['900 160px "PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif','bold 160px "Songti SC","Noto Serif SC",serif',
          'bold 160px "Kaiti SC",KaiTi,STKaiti,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",serif'][[0,1,2,0,1,0,2][a%7]]:fonts[face];
        const m=p.measureText(ch),left=m.actualBoundingBoxLeft||0,right=m.actualBoundingBoxRight||m.width||80;
        const top=m.actualBoundingBoxAscent||115,bottom=m.actualBoundingBoxDescent||0;
        const punct=/^[.,;:'"’!?-]$/.test(ch),dot=/^[.,;:'"’]$/.test(ch);
        const tx=(left-right)/2,ty=(top-bottom)/2;
        p.save();
        p.rotate((r()-.5)*.065);
        p.translate((r()-.5)*5,dot?(/^[.,;]$/.test(ch)?46:-42):0);
        p.scale(l*(punct?.96:cn?1.55:1.50+r()*.14)/Math.max(1,left+right),t*(dot?.58:ch==='-'?.21:cn?1.54:1.48+r()*.19)/Math.max(1,top+bottom));
        p.fillStyle=ink;
        if(face===0||face===3||cn||(!ticker&&k===6)){
          p.lineWidth=cn?2:face===0?4:3;p.strokeStyle=k===6&&!yearTiles?'#fff3c6':ink;p.strokeText(ch,tx,ty);
        }
        p.fillText(ch,tx,ty);p.restore();
        p.translate(-l,-t);
        const sx=r()*200,sy=r()*200;
        p.drawImage(pressStock(),sx,sy,l*2,t*2,0,0,l*2,t*2);
        p.restore();a++;
      }
      x+=w;
    }
  });
  return {canvas:c,w:width*100,h:height*100,cw:(width-.24)*100,ch:(height-.2)*100};
}

// The paper slip is a regular editable text layer, including in the export.
function labLabel(item) {
  const c=makeCanvas(1432,732),p=c.getContext('2d'),r=boardRng(item.seed);
  p.translate(36,36);
  p.fillStyle=item.paper;setSoftShadow(p,1.8);
  tornPath(p,0,0,1360,660,4,7,r,'lr');p.fill();clearShadow(p);
  p.save();p.clip();
  p.fillStyle=item.color;
  p.fillRect(34,34,1292,112);
  p.textBaseline='middle';p.textAlign='left';p.fillStyle=item.paper;
  p.font='italic 900 104px "Helvetica Neue", Arial, sans-serif';
  p.fillText('35mm',55,92,285);
  p.font='bold 42px "Courier New",monospace';
  p.fillText('COLOR PRINTS',407,95,415);
  ['#e56f47','#f0b739','#fff1bc','#7ca391'].forEach((col,j)=>{
    p.fillStyle=col;
    const x=980+j*85;
    p.beginPath();p.moveTo(x,34);p.lineTo(x+85,34);p.lineTo(x+22,146);p.lineTo(x-63,146);p.closePath();p.fill();
  });
  const lines=(item.text||' ').split('\n'), step=Math.min(216,420/lines.length);
  p.textAlign='center';p.fillStyle=p.strokeStyle=item.color;
  const cjk=/[㐀-鿿]/.test(item.text);
  p.font=BOARD_FONTS[item.font](step*(cjk ? .78 : .98));p.lineJoin='round';p.lineWidth=step*(cjk ? .018 : .038);
  lines.forEach((line,i)=>{
    const y=375+step*(i-(lines.length-1)/2);
    p.save();p.translate(680,y);p.rotate(i%2?-.018:-.025);
    p.fillText(line,0,0,1190);
    if(item.font==='hand')p.strokeText(line,0,0,1190);
    p.restore();
  });
  p.fillRect(34,610,1292,7);
  p.fillStyle=p.createPattern(paperGrain,'repeat');
  for(let i=0;i<4;i++){p.fillRect(-5,-5,1440,750);p.translate(-11,-21);}
  p.restore();
  return {canvas:c,w:716,h:366,cw:680,ch:330};
}

const BOARD_LAYOUTS=['olive','pages','yearbook','press','cork','darkroom','cash','coast','empty'];

// Each slot stores its portrait geometry. On a desktop the grid runs across
// the screen while photos stay upright. Captions can have a dedicated wide pose.
function pose(anchor,size) {
  const [, ,x,y,z,r,wide,tall]=anchor;
  if(size==='phone' && tall) return [tall[0],tall[1],z*tall[2],tall[3]||r];
  if(size==='desktop') {
    if(wide) return [wide[0],wide[1],z*(wide[2]||1),wide[3]||r];
    const a=1760/1400,b=1100/1000;
    return [y*a,x*b,r ? z*a/r : z*1.1,r ? a/b/r : null];
  }
  if(size==='phone') return [x*.9,boardY(size,y/1400),z*(r ? .9 : .94),r ? r*.9*1400/1550 : null];
  return [x,y,z,r];
}
function resized(i,from,to) {
  if(i.anchor){
    const [x,y,z]=pose(i.anchor,from),[tx,ty,tz,ratio]=pose(i.anchor,to);
    return {...i,x:tx+(i.x-x)*tz/z,y:ty+(i.y-y)*tz/z,scale:i.scale*tz/z,...(i.ratio?{ratio}:{})};
  }
  const [ow,oh]=BOARD_SIZES[from],[nw]=BOARD_SIZES[to];
  return {...i,x:i.x*nw/ow,y:boardY(to,(i.y-CLOCK_SPACE[from])/(oh-CLOCK_SPACE[from])),scale:i.scale*SIZE_SCALE[to]/SIZE_SCALE[from]};
}
function starterBoard(lang,layout='olive') {
  const now=new Date(), year=String(now.getFullYear()+(now.getMonth()>=9?1:0));
  const ink='#24221e',milk='#f9f5e9',moss='#455744',yellow='#f9e798',navy='#243d87';
  const color={olive:moss,cork:'#ce965f',yearbook:'#313125',cash:'#161712',pages:'#f2eddd',press:'#27241f',coast:'#e9e7dc',darkroom:'#141413',empty:'#faf9f5'}[layout];
  const items=[], words=(en,cn)=>lang==='cn'?cn:en;
  const put=(type,x,y,scale,deg,detail,wide)=>{
    const anchor=[layout,items.length,x,y,scale,detail.ratio,wide];
    items.push({id:nextBoardId(),anchor,template:true,type,x,y,scale,rot:deg*Math.PI/180,seed:Math.round(x+y),...detail});
  };
  // Print positions use the top left, other layers use their centres.
  const photo=(n,x,y,w,h,deg=0,edge='none',fix='none',wide,mask)=>put('photo',x+w/2,y+h/2,w/400,deg,
    {sample:n,asset:samples[n],ratio:w/h,cut:false,edge,fix,accent:'#d5cc9d',mask},wide);
  const txt=(text,x,y,px,deg=0,style='plain',color=ink,paper=milk,font='hand',wide,limit)=>
    put('text',x,y,px/100,deg,{text,font,style,color,paper,limit:limit&&limit*100/px},wide);
  const sticker=(kind,x,y,width,deg=0,color=yellow,wide)=>put('sticker',x,y,width/(OBJECTS[kind]||150),deg,{kind,color,...labelData(kind)},wide);
  // Each print has one persistent id, and three independently composed crops.
  const last=()=>items[items.length-1];
  const place=(post,phone,desktop)=>{
    const alt=([x,y,w,h])=>[x+w/2,y+h/2,w/post[2],w/h];
    last().anchor[6]=alt(desktop);
    last().anchor[7]=alt(phone);
  };
  const printAt=(id,p,t,d,deg=0,edge='none',fix='none')=>{
    photo(id,...p,deg,edge,fix);place(p,t,d);
  };
  const mount=(p,t,d)=>{
    const alt=([x,y,w])=>[x,y,w/p[2]];
    last().anchor[6]=alt(d);
    last().anchor[7]=alt(t);
  };
  const objectAt=(kind,p,t,d,angle=0)=>{
    sticker(kind,...p,angle);mount(p,t,d);
  };
  const say=(text,p,t,d,angle=0,font='hand',color=ink,style='plain',paper=milk)=>{
    txt(text,p[0],p[1],p[3],angle,style,color,paper,font,null,p[2]);
    last().heightLimit=text.includes("\n")?265:178;
    mount(p,t,d);
  };
  const rows=(bands,width)=>{
    const frames={};
    for(const [top,bottom,...cells] of bands){
      let x=0;
      for(const [i,edge=width] of cells){
        frames[i]=[x-1.5,top-1.5,edge-x+3,bottom-top+3];x=edge;
      }
    }
    return frames;
  };

  if(layout==='yearbook'){
    // Stagger the seams in adjacent strips, like prints arranged on a cutting mat.
    const strips=[
      [0,225, [20,241],[10,482],[21,705],[13,955],[23,1183],[17,1400]],
      [225,413,[25,167],[34,365],['steady',498],[24,736],[32,966],[22,1151],[3,1400]],
      [413,636,[9,172],[15,365],[31,549],[14,780],[30,931],[28,1155],['more',1400]],
      [636,820,[26,209],[16,449],['start',607],[12,860],[27,1069],[18,1251],[5,1400]],
      [820,1000,[11,249],[7,436],[37,656],[19,936],[40,1124],[33,1400]]
    ];
    const labels={
      steady:[words('In my element.','状态正好'),'#272322','#f7f2ea'],
      start:[words('I get to do\nwhat I love\nfor a living.','靠喜欢的事\n养活自己'),'#231f1d','#e1dbcd'],
      more:[words('stronger.\nhappier.\nwell rested.','睡得饱\n跑得远\n心情超好'),'#473428','#e2cdb8']
    };
    for(const [l,r,...cells] of strips){
      let top=0;
      for(const [id,b] of cells){
        const w=r-l+3,h=b-top+3,x=(l+r)/2,y=(top+b)/2;
        const attrs=labels[id], [text,color,paper]=attrs||[];
        const tile=attrs?{text,font:'serif',style:'poster',paper,color,editorial:true}:
          {sample:id,asset:samples[id],cut:false,edge:'none',fix:'none',accent:'#e9dd9a'};
        const wideW=h*1760/1400, wideH=w*1.1;
        put(attrs?'text':'photo',x,y,w/400,0,{...tile,ratio:w/h},[y*1760/1400,x*1.1,wideW/w,wideW/wideH]);
        top=b;
      }
    }
    put('text',500,700,1.97,-1,{text:'2027',font:'sans',style:'press',yearTiles:true,color:'#f0dc85',paper:'#ad5e8e'},[880,550,1.04]);

  }
  if(layout==='cash') {
    // Each row describes the same set of editable prints across the three crops.
    // A slot may start or end partway through a row for the tall tower / portrait.
    const mosaic=rows=>{
      const cells={};
      for(const [y,b,left,...segments] of rows){
        let x=left;
        for(const [id,right] of segments){
          cells[id]=[(x+right)/2,(y+b)/2,right-x+2,b-y+2];
          x=right;
        }
      }
      return cells;
    };
    const post=mosaic([
      [0,211,0,[52,267],[54,480],['wish',748],[57,1000]],
      [211,824,0,[69,182],[50,810]],
      [211,522,810,[55,1000]],
      [522,824,810,[59,1000]],
      [824,1022,0,[56,228],['rich',526],[62,758],[66,1000]],
      [1022,1226,0,[63,244],[68,502],[53,738],[60,1000]],
      [1226,1400,0,[51,190],[67,400],[58,605],[64,815],[61,1000]]
    ]);
    const phone=mosaic([
      [0,376,0,[57,900]],
      [376,617,0,[52,235],[54,446],['wish',700],[51,900]],
      [617,1207,0,[69,153],[50,742]],
      [617,918,742,[55,900]],
      [918,1207,742,[59,900]],
      [1207,1442,0,[56,209],['rich',474],[62,683],[66,900]],
      [1442,1692,0,[63,221],[68,460],[53,671],[60,900]],
      [1692,1950,0,[67,230],[58,451],[64,673],[61,900]]
    ]);
    const desktop=mosaic([
      [0,208,0,[52,302],[54,561],[51,820],['wish',1128],[57,1452],[62,1760]],
      [208,902,0,[69,250]],
      [208,564,250,[55,524]],
      [564,902,250,[56,524]],
      [208,902,524,[50,1236]],
      [208,549,1236,[53,1480],[59,1760]],
      [549,902,1236,['rich',1504],[66,1760]],
      [902,1100,0,[63,240],[68,513],[58,771],[60,1020],[64,1276],[67,1508],[61,1760]]
    ]);
    const tile=(id,label)=>{
      const [x,y,w,h]=post[id];
      const alt=([cx,cy,sw,sh])=>[cx,cy,sw/w,sw/sh];
      const detail=label ? {style:'poster',...label} : {sample:id,asset:samples[id],cut:false,edge:'none',fix:'none',accent:'#d5cc9d'};
      put(label?'text':'photo',x,y,w/400,0,{...detail,ratio:w/h},alt(desktop[id]));
      items[items.length-1].anchor.push(alt(phone[id]));
    };
    // Keep the landmark and Kris when replacing only part of the photo roll.
    for(const id of [52,54,57,55,59,56,62,66,63,68,53,60,51,67,58,64,61,69,50])tile(id);
    tile('wish',{text:words('I see it.\nI like it.\nI want it.\nI got it!', '想要的\nOffer\n到手了！'),font:'serif',color:'#ffbee5',paper:'#070707'});
    tile('rich',{text:words('MONEY LOVES ME','钱超爱我'),font:'sans',color:'#100911',paper:'#ff86c7'});
    const caption=(id,text,px,color,dy)=>{
      const [x,y,w,h]=post[id];
      const alt=([cx,cy,sw,sh])=>[cx,cy+dy*sh,Math.min(sw/w,sh/h)];
      txt(text,x,y+dy*h,px,0,'plain',color,milk,'sans',alt(desktop[id]),w*.83);
      items[items.length-1].anchor.push(alt(phone[id]));
    };
    caption(68,words('STAY\nRICH','持续\n暴富'),55,'#210e32',-.065);
    items[items.length-1].condensed=true;
    items[items.length-1].heightLimit=post[68][3]*.84*100/55;
  }
  if(layout==='olive') {
    // Handwritten journal. Deliberately stagger snapshots around the centre label.
    const k=1000/736, v=1400/1040;
    const pic=(n,x,y,w,h,d=0,mask,wide)=>photo(n,x*k,y*v,w*k,h*v,d,'none','none',wide,mask);
    const jot=(en,cn,x,y,width,px,deg,wide)=>txt(words(en,cn),x*k,y*v,px*k,deg,'plain',yellow,milk,'hand',wide,width*k);
    const star=(x,y,s,a)=>sticker('paper-star',x*k,y*v,s*k,a);
    pic(9,51,137,142,174,-3);
    pic(10,165,48,130,161,.3);
    pic(13,271,113,120,121,-2.2);
    pic(11,177,211,135,159,-.5);
    pic(12,416,132,149,217,-1.8);
    pic(15,403,344,170,146,-4);
    pic(16,518,239,137,165,2.6);
    pic(7,80,346,160,195,-3);
    pic(14,101,272,131,131,8,'plate',[561,231,1.04,1]);
    pic(17,41,525,197,134,-5.9);
    pic(18,116,650,158,120,-1.5);
    pic(20,497,610,155,211,3);
    pic(19,367,654,116,153,3);
    pic(28,441,480,128,167,-.4);
    pic(21,562,433,139,195,1.2);
    pic(24,24,702,134,172,-6);
    pic(23,91,833,123,146,4);
    pic(3,154,761,131,119,-4);
    pic(4,333,811,126,189,1.1);
    pic(5,532,820,138,161,-4);
    pic(2,588,733,110,103,-2);
    pic(22,183,756,239,241,-4,'figure',[1470,457,.99,1]);
    txt(words('Dream\nbigger.\nBigger.\nBIGGER','大胆想\n再大胆\n一点点'),599*k,157*v,43,7,'scrap',ink,'#f5df84','hand',[274,914,.94],175);
    txt(words('a museum of\neverything\nI’ve loved','把喜欢的事\n一件件收好'),375*k,316*v,26,-.6,'card',ink,milk,'sans',[544,568,.95],175);
    txt(words('Go for it.\nIt’s your dream.','去吧，这可是\n你的梦想。'),98*k,505*v,17,0,'card',ink,milk,'serif',null,145);
    txt(words('a little less\nperfect,\na little more\nmine.','慢慢把日子\n过成自己\n喜欢的样子'),500*k,875*v,24,-2,'scrap','#824842',milk,'hand',[1509,748,1.05],162);
    txt(year+'\nVISION\nBOARD',327*k,529*v,79,-4,'oval',moss,'#f0d875','hand',[896,491,1.02]);
    jot('work out\nat home','在家\n运动',96,96,110,21,-8,[154,116,1]);
    jot('eat\nbetter','好好\n吃饭',342,77,94,21,-7,[131,497,1]);
    jot('make a zine','做本小志',323,229,117,17,-4,[363,465,1]);
    jot('see more\nplays','多看\n几场戏',461,164,85,18,-6,[260,652,1]);
    jot('sunday\nmarket','周日\n市集',43,405,68,19,-9,[661,80,.85]);
    jot('clay class','学陶艺',497,336,85,19,-11,[558,755,1]);
    jot('more game\nnights','朋友局',102,648,125,19,-9,[1087,137,1]);
    jot('shoot my\nfirst film','拍一部\n短片',568,482,120,23,-13,[751,933,1.05]);
    jot('my own little\napartment','自己的\n小窝',651,666,142,18,5,[1118,972,1]);
    jot('one more\ntrail','去徒步',59,701,90,17,-8,[1206,81,.9]);
    jot('a week\nin NYC','纽约\n一周',324,708,72,17,-3,[1182,516,.86]);
    jot('back to London','再去伦敦',136,990,162,19,-6,[1610,104,.98]);
    jot('live music','听现场',640,985,148,23,-10,[1618,946,1]);
    star(488,110,93,-23);star(265,385,74,8);star(652,376,45,-12);star(434,633,56,21);star(237,904,57,10);
    star(606,830,15,20);star(686,936,19,9);star(265,206,12,-10);star(347,245,14,19);star(533,977,16,20);
  }
  if(layout==='pages'){
    // Post and widescreen are composed separately. On the lock screen the top
    // photographs extend behind the clock while the notes begin below it.
    const print=(id,x,y,w,h,dx,dy,dw,dh)=>{
      photo(id,x-1.5,y-1.5,w+3,h+3,0,'none','none',[dx+dw/2,dy+dh/2,(dw+3)/(w+3),(dw+3)/(dh+3)]);
    };
    print(25,0,0,225,290,0,0,324,355);
    print(26,225,0,272,350,324,0,270,355);
    print(27,497,0,254,306,594,0,326,355);
    print(37,751,0,249,378,1364,0,396,370);
    print(28,0,290,225,214,0,355,343,348);
    print(29,225,350,349,275,920,0,444,303);
    print(30,574,306,177,391,1106,303,258,351);
    print(33,751,378,249,312,1346,370,414,372);
    print(31,0,504,301,414,343,355,310,356);
    print(2,0,1223,208,177,653,870,233,230);
    print(17,574,1010,177,193,886,870,220,230);
    print(32,667,690,333,175,1106,654,240,446);
    print(35,0,918,289,305,0,703,343,397);
    print(34,714,865,286,260,1346,742,414,358);
    print(36,289,989,285,234,343,711,310,389);
    print(24,208,1223,366,177,0,918,399,182);
    print(40,574,1203,177,197,1106,938,240,162);
    print(5,751,1125,249,275,1346,940,220,160);

    const piece=(id,x,y,w,deg,dx,dy,dw)=>sticker('jot-'+id,x,y,w,deg,milk,[dx,dy,dw/w]);
    const note=(stock,text,x,y,w,deg,dx,dy,dw,color=ink,font='hand')=>{
      put('text',x,y,w/400,deg,{stock,text,color,paper:'#ffffff',style:'scrap',font},[dx,dy,dw/w]);
    };
    note('rag',words('I made time\nfor what\nI love.','喜欢的事\n都有空做。'),193,228,302,-13,245,208,309);
    piece('pig',94,314,125,-8,149,327,161);
    piece('whatif',535,220,195,-2,495,252,195);
    note('kraft',words('my favorite\npeople ♡','和喜欢的人\n常常见面 ♡'),868,116,207,-6,1613,142,240);
    piece('booth',226,463,184,18,342,568,231);
    piece('passport',802,428,252,-20,1369,436,267);
    piece('books',828,816,156,3,1248,784,208);
    note('cotton',noteCopy[lang],504,802,496,-1,877,572,560,'#172989');
    note('ticket',words('TRIP\nBOOKED!','下次见面\n在海边'),151,862,223,11,191,789,239,'#552e29','sans');
    piece('sign',884,1196,171,-6,1449,974,164);
    piece('burst',550,1136,214,6,666,881,204);
    piece('pup',476,1238,164,-4,514,993,159);
  }
  if(layout==='press'){
    // Ragged column breaks keep the grid photographic behind the headline.
    const bands=[
      [192,[37,186],[9,213],[26,152],[38,231],[20,218]],
      [181,[27,151],[28,235],[10,168],[16,153],[39,183],[7,110]],
      [204,[1,201],[32,212],[11,236],[13,203],[3,148]],
      [213,[4,151],[17,344],[14,349],[31,156]],
      [201,[21,189],[22,163],[18,242],[12,168],[2,238]],
      [203,[25,242],[35,150],[24,231],[33,200],[8,177]],
      [206,[29,146],[36,225],[0,199],[40,175],[5,255]]
    ];
    let y=0;
    for(const [h,...row] of bands){
      let x=0;
      for(const [n,w] of row){photo(n,x-2,y-2,w+4,h+4);x+=w;}
      y+=h;
    }
    const phone=rows([
      [0,456,[8]],
      [456,640,[9,240],[26,494],[38,670],[20]],
      [640,813,[27,180],[28,370],[10,572],[16,716],[39]],
      [813,1005,[1,239],[32,416],[11,660],[13]],
      [1005,1185,[3,197],[17,467],[14,694],[31]],
      [1185,1378,[21,225],[22,470],[18,675],[12]],
      [1378,1562,[2,259],[25,462],[35,660],[24]],
      [1562,1750,[33,188],[4,388],[29,565],[36,752],[0]],
      [1750,1950,[40,241],[5,453],[7,662],[37]]
    ],900);
    for (const it of items){
      const [x,y,w,h]=phone[it.sample];
      it.anchor[7]=[x+w/2,y+h/2,w/(it.scale*400),w/h];
    }
    // Keep the star behind the editable headline, including when it reflows.
    objectAt('scrap-gingham-star',[172,618,104],[130,1015,94],[485,475,120],-7);
    say(words('It’s all\nhappening!','好事都\n来找我'),[501,674,760,122],[450,1072,747],[886,535,837],-4,'sans','#982f44','press','#ebb3b7');
    say(words('my year','今年，轮到我了'),[216,205,334,46],[208,544,356],[246,184,345],-7,'serif','#461625','card','#f4df92');
    say(words('booked the flight!','机票已订，快乐待签收'),[670,1158,426,40],[620,1582,417],[1264,867,442],3,'hand','#27261b','tape',milk);
    say(words('Everyone I love at one table.','喜欢的人都在身边'),[241,977,363,37],[229,1372,341],[368,773,396],-6,'hand','#542236','scrap','#f5ced4');
    objectAt('scrap-film-camera',[479,313,194],[369,717,176],[688,215,216],-11);
    objectAt('scrap-marker-rays',[780,458,111],[758,883,115],[1206,302,121],15);
    objectAt('cork-heart',[841,981,104],[770,1385,93],[1525,724,124],14);
    objectAt('fortune-clover',[421,1254,115],[326,1715,120],[841,913,112],-13);
  }
  if(layout==='coast'){
    printAt(0,[55,167,504,580],[18,-13,864,514],[54,226,538,544],-3,'white','tape');
    printAt(6,[551,114,350,356],[432,574,385,388],[810,110,373,329],7,'polaroid');
    printAt(31,[563,538,308,212],[89,1027,393,275],[535,523,383,335],-6,'torn');
    printAt(74,[89,816,322,362],[72,1284,293,303],[1241,114,429,357],6,'polaroid');
    printAt(40,[436,803,483,416],[393,1114,459,466],[1030,598,558,373],-4,'white');
    printAt(8,[357,573,266,253],[66,711,330,324],[734,615,305,284],8,'stamp');
    printAt(2,[753,615,152,181],[705,916,146,176],[617,169,184,230],11,'stamp');
    say(words('Dear past me,','写给去年许愿的我'),[274,82,470,82],[222,586,399],[330,110,510],-5,'serif',navy);
    say(words('We live here now!','我真的搬来啦！'),[712,482,304,32],[555,1018,251],[979,487,334],7,'hand',navy);
    say(words('That beach you saved?\nIt’s a five-minute walk now.','你收藏的那片海，\n现在下楼走五分钟就到。'),[280,1307,488,42],[375,1746,621],[349,938,522],-4,'hand',navy);
    say(words('Love, future me','来自未来的我'),[771,1294,312,34],[680,1828,290],[1410,1016,301],1,'hand',navy);
    say('JUL  '+year,[774,1346,218,24],[692,1880,194],[1410,1056,196],1,'mono','#a64638');
    objectAt('pin-nickel',[743,117,94],[647,594,103],[975,106,103],12);
    objectAt('pin-rose',[233,803,94],[215,1280,89],[1438,132,115],-8);
    objectAt('cork-heart',[873,1172,85],[804,1580,85],[1520,956,95],13);
  }
  if(layout==='darkroom'){
    // A lab contact sheet: the same ten exposures in three different sequences.
    const negative=(id,p,t,d)=>{
      printAt(id,p,t,d);
      last().exposure=id-67;
    };
    negative(79,[19,304,962,516],[18,760,864,586],[384,32,994,709]);
    negative(70,[19,34,302,234],[18,24,864,400],[22,32,344,322]);
    negative(74,[335,34,319,234],[18,458,268,268],[22,394,344,347]);
    negative(72,[668,34,313,234],[300,458,312,268],[1396,32,342,322]);
    negative(76,[19,858,273,234],[626,458,256,268],[1396,394,342,347]);
    negative(71,[306,858,365,234],[18,1381,329,276],[22,776,290,293]);
    negative(73,[685,858,296,234],[361,1381,312,276],[327,776,381,293]);
    negative(75,[19,1129,296,238],[687,1381,195,276],[723,776,288,293]);
    negative(77,[329,1129,367,238],[18,1690,488,236],[1026,776,405,293]);
    negative(78,[710,1129,271,238],[520,1690,362,236],[1446,776,292,293]);
    say(words('Summer\non film','我把日子\n过成了电影'),[289,547,451,86],[267,1040,425],[676,365,500],0,'serif','#ffedac');
    say(words('I get to call this home.','好想把今天再过一遍'),[282,688,373,38],[270,1178,358],[680,512,408],-4,'hand','#fff4da');
  }
  if(layout==='cork'){
    const print=(id,print,p,t,d,a=0)=>{
      const ratio=720/(print==='calendar'?1010:print==='strip'?814:520);
      photo(id,p[0]-p[2]/2,p[1]-p[2]/ratio/2,p[2],p[2]/ratio,a);
      Object.assign(last(),{print,year});mount(p,t,d);
    };
    const memo=(memo,text,p,t,d,paper,color,font,a)=>{
      put('text',p[0],p[1],p[2]/400,a,{text,style:'card',memo,year,paper,color,font});mount(p,t,d);
    };
    print(80,'calendar',[244,353,418],[214,690,364],[211,342,363],-2);
    for(let i=0;i<3;i++)
      print(81+i,'strip',[544,179+i*171,152],[474,535+i*140,124],[487,149+i*159,141],0);
    objectAt('cork-flag',[787,140,332],[703,471,334],[787,120,410],-4);
    memo('stub',words('More time\nMore trips\nMore fun\n\nPaid in full.','时间自由\n存款翻倍\n说走就走\n\n全部签收 ♡'),[748,487,209],[664,803,204],[1240,281,264],'#f8f6f0','#231e1b','mono',3);
    memo('stars',words('My little\nwishes keep\ncoming true.','随手许的愿\n都在一一\n实现'),[471,903,388],[416,1233,373],[827,428,386],'#babfe3','#7d1c29','serif',-2);
    memo('check',words('Good days.\nGood pay.\nGood company.','有空，有钱\n有好心情 ♡'),[144,828,213],[129,1148,207],[1510,195,217],'#ffedbc','#8d2821','hand',5);
    print(78,'star',[249,1187,402],[219,1651,371],[785,887,437],5);
    print(34,'star',[781,1193,345],[663,1649,339],[1411,846,372],-5);
    objectAt('cork-pocket',[807,862,235],[723,1270,248],[1108,884,259],6);
    objectAt('cork-cat',[167,1012,148],[147,1363,159],[452,808,207],-9);
    objectAt('cork-heart',[444,1264,94],[408,1746,96],[601,953,90],9);
    objectAt('fortune-clover',[608,667,112],[511,914,104],[1058,162,131],-12);
    objectAt('jot-booth',[549,1224,126],[476,1621,145],[1461,503,159],14);
    put('text',929,455,.854,1,{text:year,style:'press',font:'serif',paper:'#15130f',color:'#f9f2dc',ticker:true});
    mount([929,455,92],[831,840,84],[1671,422,109]);
    objectAt('clip-red-pin',[220,58,62],[216,442,59],[198,88,55],4);
    objectAt('clip-pearl',[495,683,62],[427,1020,59],[833,218,66],-8);
    objectAt('clip-blue-pin',[247,1048,52],[216,1519,56],[750,733,54],-9);
    objectAt('pin-peg',[545,82,47],[482,467,41],[482,66,46],-2);
    objectAt('clip-red-pin',[806,1060,50],[667,1523,54],[1389,718,54],4);
    objectAt('scrap-denim-grin',[931,1334,96],[806,1826,99],[287,798,115],-13);
  }
  if(layout==='olive'){
    // Keep the green journal intact on paper. On phones wrap the photograph
    // clusters around the lock screen and stack the story into three groups.
    const mobile=[
      [139,595,205,264],[341,535,192,199],[546,555,170,178],[353,756,205,236],
      [636,765,210,268],[588,993,207,182],[769,913,196,210],[196,925,249,259],
      [183,774,175,175],[156,1159,262,171],[251,1353,225,211],[707,1371,221,296],
      [523,1432,173,204],[613,1196,192,193],[757,1123,181,235],[121,1532,199,227],
      [217,1727,201,223],[343,1584,175,168],[550,1736,176,248],[739,1721,215,204],
      [774,1540,142,132],[404,1706,313,313]
    ];
    const captions=[
      [763,535,1.04],[470,818,1.05],[159,1103,1.04],[723,1761,1.01],[427,1080,1.09],
      [108,408,1],[342,383,.92],[573,409,1],[620,654,1],[80,1005,1],[781,796,1],[113,1283,1],
      [759,1178,1],[794,1422,1],[88,1427,1],[529,1360,1],[222,1875,1],[735,1860,1],
      [711,697,.98],[331,938,.94],[801,971,.88],[565,1271,1],[277,1804,1],
      [735,1617,1],[836,1800,1],[231,580,1],[429,597,1],[618,1842,1]
    ];
    items.forEach((it,j)=>{
      if(j<mobile.length){
        const [x,y,w,h]=mobile[j];
        it.anchor[7]=[x,y,w/(it.scale*400),w/h];
      }else it.anchor[7]=captions[j-mobile.length];
    });
  }
  if(layout==='pages'){
    const frames=rows([
      [0,489,[2]],[489,772,[25,310],[26,604],[27]],
      [772,1053,[31,235],[29,625],[33]],
      [1053,1320,[28,280],[32,651],[30]],
      [1320,1620,[35,284],[36,610],[34]],
      [1620,1950,[24,228],[17,412],[40,628],[37,768],[5]]
    ],900);
    const notes=[
      [184,585,.94],[90,675,.84],[469,685,1.09],[774,535,1.03],
      [139,848,.91],[768,861,.92],[784,1172,1.12],[452,1200,1.08],
      [127,1298,.93],[776,1716,1.06],[500,1517,1.14],[387,1644,.94]
    ];
    items.forEach((it,j)=>{
      if(it.type==='photo'){
        const [x,y,w,h]=frames[it.sample];
        it.anchor[7]=[x+w/2,y+h/2,w/(it.scale*400),w/h];
      }else it.anchor[7]=notes[j-18];
    });
  }
  if(layout==='yearbook'){
    const map=rows([
      [0,452,[5]],
      [452,669,[9,192],[10,424],['steady',673],[20]],
      [669,880,[25,170],[15,382],[21,560],[13,742],[26]],
      [880,1087,[11,223],[7,440],[14,662],[16]],
      [1087,1297,[34,173],[31,385],[30,590],[12,731],[19]],
      [1297,1515,[22,244],['start',451],[32,694],[27]],
      [1515,1747,[24,174],[23,328],[18,524],[28,691],[37]],
      [1747,1950,[40,222],[17,379],['more',602],[33,759],[3]]
    ],900);
    let i=0;
    for(const it of items){
      if(it.yearTiles){it.anchor[7]=[450,993,.96];continue}
      const key=it.sample??['steady','more','start'][i++];
      const [x,y,w,h]=map[key];
      it.anchor[7]=[x+w/2,y+h/2,w/(it.scale*400),w/h];
    }
  }
  return {layout,size:'post',bg:{color,pattern:layout==='cork'?'cork':'plain'},items};
}

function LayoutThumb({id,lang,label,active,onClick,tick,size}) {
  const canvas=useRef(null),count=useRef(null);
  useEffect(()=>{
    const doc=starterBoard(lang,id);
    if(size!=='post') {
      doc.items=doc.items.map(i=>resized(i,'post',size));
      doc.size=size;
    }
    const total=doc.items.filter(i=>i.type==='photo').length;
    count.current.textContent=total ? (lang==='cn' ? total+' 张照片' : total+' photos') : (lang==='cn'?'自由创作':'Freeform');
    const [w,h]=BOARD_SIZES[size], k=Math.min(210/w,294/h);
    const c=canvas.current;c.width=Math.round(w*k);c.height=Math.round(h*k);
    renderBoard(c.getContext('2d'),doc,k);
  },[id,lang,tick,size]);
  return <button type="button" className="thumb" aria-pressed={active} onClick={onClick}>
    <canvas ref={canvas}/><span>{label}</span><small ref={count}/>
  </button>;
}

const miniAsset = (asset) => { // small copy for frame previews
  if (asset.mini && !!asset.mini.cut === !!asset.cut) return asset.mini;
  const k = 150 / Math.max(asset.src.width, asset.src.height);
  const shrink = c => { const m = makeCanvas(c.width * k, c.height * k); m.getContext('2d').drawImage(c, 0, 0, m.width, m.height); return m; };
  return (asset.mini = { src: shrink(asset.src), cut: asset.cut && { canvas: shrink(asset.cut.canvas) }, sprites: {} });
};
function Thumb({ item, label, on, onClick, tick, size = 58 }) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, x = c.getContext('2d'), s = boardSprite(item), k = Math.min(c.width / s.w, c.height / s.h);
    x.clearRect(0, 0, c.width, c.height); x.imageSmoothingQuality = 'high';
    x.drawImage(s.canvas, ...(s.rect || []), (c.width - s.w * k) / 2, (c.height - s.h * k) / 2, s.w * k, s.h * k);
  });
  return (
    <button className="thumb" aria-pressed={on} aria-label={label} onClick={onClick}>
      <canvas ref={ref} width={size * 2} height={size * 2} style={{ width: size, height: size }} />
      {tick !== false && <span>{label}</span>}
    </button>
  );
}

const calmMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function VisionBoard({ lang, active, isMobile, viewW, viewH, keyboardH, saveRef, archive }) {
  const t = BT[lang];
  const [doc, setDoc] = useState(() => starterBoard(lang,window.__krisPreview && location.hash==='#pages'?'pages':window.__krisPreview && location.hash==='#kris'?'cash':'olive'));
  // Translate only untouched sample captions. Personal notes are always preserved.
  const language = useRef(lang);
  useEffect(() => {
    if(language.current===lang)return;
    language.current=lang;
    const captions={};
    const translate=d=>({...d,items:d.items.map(i=>{
      if(i.type!=='text'||!i.template||!i.anchor)return i;
      const [layout,n]=i.anchor;
      const ref=captions[layout] || (captions[layout]=starterBoard(lang,layout).items);
      return {...i,text:ref[n].text};
    })});
    setDoc(translate);history.current=history.current.map(translate);
  },[lang]);
  const { items, bg, size } = doc, [BW, BH] = BOARD_SIZES[size];
  const [selId, setSelId] = useState(null);
  const [panel, setPanel] = useState(null); // 'sticker' | 'bg' | 'size'; otherwise the selection's controls
  const [colors, setColors] = useState([]);
  const [busy, setBusy] = useState({});
  const [notice, setNotice] = useState(null); // key into BT, so it follows the language
  const [canUndo, setCanUndo] = useState(false);
  const [dropHover, setDropHover] = useState(false);
  const [fontTick, setFontTick] = useState(0);
  const [typing, setTyping] = useState(false);
  const [holding, setHolding] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [preview, setPreview] = useState(false);

  const canvasRef = useRef(null), stageRef = useRef(null), fileRef = useRef(null), textRef = useRef(null);
  const replaceId = useRef(null), wantCut = useRef(false), slot = useRef({ photo: 0, cut: 0, sticker: 0 }), history = useRef([]), lastTag = useRef(null);
  const pointers = useRef({}), gesture = useRef(null), motions = useRef({});
  const docRef = useRef(doc); docRef.current = doc;
  const sel = items.find(i => i.id === selId) || null;
  const tapToEdit=items.some(it=>it.type==='text');
  const [expandedFor,setExpandedFor]=useState(null);
  const swatches = distinct([INK, ...colors.slice(0, 4), ...MATTE]).slice(0, 10);

  // ── Layout: board centred between header and dock; phones also make room for the sheet ──
  // Reserve space for the floating composer in the embedded file viewer.
  const embedded = window.__krisPreview && window.self !== window.top;
  const viewerInset = embedded && keyboardH <= 60 ? (viewW < 640 ? 166 : 84) : 0;
  const compact = viewW < 900, headH = isMobile ? 56 : 64, stageH = viewH - headH - viewerInset, dockH = compact ? 74 : 98;
  const keyboardOpen = compact && (keyboardH > 60 || typing), showPanel = !holding && (panel || sel);
  const sheetH = compact && showPanel ? (keyboardOpen ? Math.min(219,Math.max(145,stageH*.49)) : Math.min(panel === "size" ? 198 : 270, stageH * 0.4)) : 0;
  const top = compact ? 50 : 14, sideR = compact ? 16 : Math.max(24, Math.min(328, 650 - viewW + Math.min(viewW-352,(stageH-126)*BW/BH)));
  const margin = compact ? 16 : 24, roomW = viewW - margin - sideR, roomH = stageH - top - (keyboardOpen ? 0 : dockH) - sheetH - 14;
  const u = Math.max(0.015, Math.min(roomW / BW, roomH / BH)), W = Math.round(BW * u), H = Math.round(BH * u);
  const left = Math.round(margin + (roomW - W) / 2), boardTop = Math.round(top + (roomH - H) / 2);

  // ── Document edits. Repeated edits with the same tag (typing, colour drags) share one undo step ──
  const remember = (tag) => {
    if (tag && tag === lastTag.current) return;
    lastTag.current = tag || null;
    history.current = [...history.current.slice(-39), docRef.current];
    setCanUndo(true);
  };
  const undo = () => {
    const prev = history.current.pop(); if (!prev) return;
    lastTag.current = null; setPanel(null);setSelId(null);setDoc(prev); setCanUndo(history.current.length > 0);
  };
  const setItems = (fn) => setDoc(d => ({ ...d, items: fn(d.items) }));
  const patch = (id, change) => setItems(list => list.map(i => i.id === id ? { ...i, ...(typeof change === 'function' ? change(i) : change) } : i));
  const edit = (change, tag) => { if (sel) { remember(tag && tag + sel.id); patch(sel.id, change); } };
  const setBg = (change, tag) => { remember(tag); setDoc(d => ({ ...d, bg: { ...d.bg, ...change } })); };
  const resize = (next) => {
    if (next === size) return;
    remember();
    setDoc(d => ({ ...d, size: next, items: d.items.map(i => resized(i, d.size, next)) }));
  };

  useEffect(() => {
    if (document.getElementById('board-fonts')) return;
    const l = document.createElement('link');
    l.id = 'board-fonts'; l.rel = 'stylesheet'; l.href = BOARD_FONT_CSS; l.onload = () => setFontTick(n => n + 1);
    document.head.appendChild(l);
  }, []);
  useEffect(() => { stockReady.then(() => { textSprites.clear(); stickerSprites.clear(); setFontTick(n => n + 1); }); }, []);
  // Canvas does not trigger web font loading, so request the glyphs in use and redraw when they arrive
  const usedText = [...new Set(items.filter(i => i.type === 'text').map(i => i.text).join('') + 'Aa')].sort().join('');
  useEffect(() => {
    let live = true;
    Promise.allSettled(Object.values(BOARD_FONTS).map(f => document.fonts.load(f(20), usedText))).then(() => {
      if (live) { textSprites.clear(); setFontTick(n => n + 1); }
    });
    return () => { live = false; };
  }, [usedText, fontTick === 0]);

  // ── Drawing, with short pick-up / put-down / arrive motions ──
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const paint = () => {
    const c = canvasRef.current; if (!c) return false;
    const pw = Math.round(W * dpr), ph = Math.round(H * dpr), now = performance.now();
    if (c.width !== pw || c.height !== ph) { c.width = pw; c.height = ph; }
    let moving = false;
    renderBoard(c.getContext('2d'), docRef.current, pw / BW, id => {
      const m = motions.current[id]; if (!m) return null;
      const p = Math.min(1, Math.max(0, (now - m.t) / m.ms)), e = 1 - Math.pow(1 - p, 3);
      if (p < 1) moving = true; else if (m.kind !== 'lift') delete motions.current[id];
      if (m.kind === 'arrive') return { grow: 1.22 - 0.22 * e, lift: 1 - e, alpha: Math.min(1, p * 3) };
      const v = m.kind === 'lift' ? e : 1 - e;
      return { grow: 1 + 0.035 * v, lift: v, alpha: 1 };
    });
    return moving;
  };
  const paintRef = useRef(paint); paintRef.current = paint;
  const loop = useRef(0);
  const run = () => { cancelAnimationFrame(loop.current); const f = () => { if (paintRef.current()) loop.current = requestAnimationFrame(f); }; loop.current = requestAnimationFrame(f); };
  const animate = (id, kind, ms, delay = 0) => { if (!calmMotion.matches) { motions.current[id] = { kind, ms, t: performance.now() + delay }; run(); } };
  useEffect(() => { if (active) run(); }, [doc, W, H, dpr, fontTick, active]);

  const hasPhotos = !!bg.custom || items.some(i => i.custom || (i.type === 'photo' && i.sample == null));
  useEffect(() => { // nothing is stored, so warn before a board with photos is lost
    if (!hasPhotos) return;
    const warn = e => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [hasPhotos]);
  useEffect(() => { if (!notice) return; const id = setTimeout(() => setNotice(null), 6000); return () => clearTimeout(id); }, [notice]);

  // ── Cut-outs ──
  // Keep the subject in place when switching between the photo and its cropped cut-out
  const shiftBy = (i, dx, dy) => { const c = Math.cos(i.rot), s = Math.sin(i.rot); return { x: i.x + (dx * c - dy * s) * i.scale, y: i.y + (dx * s + dy * c) * i.scale }; };
  const runCut = async (id, asset, isNew) => {
    setBusy(b => ({ ...b, [id]: true })); setNotice(null);
    try {
      if (!asset.cut) asset.cut = await window.cutOut(asset.src);
      if (!asset.cut) { setNotice('errEmpty'); return; }
      const k = photoUnit(asset,docRef.current.items.find(i=>i.id===id)?.ratio), area = Math.sqrt(asset.cut.canvas.width * asset.cut.canvas.height) / k;
      // A new cut-out sits centred in its slot at a consistent size; an existing photo keeps its subject in place
      if (isNew) patch(id, { cut: true, scale: SIZE_SCALE[docRef.current.size] * Math.min(2.5, 300 / area) });
      else patch(id, i => i.cut ? {} : { ...shiftBy(i, asset.cut.dx / k, asset.cut.dy / k), cut: true, edge: 'white' });
      window.cutOutReady = true;
    } catch (e) { console.warn('cut-out failed', e); setNotice('errCut'); }
    finally { setBusy(b => { const n = { ...b }; delete n[id]; return n; }); }
  };
  const toggleCut = () => {
    if (!sel || busy[sel.id]) return;
    remember();
    if (!sel.cut) { runCut(sel.id, sel.asset); return; }
    const k = photoUnit(sel.asset,sel.ratio);
    patch(sel.id, i => ({ ...shiftBy(i, -sel.asset.cut.dx / k, -sel.asset.cut.dy / k), cut: false }));
  };

  // ── Adding things ──
  const addFiles = async (files, asCut, at, target=null) => {
    const waiting=asCut || at ? [] : target!=null ? [target] : docRef.current.items.filter(i=>i.sample!=null).sort((a,b)=>Number(!!a.protectSample)-Number(!!b.protectSample)).map(i=>i.id);
    const list = [...files]; if (!list.length) return;
    setNotice(null); setPanel(null); setSelId(null);
    let first = true;
    for (const file of list) {
      let data;
      try { data = await readBoardPhoto(file, isMobile ? 1000 : 1400); }
      catch (e) { setNotice('errRead'); continue; }
      if(waiting.length) {
        const id=waiting.shift(), old=docRef.current.items.find(i=>i.id===id);
        if(old){
          if(first) remember();
          const {src}=data.asset;
          const ratio=old.ratio || old.asset.src.width/old.asset.src.height;
          const asset={...data.asset,full:src};
          patch(id,{asset,ratio,cut:false,sample:null,template:false});animate(id,'arrive',350);
          first=false;
          setColors(c=>distinct([...c,...data.colors.slice(0,3).map(paperTone)]).slice(0,7));
          continue;
        }
      }
      const n = asCut ? slot.current.cut++ : slot.current.photo++, slots = asCut ? BOARD_CUT_SLOTS : BOARD_SLOTS;
      const [sx, sy, deg] = slots[n % slots.length], [bw] = BOARD_SIZES[docRef.current.size], id = nextBoardId();
      const item = {
        id, type: 'photo', asset: data.asset, cut: false, seed: id * 97, top: asCut,
        edge: asCut ? 'white' : ['white', 'none', 'film', 'polaroid'][n % 4], fix: asCut ? 'none' : ['none', 'tape', 'none', 'pin'][n % 4],
        accent: '#dccfb6',
        x: at && first ? at.x : sx * bw / 1000, y: at && first ? at.y : boardY(docRef.current.size, sy / 1400), scale: SIZE_SCALE[docRef.current.size] * (asCut ? 0.95 : Math.min(0.96, 410 / (BOARD_UNIT * Math.sqrt(data.asset.src.height / data.asset.src.width)))), rot: deg * Math.PI / 180,
      };
      if (first) remember();
      setItems(cur => { // photos at the back, cut-outs above them, stickers and text on top
        const i = cur.findIndex(o => o.type !== 'photo' || (!asCut && o.top));
        return i < 0 ? [...cur, item] : [...cur.slice(0, i), item, ...cur.slice(i)];
      });
      animate(id, 'arrive', 420);
      first = false;
      setColors(c => { // one swatch per distinct hue
        const out = [...c];
        data.colors.slice(0, 3).filter(x => hexToHsl(x)[1] > 0.14).map(paperTone).forEach(x => { if (!out.some(o => Math.abs(((hexToHsl(o)[0] - hexToHsl(x)[0] + 540) % 360) - 180) < 16)) out.push(x); });
        return out.slice(0, 7);
      });
      if (asCut) runCut(id, data.asset, true);
    }
  };
  const pick = (asCut, id=null) => { replaceId.current=id; wantCut.current=asCut; if(fileRef.current){fileRef.current.multiple=id==null;fileRef.current.click();} };
  const select = (id) => { setSelId(id); setPanel(null); };
  const focusText = () => setTimeout(() => { textRef.current?.focus(); textRef.current?.select(); }, 60);
  // Mount the field within the tap gesture so mobile browsers can open the keyboard.
  const openCaption = id => {
    const show=()=>{setHolding(false);select(id)};
    if(ReactDOM.flushSync)ReactDOM.flushSync(show);else show();
    const input=textRef.current;
    input?.closest('.vb-panel')?.scrollTo(0,0);
    input?.focus({preventScroll:true});
    input?.select();
    if(input)input.scrollTop=0;
  };
  const closeCaption = () => { setTyping(false); select(null); lastTag.current=null; };
  const addText = () => {
    remember();
    const id = nextBoardId();
    setItems(l => [...l, { id, type: 'text', text: t.newText, style: 'plain', font: 'hand', color: getTextColor(bg.color), paper: '#ffffff', x: BW / 2, y: boardY(size, 0.72 + (id % 4) * 0.04), scale: 0.9, rot: -0.02, seed: id * 31 }]);
    animate(id, 'arrive', 380); select(id); focusText();
  };
  const stickerFile=useRef(null),paperFile=useRef(null);
  const [stickerPack,setStickerPack]=useState('all');
  const [personal,storeStickers]=useState([]),[reading,setReading]=useState(false);
  const importMedia=async(files,kind)=>{
    const isPaper=kind==='paper', fresh=[];
    if(!files.length||reading)return;
    setNotice(null);setReading(true);
    try{
      for(const file of files){
        try{
          const {asset}=await readBoardPhoto(file,isPaper?2800:1080,false);
          if(isPaper){
            setBg({pattern:'upload',custom:asset.src});tactile.cue('stamp');break;
          }
          fresh.push({id:nextBoardId(),name:file.name||t.sticker,src:asset.src});
        }catch{setNotice('errRead')}
      }
      if(fresh.length){
        storeStickers(old=>[...fresh,...old]);
        const size=docRef.current.size,[width]=BOARD_SIZES[size],scale=SIZE_SCALE[size];
        // One batch = one undo. Place on top, independently draggable like the built-ins.
        const batch=fresh.map((custom,i)=>({id:nextBoardId(),type:'sticker',kind:'custom',custom,
          x:width*(.50+([0,-.245,.245][i%3])),y:boardY(size,[.50,.31,.69][Math.floor(i/3)%3]),
          scale,rot:0}));
        remember();setItems(list=>[...list,...batch]);
        batch.forEach((it,i)=>animate(it.id,'arrive',330,Math.min(i,5)*40));
        select(batch[0].id);tactile.cue('stamp');
      }
    }finally{setReading(false)}
  };
  const chooseMedia=(e,kind)=>{const files=[...e.target.files];e.target.value='';return importMedia(files,kind)};
  const mediaPicker=kind=><button className="own-upload" disabled={reading}
    onClick={()=>(kind==='sticker'?stickerFile:paperFile).current?.click()}
    onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();importMedia([...e.dataTransfer.files],kind)}}>
    <Icon name="upload" size={18}/>{reading?t.loading:kind==='sticker'?t.uploadSticker:t.uploadPaper}
  </button>;

  const addSticker = (kind,custom=null) => {
    remember();
    const id = nextBoardId(), r = boardRng(id * 13), spot = STICKER_SPOTS[slot.current.sticker++ % STICKER_SPOTS.length];
    const color = getTextColor(bg.color)==='#1c1917' ? INK : '#fff';
    // Start the open frame square to the canvas. Leave room for rotated patch corners.
    const centered = custom || kind === 'scrap-check-frame';
    const scale = SIZE_SCALE[size], rot = centered ? 0 : (r() - .5) * .5;
    const clip = CLIP_KINDS.has(kind) ? objectImages[kind] : null;
    const extent = clip ? Math.max(1,clip.height/clip.width) : 1;
    const margin = (clip || kind.startsWith('scrap-') || kind.startsWith('jot-')) ? Math.ceil(OBJECTS[kind] * scale * extent * .68) : 0;
    const x = centered ? BW/2 : Math.max(margin, Math.min(BW-margin, BW*spot[0]));
    const y = centered ? boardY(size,.5) : Math.max(CLOCK_SPACE[size]+margin, Math.min(BH-margin, boardY(size,spot[1])));
    const stock=kind.startsWith('jot-')?kind.slice(4):'';
    const caption=noteStock[stock]?{type:'text',stock,text:stock==='cotton'?noteCopy[lang]:t.newText,style:'scrap',font:'hand',color:'#172989',paper:'#ffffff',scale:scale*OBJECTS[kind]/400,seed:id}:labelData(kind);
    setItems(l => [...l, {id, type:'sticker', kind, custom, color, x, y, scale, rot,...caption}]);
    animate(id, 'arrive', 380); select(id);
  };
  const remove = () => { if (sel) { remember(); setItems(l => l.filter(i => i.id !== sel.id)); setSelId(null); } };
  const duplicate = () => {
    if (!sel) return;
    remember();
    const id = nextBoardId();
    setItems(l => [...l, { ...sel, id, template:sel.sample!=null, x: sel.x + 40, y: sel.y + 40 }]); animate(id, 'arrive', 320); setSelId(id);
  };
  const reorder = (front) => { if (sel) { remember(); setItems(l => { const r = l.filter(i => i.id !== sel.id); return front ? [...r, sel] : [sel, ...r]; }); } };
  const save = async () => {
    await stockReady;
    const k = isMobile ? 2 : 3, c = makeCanvas(BW * k, BH * k);
    renderBoard(c.getContext('2d'), doc, k);
    archive(c,'board',boardYear(doc.items),'vision-board.png',isMobile);
  };
  saveRef.current = save;

  // ── Pointer: drag to move, handles to scale/rotate, two fingers for all three ──
  const toBoard = (e) => { const r = canvasRef.current.getBoundingClientRect(); return { x: (e.clientX - r.left) / u, y: (e.clientY - r.top) / u }; };
  const pinchOf = (pts) => ({ x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2, d: Math.max(1, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y)), a: Math.atan2(pts[1].y - pts[0].y, pts[1].x - pts[0].x) });
  const onDown = (e) => {
    if ((e.pointerType === 'mouse' && e.button !== 0) || e.target.closest?.('.vb-ghost')) return;
    if(e.target.closest?.('[data-caption]'))e.preventDefault();
    const p = toBoard(e);
    pointers.current[e.pointerId] = p;
    try { stageRef.current.setPointerCapture(e.pointerId); } catch (err) {}
    const pts = Object.values(pointers.current);
    // A text tap keeps its target mounted through pointerup. A second finger
    // can still turn it into a pinch before the inspector has opened.
    const target=gesture.current?.start || sel;
    if (pts.length === 2 && target) {
      select(target.id);
      gesture.current = { kind:'pinch', id:target.id, start:target, from:pinchOf(pts), saved:gesture.current?.saved };
      return;
    }
    if (pts.length > 1) return;
    document.activeElement?.blur?.();
    const handle = e.target.closest?.('[data-handle]')?.dataset.handle;
    if (handle && sel) { gesture.current = { kind: handle, id: sel.id, start: sel, from: p }; return; }
    const hit = hitBoard(items, p.x, p.y, (e.pointerType === 'mouse' ? 2 : 10) / u);
    if (compact && hit && !showPanel) setHolding(true);
    if (hit?.type!=='text' && (hit || !dropHover)) select(hit ? hit.id : null);
    gesture.current = hit ? { kind: 'move', id: hit.id, start: hit, from: p, client:[e.clientX,e.clientY] } : null;
  };
  const onMove = (e) => {
    if (!(e.pointerId in pointers.current)) return;
    if(e.pointerType==='mouse' && !(e.buttons & 1)){onUp(e);return;}
    const p = toBoard(e); pointers.current[e.pointerId] = p;
    const g = gesture.current; if (!g) return;
    const s = g.start;
    if (!g.saved) {
      if (g.kind !== 'pinch' && (g.client?Math.hypot(e.clientX-g.client[0],e.clientY-g.client[1]):Math.hypot(p.x-g.from.x,p.y-g.from.y)*u) < (e.pointerType==='touch'?7:3)) return;
      remember(); g.saved = true; setDragging(true);
      if (g.kind === 'move') { select(g.id); animate(g.id, 'lift', 160); }
    }
    const fit = v => Math.max(0.12, Math.min(6, v));
    if (g.kind === 'move') patch(g.id, { x: s.x + p.x - g.from.x, y: s.y + p.y - g.from.y });
    else if (g.kind === 'scale') patch(g.id, { scale: fit(s.scale * Math.hypot(p.x - s.x, p.y - s.y) / Math.max(1, Math.hypot(g.from.x - s.x, g.from.y - s.y))) });
    else if (g.kind === 'rotate') {
      let r = s.rot + Math.atan2(p.y - s.y, p.x - s.x) - Math.atan2(g.from.y - s.y, g.from.x - s.x);
      const q = Math.round(r / (Math.PI / 2)) * Math.PI / 2;
      patch(g.id, { rot: Math.abs(r - q) < 0.035 ? q : r }); // settle when nearly straight
    } else {
      const pts = Object.values(pointers.current); if (pts.length < 2) return;
      const n = pinchOf(pts);
      patch(g.id, { x: s.x + n.x - g.from.x, y: s.y + n.y - g.from.y, scale: fit(s.scale * n.d / g.from.d), rot: s.rot + n.a - g.from.a });
    }
  };
  const onUp = (e) => {
    if(!(e.pointerId in pointers.current))return;
    delete pointers.current[e.pointerId];
    const g = gesture.current;
    const tapCaption = e.type==='pointerup' && !g?.saved && g?.kind==='move' && g.start.type==='text' && tapToEdit;
    gesture.current=null;
    if (tapCaption) openCaption(g.id);
    else if (!Object.keys(pointers.current).length) setHolding(false);
    if (g && motions.current[g.id]?.kind === 'lift') animate(g.id, 'settle', 240);
    if (g && dragging && e.type!=='pointercancel') tactile.cue('stamp');
    setDragging(false);
  };

  // Shortcuts, ignored while typing
  const keyRef = useRef(null);
  keyRef.current = (e) => {
    if (!active || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z' && !e.shiftKey) { e.preventDefault(); undo(); return; }
    if (e.key === 'Escape') { select(null); return; }
    if (!sel) return;
    const step = e.shiftKey ? 20 : 4, move = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (move) { e.preventDefault(); edit(i => ({ x: i.x + move[0], y: i.y + move[1] }), 'nudge'); }
    else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); remove(); }
  };
  useEffect(() => { const h = e => keyRef.current(e); window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h); }, []);

  // ── Panels ──
  const act = (icon, label, fn, text) => <button className="btn btn-bare" onClick={fn} title={label} aria-label={label}><Icon name={icon} size={18} />{text && label}</button>;
  const quick = sel && (
    <React.Fragment>
      {sel.type === 'photo' && (busy[sel.id] ? <span className="btn">{t.cutting}</span> : act('cut', sel.cut ? t.whole : t.cutout, toggleCut, true))}
      {act('front', t.front, () => reorder(true))}{act('back', t.back, () => reorder(false))}{act('copy', t.dup, duplicate)}{act('trash', t.del, remove)}
    </React.Fragment>
  );
  const switchLayout = id => {
    if(id===doc.layout){select(null);return;}
    remember();
    const next=starterBoard(lang, id);
    const photos=items.filter(it=>it.type==='photo' && it.sample==null && !it.cut && !it.top);
    const used=new Set();
    const delayLead=next.items.some(i=>i.protectSample) && photos.length<next.items.filter(i=>i.type==='photo').length;
    const converted=next.items.map(it=>{
      const proto=resized(it,'post',size);
      if(it.type!=='photo'||!photos.length||(delayLead&&it.protectSample))return proto;
      const photo=photos.shift(); used.add(photo.id);
      return {...proto, id:photo.id,asset:{...photo.asset,full:photo.asset.src},sample:null,template:false};
    });
    const extras=items.filter(it=>!it.template && !used.has(it.id)).map(it=>({...it,anchor:null}));
    const paper=bg.pattern==='upload'?bg:{...next.bg,custom:bg.custom};
    setDoc({...next,bg:paper,size,items:[...converted,...extras]}); select(null);
  };
  const thumbs = (key, ids, prefix, make) => <div className="thumbs" style={ids.length === 4 ? { gridTemplateColumns: 'repeat(4, 1fr)' } : undefined}>{ids.map(id => <Thumb key={id} label={t[prefix + id]} on={sel[key] === id} onClick={() => edit({ [key]: id })} item={make(id)} />)}</div>;
  const restyle = style => {
    if(style==='press' && sel.style!=='press' && sel.paper==='#ffffff'){
      return /^\d{4}$/.test(sel.text) ? {style,paper:'#181514',color:'#fff6e3'} : {style,paper:'#95893d',color:'#ffb2b9'};
    }
    return {style, ...(style==='receipt'?{font:'mono'}:{}), ...(style!=='plain' && getTextColor(sel.paper)===getTextColor(sel.color) ? {color:getTextColor(sel.paper)} : {})};
  };
  let body = null;
  if(panel==='layouts') body=<Section label={t.layouts} action={<button className="direct-paper" disabled={reading} onClick={()=>paperFile.current?.click()}><Icon name="upload" size={15}/>{reading?t.loading:t.uploadPaper}</button>}><div className="layout-list" data-size={size}>
    {BOARD_LAYOUTS.map(id=><LayoutThumb key={id} id={id} size={size} lang={lang} tick={fontTick} active={doc.layout===id} onClick={()=>switchLayout(id)} label={t[id]}/>)}
  </div></Section>;
  else if(panel==='text'){
    const sorted=items.filter(it=>it.type==='text').sort((a,b)=>
      Number(b.stock==='cotton')-Number(a.stock==='cotton')||boardSprite(b).cw*b.scale-boardSprite(a).cw*a.scale);
    body=<Section label={lang==='cn'?'编辑文字':'Edit text'}
      action={<button className="direct-paper" onClick={addText}><Icon name="plus" size={16}/>{lang==='cn'?'添加文字':'Add text'}</button>}>
      <div className="caption-list">{sorted.map(it=>
        <button type="button" key={it.id} onClick={()=>openCaption(it.id)}>
          <i style={{background:it.style==='plain'?bg.color:it.paper,color:it.color,font:BOARD_FONTS[it.font](18)}}>Aa</i>
          <span>{it.stock==='cotton'&&<small>{lang==='cn'?'手写稿':'Handwritten note'}</small>}
            <strong>{it.text.replace(/\s+/g,' ').trim()||(lang==='cn'?'空白文字':'Blank text')}</strong></span>
          <b aria-hidden="true">›</b>
        </button>)}</div>
    </Section>
  }
  else if (panel === 'sticker') {
    const collections = [
      ...SCRAP_PACKS.map(pack => ({id:pack.id, label:pack[lang], entries:pack.items})),
      {id:'ink',label:t.marks,entries:['paper-star', ...Object.keys(PEN_MARKS)]},
      {id:'objects',label:t.objects,entries:OTHER_OBJECTS}
    ];
    const options = [{id:'all',label:t.allStickers},{id:'clips',label:t.clips},...collections];
    const sections = [
      ...CLIP_GROUPS.map(group => ({id:group.id, category:'clips', label:group[lang], entries:group.items})),
      ...collections
    ];
    body = <div className="sticker-picker">
      {mediaPicker('sticker')}
      <div className="sticker-filters" lang={lang==='cn'?'zh':'en'} role="group" aria-label={t.sticker}>
        {options.map(({id,label})=><button key={id} type="button" aria-pressed={stickerPack===id}
          onClick={e=>{setStickerPack(id);e.currentTarget.closest('.vb-panel')?.scrollTo?.(0,0)}}>{label}</button>)}
      </div>
      {stickerPack==='all' && !!personal.length && <Section label={t.personal}><div className="thumbs">
        {personal.map(c=><Thumb key={c.id} label={c.name} tick={false} onClick={()=>addSticker('custom',c)} item={{type:'sticker',kind:'custom',custom:c}}/>)}
      </div></Section>}
      {sections.filter(pack=>stickerPack==='all'||(pack.category||pack.id)===stickerPack).map(({id,label,entries})=>
        <Section key={id} label={label} value={entries.length}>
          <div className="thumbs">{entries.map(entry=>{
            const kind=typeof entry==='string'?entry:entry.kind;
            return <Thumb key={kind} label={entry[lang] || kind.replace(/^pin-/,'')} tick={false} size={53}
              onClick={()=>addSticker(kind)} item={{type:'sticker',kind,color:INK}}/>;
          })}</div>
        </Section>)}
    </div>;
  }

  else if (panel === 'bg') body = (
    <React.Fragment>
      {mediaPicker('paper')}
      {bg.custom&&<div className="user-paper"><PatternThumb bg={{...bg,pattern:'upload'}} label={t.ownPaper} on={bg.pattern==='upload'} onClick={()=>setBg({pattern:'upload'})}/><button className="btn btn-bare" onClick={()=>setBg({custom:null,...(bg.pattern==='upload'?{pattern:'plain'}:{})})}><Icon name="trash" size={15}/>{t.clearPaper}</button></div>}
      <Section label={t.scene}><div className="thumbs">{SCENES.map(p => <PatternThumb key={p} bg={{ ...bg, pattern: p }} label={t['p_' + p]} on={bg.pattern === p} onClick={() => setBg({ pattern: p })} />)}</div></Section>
      <Section label={t.color}><ColorPicker label={t.color} color={bg.color} palette={swatches} onChange={color => setBg({ color, ...((bg.pattern==='upload'||SCENES.includes(bg.pattern)) ? { pattern: 'plain' } : {}) }, 'bg')} /></Section>
      <Section label={t.pattern}><div className="thumbs">{['plain', 'dots', 'grid', 'wash'].map(p => <PatternThumb key={p} bg={{ ...bg, pattern: p }} label={t['p_' + p]} on={bg.pattern === p} onClick={() => setBg({ pattern: p })} />)}</div></Section>
    </React.Fragment>
  );
  else if (panel === 'size') body = (
    <React.Fragment>
      <Section label={t.size}><div className="thumbs">{Object.entries(BOARD_SIZES).map(([id, [w, h]]) => (
        <button key={id} className="thumb" aria-pressed={size === id} onClick={() => resize(id)}>
          <span style={{ height: 52, display: 'flex', alignItems: 'center' }}><i style={{ display: 'block', width: 46 * w / Math.max(w, h), height: 46 * h / Math.max(w, h), borderRadius: id === 'phone' ? 6 : 3, border: '1.7px solid currentColor' }} /></span>
          <span>{t['z_' + id]}</span>
        </button>))}</div></Section>
      {size !== 'post' && <div className="sec-top"><span>{t.preview}</span><Switch on={preview} onChange={setPreview} label={t.preview} /></div>}
    </React.Fragment>
  );
  else if (sel?.type === 'photo') {
    const mini = { ...sel, asset: miniAsset(sel.asset) };
    body = (
      <React.Fragment>
        <button className="btn btn-field" disabled={!!busy[sel.id]} onClick={()=>pick(false,sel.id)}><Icon name="photo"/>{t.replace}</button>
        {sel.asset.full && !sel.cut && <button className="btn btn-bare" onClick={()=>edit({ratio:null,asset:{src:sel.asset.full,sprites:{},cut:null}})}>{t.whole}</button>}
        <Section label={t.frame}>{thumbs('edge', sel.cut ? ['none', 'white'] : ['none', 'white', 'polaroid', 'film', 'stamp', 'torn'], 'f_', edge => ({ ...mini, edge, fix: 'none' }))}</Section>
        {!sel.cut && <Section label={t.fix}><Choice wide label={t.fix} value={sel.fix} onChange={fix => edit({ fix })} options={['none', 'tape', 'pin', 'clip', 'peg'].map(x => [x, t['x_' + x]])} /></Section>}
        {!sel.cut && sel.fix === 'tape' && <Section label={t.color}><ColorPicker label={t.color} color={sel.accent} palette={swatches} onChange={accent => edit({ accent }, 'accent')} /></Section>}
      </React.Fragment>
    );
  } else if (sel?.type === 'sticker') body = !sel.custom && !OBJECTS[sel.kind] && <Section label={t.color}><ColorPicker label={t.color} color={sel.color} palette={swatches} onChange={color => edit({ color }, 'color')} /></Section>;
  else if (sel) body = (
    <React.Fragment>
      {tapToEdit && <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:-12}}>
        <label htmlFor="board-caption" style={{fontSize:13,color:'var(--soft)'}}>{lang==='cn'?'编辑文字':'Edit text'}</label>
        <button className="btn btn-bare" style={{minHeight:32,padding:'0 6px',fontSize:14}} onPointerDown={e=>e.preventDefault()} onClick={closeCaption}>{lang==='cn'?'完成':'Done'}</button>
      </div>}
      <textarea id={tapToEdit?'board-caption':undefined} ref={textRef}
        onKeyDown={e=>{if(tapToEdit && !e.nativeEvent.isComposing && (e.key==='Escape'||(e.key==='Enter'&&(e.metaKey||e.ctrlKey)))){e.preventDefault();closeCaption()}}} className="field" value={sel.text} rows={Math.min(keyboardOpen?Math.max(2,Math.floor((sheetH-100)/22)):6,Math.max(2,sel.text.split('\n').length))} aria-label={t.content} style={{ fontSize: 16 }}
        onChange={e => edit({ text: e.target.value, limit:sel.heightLimit?sel.limit:null, template:false }, 'text')} onFocus={() => setTyping(true)} onBlur={() => setTyping(false)} />
      {sel.style!=='press' && <Section label={t.font}><Choice wide label={t.font} value={sel.font} onChange={font => edit({ font })} options={(sel.font==='mono'?['hand','sans','serif','mono']:['hand','sans','serif']).map(f => [f, t[f]])} /></Section>}
      <Section label={t.style} action={<button className="style-more" aria-expanded={expandedFor===sel.id} onClick={()=>setExpandedFor(expandedFor===sel.id?null:sel.id)}>{expandedFor===sel.id?(lang==='cn'?'收起':'Less'):(lang==='cn'?'更多':'More')}</button>}><div className="thumbs" style={{ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' }}>{(expandedFor===sel.id?['plain','tape','card','scrap','oval','press','poster','receipt','lab','gloss']:['plain','tape','card',['plain','tape','card'].includes(sel.style)?'scrap':sel.style]).map(style => <Thumb size={41} key={style} label={t['s_' + style]} on={sel.style === style} onClick={() => edit(restyle(style))} item={{ ...sel, ...restyle(style),kind:null, text: 'Aa', seed: 21 }} />)}</div></Section>
      {sel.style==='scrap' && sel.stock && <Section label={lang==='cn'?'纸张质感':'Paper texture'}>
        <div className="thumbs" style={{gridTemplateColumns:'repeat(4,minmax(0,1fr))'}}>{Object.keys(noteStock).map(stock=>
          <Thumb key={stock} size={40} on={sel.stock===stock} label={SCRAP_PACKS.find(p=>p.id==='jot').items.find(i=>i.kind==='jot-'+stock)[lang]}
            item={{type:'sticker',kind:'jot-'+stock}} onClick={()=>edit({stock})}/>)}</div></Section>}
      {<Section label={t.color}><ColorPicker label={t.color} color={sel.color} palette={swatches} onChange={color => edit({ color }, 'color')} /></Section>}
      {/tape|card|receipt|oval|scrap|press|lab|gloss|poster/.test(sel.style) && <Section label={t.paper}><ColorPicker label={t.paper} color={sel.paper} palette={['#ffffff', ...swatches]} onChange={paper => edit({ paper }, 'paper')} /></Section>}
    </React.Fragment>
  );

  // ── Overlays on the board ──
  const boxOf = (it) => { const s = boardSprite(it); return { position: 'absolute', left: it.x * u, top: it.y * u, width: s.cw * it.scale * u, height: s.ch * it.scale * u, transform: `translate(-50%,-50%) rotate(${it.rot}rad)` }; };
  let quickAt = null;
  if (sel && !compact && !dragging) {
    const s = boardSprite(sel), hw = s.cw * sel.scale * u / 2, hh = s.ch * sel.scale * u / 2, c = Math.abs(Math.cos(sel.rot)), n = Math.abs(Math.sin(sel.rot));
    const half = hw * n + hh * c, mid = boardTop + sel.y * u, above = mid - half - 60, below = mid + half + 50;
    quickAt = { left: Math.max(130, Math.min(viewW - 130, left + sel.x * u)), top: above >= 4 ? above : below + 44 < stageH - dockH ? below : 8 };
  }
  const tools = [['layouts'],['photo', () => pick(false)], ['cut', () => pick(true)], ['text',tapToEdit?null:addText], ['sticker'], ['bg'], ['size']];

  return (
    <div className={'vb' + (compact ? ' compact' : '')} style={{ display: active ? 'block' : 'none', height: stageH }}>
      <input className="hidden" ref={stickerFile} data-media="sticker" type="file" accept="image/*" multiple onChange={e=>chooseMedia(e,"sticker")}/>
      <input className="hidden" ref={paperFile} data-media="paper" type="file" accept="image/*" onChange={e=>chooseMedia(e,"paper")}/>
      <input ref={fileRef} type="file" accept="image/*" multiple className="hidden" onChange={e => { const f = [...e.target.files]; e.target.value = ''; addFiles(f, wantCut.current, undefined, replaceId.current); replaceId.current=null; }} />
      <div ref={stageRef} className="vb-stage" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} onLostPointerCapture={onUp}
        onDoubleClick={() => { if (sel?.type === 'text') focusText(); else if(sel?.type==='photo' && !busy[sel.id]) pick(false,sel.id); }}
        onDragOver={e => { e.preventDefault(); setDropHover(true); }} onDragLeave={() => setDropHover(false)}
        onDrop={e => { e.preventDefault(); setDropHover(false); addFiles(e.dataTransfer.files, false, toBoard(e)); }}>
        <div className="vb-board" style={{ left, top: boardTop, width: W, height: H }}>
          <canvas ref={canvasRef} className="main" role="img" aria-label="Vision board" style={{ width: W, height: H, cursor: dragging ? 'grabbing' : sel ? 'grab' : 'default' }} />
          {active && fontTick>0 && tapToEdit && !sel && !panel && !preview && items.filter(i=>i.type==='text').map(it=>{
            const name=(lang==='cn'?'编辑文字':'Edit text')+' · '+it.text.replace(/\s+/g,' ');
            return <button type="button" data-caption="" key={it.id} aria-label={name} title={name}
              style={{...boxOf(it),cursor:'text',background:'transparent',padding:0,border:0}}
              onClick={e=>{if(e.detail===0)openCaption(it.id)}}/>;
          })}
          {!items.length && <button className="vb-ghost" onClick={()=>pick(false)} style={{left:'50%',top:'50%',transform:'translate(-50%,-50%) rotate(-3deg)',width:Math.min(W*.43,160),height:Math.min(H*.27,182)}}><Icon name="plus"/>{t.ghost}</button>}
          {preview && size !== 'post' && <WallpaperPreview light={bg.pattern==='cork'||(bg.pattern==='plain' && ((doc.layout==='coast'&&size!=='phone')||doc.layout==='empty') && getTextColor(bg.color)==='#1c1917')} kind={size} u={u} lang={lang} />}
          {items.filter(i => busy[i.id]).map(i => <div key={i.id} className="pointer-events-none flex items-center justify-center" style={boxOf(i)}><span className="pill">{t.cutting}</span></div>)}
          {sel && (
            <div className="pointer-events-none" style={{ ...boxOf(sel), outline: '1.5px solid var(--ink)', borderRadius: 2, opacity: dragging && gesture.current?.kind === 'move' ? 0 : 1 }}>
              {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([x, y]) => <div key={`${x}${y}`} data-handle="scale" className="knob" style={{ left: `calc(${x * 100}% - 18px)`, top: `calc(${y * 100}% - 18px)`, cursor: x === y ? 'nwse-resize' : 'nesw-resize' }}><i /></div>)}
              <div data-handle="rotate" className="knob turn" style={{ left: 'calc(50% - 18px)', bottom: -46, cursor: 'grab' }}><i><Icon name="turn" size={14} /></i></div>
            </div>
          )}
          {dropHover && <div className="veil">{t.drop}</div>}
        </div>
      </div>
      {quickAt && <div className="quick glass" style={quickAt}>{quick}</div>}
      {(notice || (Object.keys(busy).length > 0 && !window.cutOutReady)) && <div className="toast" role="status">{t[notice || 'firstCut']}</div>}
      {compact && !keyboardOpen && <div className="vb-bar">
        <button className="btn btn-bare" onClick={undo} disabled={!canUndo} aria-label={t.undo}><Icon name="undo" /></button>
        <button className="btn btn-main" onClick={save}><Icon name="save" size={18} />{t.save}</button>
      </div>}
      {showPanel && (body || compact) && <aside key={panel || sel.type} className="vb-panel glass no-scrollbar" style={compact ? { height: sheetH, bottom: keyboardOpen ? 0 : dockH } : undefined}>
        {compact && !panel && !keyboardOpen && <div className="quick">{quick}</div>}{body}
      </aside>}
      {!keyboardOpen && <nav className="dock glass" style={!compact ? { left: left + W / 2 } : undefined}>
        {tools.map(([id, fn]) => <button key={id} aria-pressed={fn ? undefined : panel === id} onClick={fn || (() => { setSelId(null); setPanel(p => p === id ? null : id); })}><Icon name={{ bg: 'drop' }[id] || id} size={25} />{id==='bg'?t.bgLabel:t[id]}</button>)}
        {!compact && <button onClick={undo} disabled={!canUndo} style={{ opacity: canUndo ? 1 : 0.4 }}><Icon name="undo" />{t.undo}</button>}
      </nav>}
    </div>
  );
}

function PatternThumb({ bg, label, on, onClick }) {
  const ref = useRef(null);
  useEffect(() => { const x = ref.current.getContext('2d'); x.setTransform(0.5, 0, 0, 0.5, 0, 0); paintBackground(x, bg, 224, 224); });
  return <button className="thumb" aria-pressed={on} onClick={onClick}><canvas ref={ref} width={112} height={112} style={{ width: 54, height: 54, borderRadius: 9 }} /><span>{label}</span></button>;
}

// Shows what a lock screen or desktop would cover. Never exported.
function WallpaperPreview({ kind, u, lang, light }) {
  const base = { position: 'absolute', inset: 0, pointerEvents: 'none', color: light?'#28231e':'#fff', textShadow: '0 1px 8px rgba(30,28,25,0.55)' };
  if (kind === 'phone') return (
    <div style={{ ...base, textAlign: 'center', paddingTop: 116 * u }}>
      <div style={{ fontSize: 44 * u, fontWeight: 500 }}>{new Date().toLocaleDateString(lang === 'cn' ? 'zh-CN' : 'en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</div>
      <div style={{ fontSize: 169 * u, fontWeight: 600, lineHeight: 1 }}>9:41</div>
    </div>
  );
  return (
    <div style={base}>
      <div style={{ height: 28 * u, background: 'rgba(255,255,255,0.45)' }} />
      <div style={{ position: 'absolute', bottom: 14 * u, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 12 * u, padding: 10 * u, borderRadius: 22 * u, background: 'rgba(255,255,255,0.45)' }}>
        {MATTE.concat(MATTE.slice(0, 3)).map((c, i) => <i key={i} style={{ width: 54 * u, height: 54 * u, borderRadius: 13 * u, background: c }} />)}
      </div>
    </div>
  );
}
