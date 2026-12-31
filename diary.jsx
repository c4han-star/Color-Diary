// Daily entries have two monthly views. Vision boards are indexed by year.
const DT={
  "en": {
    "title": "My diary",
    "cal": "By date",
    "album": "All entries",
    "add": "Write today",
    "today": "Today",
    "save": "Save entry",
    "discardBtn": "Discard",
    "cancel": "Cancel",
    "done": "Done",
    "discard": "Discard changes?",
    "remove": "Delete entry",
    "sure": "Delete this entry?",
    "yes": "Delete",
    "keep": "Keep editing",
    "empty": "Add a memory",
    "photo": "Add a photo",
    "change": "Change photo",
    "clear": "Remove photo",
    "note": "What would you like to remember?",
    "error": "Could not read this photo. Try a JPG or PNG.",
    "storage": "Could not save in this browser. Free some space or allow site storage and retry.",
    "local": "Saved in this browser",
    "failed": "Local storage unavailable. Allow site storage to save entries.",
    "new": "New entry",
    "edit": "Edit entry",
    "loading": "Opening…",
    "prev": "Previous month",
    "next": "Next month",
    "before": "Previous spread",
    "after": "Next spread",
    "example": "Sample pages",
    "exit": "My pages",
    "image": "Save image",
    "hint": "Pick a date to write. Your saved covers appear here too.",
    "sampleHint": "Sample entries · Switch views to see the same month.",
    "day": "day",
    "days": "days",
    "saveFail": "Could not finish loading the photos.",
    "date": "Go to month",
    "saveCopy": "Download photo",
    "read": "On this page",
    "retry": "Retry",
    "vision": "Vision boards",
    "cover": "Cover",
    "memory": "Note",
    "board": "Vision board",
    "year": "Year",
    "addBoard": "Upload a board",
    "boardHint": "Boards you save in the editor will appear here automatically.",
    "boardNote": "What do you want to make room for this year?",
    "priorYear": "Previous year",
    "nextYear": "Next year",
    "chooseYear": "Choose a year",
    "view": "View",
    "openPhoto": "Enlarge photo",
    "more": "Add another entry",
    "savedCover": "Cover added to your diary",
    "savedBoard": "Added to Vision Board ",
    "failArchive": "Couldn’t add to your diary. Check browser storage.",
    "saved": "Saved in this browser",
    "saveBoard": "Save board",
    "back": "Back",
    "boardRemove": "Delete this board from your diary?",
    "group": "Entries for this day"
  },
  "cn": {
    "title": "日记本",
    "cal": "按日期看",
    "album": "全部记录",
    "add": "写今天",
    "today": "今天",
    "save": "保存日记",
    "discardBtn": "放弃修改",
    "cancel": "取消",
    "done": "完成",
    "discard": "放弃刚才的修改吗？",
    "remove": "删除日记",
    "sure": "删除这篇日记吗？",
    "yes": "删除",
    "keep": "继续编辑",
    "empty": "记下这一刻",
    "photo": "添加照片",
    "change": "换张照片",
    "clear": "移除照片",
    "note": "今天有什么想记住的？",
    "error": "无法读取这张照片，请试试 JPG 或 PNG。",
    "storage": "保存失败，请检查浏览器的可用空间和存储权限，然后重试。",
    "local": "日记保存在此浏览器",
    "failed": "无法使用本地存储，请允许浏览器存储后再保存。",
    "new": "写日记",
    "edit": "编辑日记",
    "loading": "翻开日记…",
    "prev": "上个月",
    "next": "下个月",
    "before": "上一页",
    "after": "下一页",
    "example": "示例页",
    "exit": "我的日记",
    "image": "保存图片",
    "hint": "点日期写日记，保存的封面也会出现在这里。",
    "sampleHint": "示例记录 · 换个视图看看同一个月",
    "day": "天",
    "days": "天",
    "saveFail": "照片未能全部加载。",
    "date": "选择月份",
    "saveCopy": "下载照片",
    "read": "本页记录",
    "retry": "重试",
    "vision": "年度愿景册",
    "cover": "封面",
    "memory": "记录",
    "board": "愿景板",
    "year": "年份",
    "addBoard": "上传愿景板",
    "boardHint": "在编辑器里保存的愿景板，会按年份自动收进这里。",
    "boardNote": "这一年，你想把时间留给什么？",
    "priorYear": "上一年",
    "nextYear": "下一年",
    "chooseYear": "选择年份",
    "view": "查看",
    "openPhoto": "放大查看",
    "more": "再记一篇",
    "savedCover": "封面已收入今日日记",
    "savedBoard": "已收入愿景册 ",
    "failArchive": "未能存入日记，请检查浏览器存储空间和权限。",
    "saved": "已保存在此浏览器",
    "saveBoard": "保存愿景板",
    "back": "返回",
    "boardRemove": "从愿景册删除这张愿景板吗？",
    "group": "当天的记录"
  }
};
const padDay=n=>String(n).padStart(2,'0');
const localDay=d=>d.getFullYear()+'-'+padDay(d.getMonth()+1)+'-'+padDay(d.getDate());
const dayDate=s=>new Date(s+'T12:00:00');
function moveMonth(key,offset){
  const d=dayDate(key+'-01');d.setMonth(d.getMonth()+offset);return localDay(d).slice(0,7);
}
function monthInfo(key){
  const d=dayDate(key+'-01'),first=d.getDay();d.setMonth(d.getMonth()+1,0);
  return {first,count:d.getDate(),rows:Math.max(5,Math.ceil((first+d.getDate())/7)),month:d.getMonth()+1,year:d.getFullYear(),name:d.toLocaleString('en-US',{month:'long'})};
}
Object.assign(ICONS,{
 openBook:'M12 6Q7 3 2 5L2.5 19Q7 17 12 20Q16 17 22 19L21.5 5Q16 3 12 6L12 20',
 sparkBook:'M12 2L15 9L22 10L16.6 15L18 22L11.7 18.5L5 22L7 14.8L2 9.8L9 9Z',
 monthGrid:'M3 6Q3 4 5 4H19Q21 4 21 6V19Q21 21 19 21H5Q3 21 3 19ZM3 9H21M8 2V6M16 2V6M8 13H9M14 13H15M8 17H9',
 prints:'M3 5H9V11H3ZM14 5H21M14 9H19M3 14H9V20H3ZM14 14H21M14 18H19',
 uploadPrint:'M12 16V3M6.5 8.5L12 3L17.5 8.5M3 15L3.5 21L20.5 20.8L21 15'
});

function boardYear(items=[],now=new Date()){
  const caption=items.filter(i=>i.type==='text'&&i.text).sort((a,b)=>b.scale-a.scale).find(i=>/\b(?:19|20|21)\d{2}\b/.test(i.text));
  return caption?caption.text.match(/\b(?:19|20|21)\d{2}\b/)[0]:String(now.getFullYear()+(now.getMonth()>=9?1:0));
}
function archivePrint(c,kind,year,note=''){
  const k=Math.min(1,2048/Math.max(c.width,c.height)),out=makeCanvas(Math.max(1,Math.round(c.width*k)),Math.max(1,Math.round(c.height*k)));
  const p=out.getContext('2d');p.imageSmoothingQuality='high';p.drawImage(c,0,0,out.width,out.height);
  const photo=out.toDataURL('image/webp',.93);if(!photo.startsWith('data:image/'))throw Error('No image');
  return diaryRepo.save({date:localDay(new Date()),kind,year,photo,note});
}
// Retain the v1 'days' store and all existing keys. New items share a date prefix,
// not a primary key. Annual prints have their own range, independent of creation date.
const diaryRepo=(()=>{
  const prefix='color-diary.day.v1.';
  let opening;
  function open(){
    if(!opening)opening=new Promise((resolve,reject)=>{
      const request=indexedDB.open('color-diary-personal',1);
      request.onupgradeneeded=()=>request.result.createObjectStore('days',{keyPath:'date'});
      request.onsuccess=()=>{const db=request.result;db.onversionchange=()=>{db.close();opening=null};resolve(db)};
      request.onerror=()=>reject(request.error);request.onblocked=()=>reject(new Error('Database unavailable'));
    }).catch(()=>{opening=null;return null});
    return opening;
  }
  const unpack=row=>({...row,key:row.date,date:row.day||row.date,kind:row.kind||'memory',note:row.note||''});
  const summarize=(rows,keys)=>({list:rows.map(unpack),years:[...new Set(keys.filter(k=>k.startsWith('V')).map(k=>k.slice(1,5)))].sort()});
  async function act(mode,value,oldKey){
    const read=mode==='read',db=await open(),stem=read?value+'-':'';
    if(!db){
      if(read){
        const keys=Object.keys(localStorage).filter(k=>k.startsWith(prefix)).map(k=>k.slice(prefix.length)).sort();
        return summarize(keys.filter(k=>k.startsWith(stem)).map(k=>JSON.parse(localStorage.getItem(prefix+k))),keys);
      }
      if(mode==='save')localStorage.setItem(prefix+value.date,JSON.stringify(value));
      if(oldKey&&oldKey!==value?.date)localStorage.removeItem(prefix+oldKey);
      return;
    }
    return new Promise((resolve,reject)=>{
      const tx=db.transaction('days',read?'readonly':'readwrite'),store=tx.objectStore('days');
      let records,years;
      tx.oncomplete=()=>resolve(read?summarize(records.result,years?.result||[]):undefined);
      tx.onabort=tx.onerror=()=>reject(tx.error||new Error('Transaction failed'));
      if(read){
        records=store.getAll(IDBKeyRange.bound(stem,stem+'\uffff'));
        years=store.getAllKeys?.(IDBKeyRange.bound('V','V\uffff'));
      }else{
        if(mode==='save')store.put(value);
        if(oldKey&&oldKey!==value?.date)store.delete(oldKey);
      }
    });
  }
  let lastPrint=0;
  function makeRow({key,date,kind='memory',year,photo,note}){
    // Keep insertion order even when two saves share a millisecond.
    lastPrint=Math.max(Date.now(),lastPrint+1);
    const uid=lastPrint+'-'+Math.random().toString(36).slice(2,10);
    const stem=kind==='board'?'V'+year+'-':date;
    const id=key?.startsWith(stem)?key:stem+'~'+uid;
    return {date:id,day:date,kind,year,photo,note};
  }
  async function save(input){
    const row=makeRow(input),key=input.key;
    await act('save',row,key);
    return unpack(row);
  }
  // Backups use the same active store as the two books. Never serialize
  // unrelated site storage, DOM images, or the demonstration entries.
  const portable=row=>{
    const v=unpack(row);
    return {date:v.date,kind:v.kind,...(v.kind==='board'?{year:String(v.year)}:{}),note:v.note,photo:v.photo||''};
  };
  const fallbackRows=()=>Object.keys(localStorage).filter(k=>k.startsWith(prefix)).sort()
      .map(k=>portable(JSON.parse(localStorage.getItem(k))));
  const snapshot=async()=>{
    const db=await open();
    if(!db)return fallbackRows();
    const rows=await new Promise((resolve,reject)=>{
      const tx=db.transaction('days','readonly'),all=tx.objectStore('days').getAll();
      tx.oncomplete=()=>resolve(all.result);
      tx.onabort=tx.onerror=()=>reject(tx.error||Error('storage'));
    });
    return rows.map(portable);
  };
  function restorePlan(current,entries){
    // Compare content and multiplicity. Two identical notes intentionally
    // saved twice still come back twice, even after importing the file again.
    const matches=new Map(),pending=[];
    const group=v=>JSON.stringify([v.date,v.kind,v.year,v.note]);
    for(const v of current){
      const key=group(v);
      if(!matches.has(key))matches.set(key,new Map());
      const photos=matches.get(key);
      photos.set(v.photo,(photos.get(v.photo)||0)+1);
    }
    for(const v of entries){
      const photos=matches.get(group(v)),n=photos?.get(v.photo)||0;
      if(n)photos.set(v.photo,n-1);else pending.push(v);
    }
    return pending;
  }
  async function restore(entries){
    const db=await open();
    if(!db){
      const fresh=restorePlan(fallbackRows(),entries).map(makeRow);
      const added=[];
      try{
        for(const row of fresh){
          const key=prefix+row.date;
          if(localStorage.getItem(key)!=null)throw Error('collision');
          localStorage.setItem(key,JSON.stringify(row));added.push(key);
        }
      }catch(err){
        for(const key of added)localStorage.removeItem(key);
        throw err;
      }
      return fresh.map(unpack);
    }
    // Recheck inside the write transaction in case another tab saved a note
    // after preview. add() never replaces an existing key, even on a collision.
    return new Promise((resolve,reject)=>{
      const tx=db.transaction('days','readwrite'),store=tx.objectStore('days'),all=store.getAll();
      let fresh;
      tx.onabort=()=>reject(tx.error||Error('restore'));
      tx.oncomplete=()=>resolve(fresh.map(unpack));
      all.onsuccess=()=>{
        try{
          fresh=restorePlan(all.result.map(portable),entries).map(makeRow);
          for(const row of fresh)store.add(row);
        }catch{tx.abort()}
      };
    });
  }
  return {read:key=>act('read',key),save,remove:key=>act('remove',null,key),snapshot,restorePlan,restore};
})();

function makeDiaryBackup(entries){
  const meta={format:'Color-Diary',version:1,createdAt:new Date().toISOString()};
  const parts=[JSON.stringify(meta).slice(0,-1)+',"entries":['];
  entries.forEach((entry,i)=>{if(i)parts.push(',');parts.push(JSON.stringify(entry))});
  parts.push(']}');
  return new Blob(parts,{type:'application/json'});
}
async function readDiaryBackup(file){
  const parsed=JSON.parse(await file.text());
  if(parsed?.format!=='Color-Diary'||parsed.version!==1||!Array.isArray(parsed.entries)||
    typeof parsed.createdAt!=='string'||!Number.isFinite(Date.parse(parsed.createdAt)))throw Error('format');
  const entries=[];
  for(const v of parsed.entries){
    if(!v||typeof v.date!=='string'||!/^[1-9]\d{3}-\d{2}-\d{2}$/.test(v.date)||
       new Date(v.date+'T00:00:00Z').toISOString().slice(0,10)!==v.date||
       !['memory','cover','board'].includes(v.kind)||typeof v.note!=='string'||typeof v.photo!=='string'||
       (!v.photo&&!v.note.trim()))throw Error('entry');
    const board=v.kind==='board';
    if(board && (typeof v.year!=='string'||!/^[1-9]\d{3}$/.test(v.year)||!v.photo))throw Error('board');
    if(v.photo){
      // Allow only embedded raster images. No remote URLs, markup or SVG.
      if(!/^data:image\/(?:webp|jpeg|png);base64,[A-Za-z0-9+/]+={0,2}$/.test(v.photo))throw Error('image');
      const image=new Image();
      try{
        await new Promise((ok,fail)=>{
          image.onload=()=>image.naturalWidth&&image.naturalHeight?ok():fail(Error('image'));
          image.onerror=()=>fail(Error('image'));
          image.src=v.photo;
        });
      }finally{image.removeAttribute('src')}
    }
    entries.push({date:v.date,kind:v.kind,...(board?{year:v.year}:{}),note:v.note,photo:v.photo});
  }
  return {createdAt:new Date(parsed.createdAt),entries};
}

const demoRoll=[
  [1,41,'window seat','靠窗的位置'],[2,44,'morning light','清晨的光'],[3,0,'a morning swim','清早去游泳'],[5,38,'fresh tulips','路边的郁金香'],[6,47,'dinner for two','两个人的晚饭'],[7,8,'at dusk','傍晚散步'],
  [9,13,'first sketch','第一张速写'],[10,45,'studio day','画室里的一天'],[12,43,'a new key','一把新钥匙'],[13,5,'live music','看演出'],[15,1,'two chapters','读了两章'],[16,6,'blue skies','晴天'],
  [17,3,'market run','逛市集'],[19,48,'a slow sunday','悠闲的周日'],[20,49,'on the way home','回家路上'],[21,46,'opening night','开幕夜'],[23,2,'above the clouds','在云端'],[25,42,'out of town','去郊外'],[26,18,'all of us','我们几个'],[28,7,'one more plate','再来一份']
];
function demoEntries(month,lang){return demoRoll.map(([day,n,en,cn])=>({date:month+'-'+padDay(day),image:samples[n].src,note:lang==='cn'?cn:en}))}
async function loadDiaryEntry(entry){
  if(!entry.photo)return entry;
  const image=new Image();
  await new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=reject;image.src=entry.photo});
  return {...entry,image};
}
function fitDiaryPhoto(p,img,x,y,w,h,a){
  const f=Math.min(w/img.width,h/img.height),iw=img.width*f,ih=img.height*f;
  p.save();p.translate(x+w/2,y+h/2);p.rotate(a);
  p.shadowColor='#33241328';p.shadowOffsetY=6;p.shadowBlur=10;
  p.fillStyle='#fffef9';p.fillRect(-iw/2-6,-ih/2-6,iw+12,ih+12);
  p.shadowColor='transparent';p.drawImage(img,-iw/2,-ih/2,iw,ih);p.restore();
  return {iw,ih};
}
// Frontispiece for an empty volume. All photos are from the built-in sample roll.
function printKeepsakes(p,portrait){
  p.save();p.translate(portrait?479:1168,portrait?479:387);
  if(portrait)p.scale(1.16,1.16);
  const cut=(id,x,y,w,r)=>{
    const img=objectImages[id];if(!img)return;
    p.save();p.translate(x,y);p.rotate(r);
    p.shadowColor='#38231138';p.shadowBlur=4;p.shadowOffsetY=3;
    const h=w*img.height/img.width;p.drawImage(img,-w/2,-h/2,w,h);p.restore()
  };
  const photo=(n,x,y,w,h,angle,border,foot)=>{
    p.save();p.translate(x,y);p.rotate(angle);
    p.shadowColor='#38271945';p.shadowOffsetX=2;p.shadowOffsetY=7;p.shadowBlur=12;
    p.fillStyle='#fffdf6';p.fillRect(-w/2-border,-h/2-border,w+2*border,h+border+foot);p.shadowColor='transparent';
    const img=samples[n].src;if(img)diaryStamp(p,img,-w/2,-h/2,w,h,0,false);
    p.restore();
  };
  photo(41,-80,-42,294,313,-.156,10,11);
  cut('pin-tartan',-122,-212,154,-.11);
  photo(6,110,36,240,275,.18,14,46);
  photo(0,-69,113,229,149,-.076,8,9);
  cut('pin-ruby',174,-105,89,-1.15);
  cut('pin-silver',-190,74,91,-.2);
  p.restore();
}
function drawYear(p,g,year,lang,entries,page){
  const {portrait,W,H,cells}=g,cn=lang==='cn',e=entries[page];
  const ink='#203757',muted='#605f56',cell=cells[0];
  p.save();p.setTransform(p.canvas.width/W,0,0,p.canvas.height/H,0,0);
  p.imageSmoothingQuality='high';p.fillStyle='#faf8ef';p.fillRect(0,0,W,H);
  const put=(text,x,y,font,max,color=ink,align='center')=>{
    p.font=font;p.textAlign=align;p.textBaseline='middle';p.fillStyle=color;p.fillText(text,x,y,max)
  };
  const type=px=>px+'px Postmark, monospace';
  const italic=px=>'italic '+px+'px "Times New Roman",serif';
  const pen=(d,w=3)=>{p.lineCap='round';p.strokeStyle=ink;p.lineWidth=w;p.stroke(new Path2D(d))};
  const heading=cn?'年度愿景册':'Vision Board';
  if(portrait){
    put(heading,54,98,cn?BOARD_FONTS.hand(65):italic(75),505,ink,'left');
    put(year,752,98,BOARD_FONTS.hand(77),196);
    pen('M661 148Q745 135 832 142',4);
  }else{
    const base=e?308:425;
    p.save();p.translate(388,base-154);p.rotate(-.05);p.globalAlpha=.8;
    put('COLOR DIARY',0,0,type(24),188);
    p.strokeStyle=ink;p.lineWidth=1.8;p.strokeRect(-92,-20,184,40);
    for(const dir of [-1,1]){p.save();p.scale(dir,1);for(let i=0;i<3;i++){p.translate(0,i?10:-10);pen('M104 0Q115 -8 126 0T148 0T170 0',1.7)}p.restore()}p.restore();
    put(heading,388,base,cn?BOARD_FONTS.hand(103):italic(115),628);
    p.save();p.translate(388,base+156);p.rotate(-.06);
    put(year,0,0,BOARD_FONTS.hand(131),380);
    pen('M-158 81Q-51 64 156 76M49 87Q114 82 145 85',4);p.restore();
    const gradient=p.createLinearGradient(W/2-98,0,W/2+98,0);
    [[0,'#745a3900'],[.45,'#44301214'],[.5,'#34261b29'],[.55,'#ffffff55'],[1,'#73532000']].forEach(([n,c])=>gradient.addColorStop(n,c));
    p.fillStyle=gradient;p.fillRect(W/2-98,0,196,H);
  }
  const {x,y,w,h}=cell;
  if(e?.image){
    const {ih}=fitDiaryPhoto(p,e.image,x,y,w,h,-.021);
    const tape=objectImages['pin-tartan'];
    if(tape){p.save();p.translate(x+w*.52,y+(h-ih)/2);p.rotate(.064);
      p.globalAlpha=.90;p.drawImage(tape,-94,-42,188,188*tape.height/tape.width);p.restore()}
  }else if(!e){
    printKeepsakes(p,portrait);
  }

  const note=(e?.note||'').trim(),rows=[],width=portrait?805:538;
  p.font=BOARD_FONTS.hand(portrait?38:36);
  for(const line of note.split('\n')){
    let s='';
    for(const ch of line){if(p.measureText(s+ch).width>width){rows.push(s);s=''}s+=ch}rows.push(s);
  }
  const max=portrait?3:5;
  rows.slice(0,max).forEach((s,i)=>put(s+(i===max-1&&rows.length>max?'…':''),portrait?W/2:385,(portrait?1010:673)+i*49,BOARD_FONTS.hand(portrait?38:36),width));
  if(e)put(formatStamp(dayDate(e.date),lang),portrait?54:66,H-61,type(23),294,muted,'left');
  if(e)put(padDay(entries.length?page+1:0)+' / '+padDay(entries.length),W-62,H-61,type(24),205,muted,'right');
  p.fillStyle=p.createPattern(paperGrain,'repeat');p.fillRect(0,0,W,H);
  p.restore();
}
function bookGeometry(month,portrait,view,entries,page){
  const W=portrait?960:1560,H=portrait?1240:1080,info=monthInfo(month);
  const cells=[],start=portrait?40:82,top=portrait?210:212,ww=W-2*start;
  const cw=ww/7,ch=(H-top-(portrait?81:72))/info.rows;
  if(view==='vision'){
    const [x,y,w,h]=portrait?[68,218,824,700]:[872,100,604,858];
    return {W,H,info,per:1,portrait,cells:[{x,y,w,h,date:entries[page]?.date}]};
  }
  const per=portrait?6:10;
  if(view==='cal'){
    for(let day=1;day<=info.count;day++){
      const pos=info.first+day-1;
      cells.push({x:start+pos%7*cw,y:top+Math.floor(pos/7)*ch,w:cw,h:ch,date:month+'-'+padDay(day)});
    }
  }else{
    const remaining=entries.length-page*per;
    const slots=remaining<=2?(portrait?[[150,195,660,386],[193,701,561,383]]:[[96,536,541,382],[911,503,515,398]]):portrait?[
      [78,163,336,253],[518,176,334,247],[136,509,260,285],[526,538,362,230],[69,900,363,218],[570,870,287,263]
    ]:[
      [79,75,246,304],[413,98,283,211],[500,414,197,233],[102,537,266,210],[385,759,271,194],
      [854,126,291,217],[1231,78,227,277],[872,439,211,241],[1172,498,299,211],[1010,762,263,211]
    ];
    entries.slice(page*per,(page+1)*per).forEach((e,i)=>{
      const [x,y,w,h]=slots[i];cells.push({x,y,w,h,date:e.date});
    });
  }
  return {W,H,info,cells,per,portrait,top,ww,cw,ch,start};
}
function diaryStamp(p,img,x,y,w,h,angle,perforate){
  p.save();p.translate(x+w/2,y+h/2);p.rotate(angle);p.translate(-w/2,-h/2);
  if(perforate){
    const step=11.5, r=2.65;
    p.beginPath();p.rect(0,0,w,h);
    for(let i=0;i<2;i++){
      for(let u=step*.5;u<w-2;u+=step){p.moveTo(u+r,h*i);p.arc(u,h*i,r,0,Math.PI*2,true)}
      for(let v=step*.5;v<h-2;v+=step){p.moveTo(w*i+r,v);p.arc(w*i,v,r,0,Math.PI*2,true)}
    }
    p.clip();
    // Outside halves of perforations are clipped by the rectangular paper as well.
    p.beginPath();p.rect(0,0,w,h);p.clip();
  }
  const scale=Math.max(w/img.width,h/img.height),sw=w/scale,sh=h/scale;
  p.drawImage(img,(img.width-sw)/2,(img.height-sh)/2,sw,sh,0,0,w,h);
  p.restore();
}
function renderDiary(p,geometry,month,lang,view,entries,page,today){
  if(view==='vision')return drawYear(p,geometry,month,lang,entries,page);
  const {W,H,info,cells,per,portrait,top,ww,cw,ch,start}=geometry;
  const counts=new Map();for(const e of entries)counts.set(e.date,(counts.get(e.date)||0)+1);
  const cn=lang==='cn',blue='#264782',black='#262622',red='#b7452c',fine='#777563';
  const lookup=new Map(entries.map(e=>[e.date,e])),rng=boardRng(19);
  const stamp=px=>'400 '+px+'px Postmark, "Courier New",monospace';
  const book=px=>'italic '+px+'px Georgia,"Times New Roman","Songti SC",serif';
  const write=(str,x,y,font,max,align='left',color=black)=>{
    p.font=font;p.fillStyle=color;p.textAlign=align;p.textBaseline='middle';p.fillText(str,x,y,max);
  };
  const line=(x,y,X,Y,color='#aaa99a',width=.95)=>{
    p.strokeStyle=color;p.lineWidth=width;p.beginPath();p.moveTo(x,y);p.lineTo(X,Y);p.stroke();
  };
  const title=cn?info.month+' 月 · '+info.year:info.name+' ’'+String(info.year).slice(-2);
  p.save();p.setTransform(p.canvas.width/W,0,0,p.canvas.height/H,0,0);
  p.fillStyle='#fcfaf2';p.fillRect(0,0,W,H);
  p.imageSmoothingQuality='high';
  if(view==='cal'){
    if(!cn)write(padDay(info.month),start+3,81,book(39),72);
    write(title,start+(cn?10:98),93,cn?BOARD_FONTS.hand(66):'60px "Courier New",monospace',W*.6);
    write(cn?'我的日记':'MY DIARY',W-start-6,98,cn?BOARD_FONTS.hand(30):stamp(26),177,'right',fine);
    const weekdays=cn?['日','一','二','三','四','五','六']:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    line(start,top-64,W-start,top-64);
    for(let i=0;i<8;i++){
      line(start+cw*i,top-64,start+cw*i,top+ch*info.rows);
      if(i<7)write(weekdays[i],start+cw*(i+.5),top-32,cn?BOARD_FONTS.hand(29):book(29),cw*.75,'center','#53524a');
    }
    for(let j=0;j<=info.rows;j++)line(start,top+ch*j,W-start,top+ch*j);
    for(const {x,y,w,h,date} of cells){
      const entry=lookup.get(date),day=Number(date.slice(-2)),here=date===today;
      const hh=Math.min(h*.86,w*1.04),pw=hh*.786,px=portrait?x+(w-pw)/2:x+w*.54-pw/2,py=y+(h-hh)*.52;
      if(entry){
        if(entry.image)diaryStamp(p,entry.image,px,py,pw,hh,(rng()-.5)*.118,true);
        else {
          p.save();p.translate(px+pw/2,py+hh/2);p.rotate((rng()-.5)*.14);
          p.fillStyle=['#f0dda2','#dfebcc','#d3e2f1'][day%3];tornPath(p,-pw/2,-hh/2,pw,hh,1.7,6,rng,'tb');p.fill();
          const chars=Array.from(entry.note.replace(/\s+/g,' ')),len=/[\u3400-\u9fff]/.test(entry.note)?5:8;
          for(let i=0;i<3;i++)write(chars.slice(i*len,i*len+len).join(''),0,hh*(i-1)*.19,BOARD_FONTS.hand(19),pw*.89,'center',blue);
          p.restore();
        }
      }
      if(counts.get(date)>1){
        p.fillStyle=blue;p.beginPath();p.arc(x+w-21,y+h-21,17,0,7);p.fill();
        write(String(counts.get(date)),x+w-21,y+h-21,BOARD_FONTS.sans(19),26,'center','#fffdf7');
      }
      if(here||portrait&&entry){
        p.beginPath();p.ellipse(x+23,y+24,20,18,-.17,0,7);p.fillStyle=here?red:'#fffdf5';p.fill();
      }
      write(String(day),x+23,y+24,book(portrait?28:25),37,'center',here?'#fffaf2':black);
    }
  }else{
    if(portrait)write(title,W/2,83,book(60),700,'center');
    else {
      write(title,276,471,book(55),379,'center');
      if(cells.length)write(cn?'这个月的碎片':'little moments',1287,440,BOARD_FONTS.hand(40),371,'center',blue);
    }
    const spark=(x,y,r)=>{p.save();p.translate(x,y);p.rotate(.25);for(let i=0;i<4;i++){line(-r,0,r,0,'#28281e',2.7);p.rotate(.7854)}p.restore()};
    (portrait?[[469,325],[457,944]]:[[379,163],[321,865],[728,534],[888,835],[1491,823],[1162,246]]).forEach(a=>spark(...a,9));

    const flower=objectImages.tulip;
    if(flower&&!portrait){p.save();const sparse=cells.length<=2;p.translate(sparse?422:222,sparse?265:881);p.rotate(-.49);const width=sparse?149:94;p.drawImage(flower,-width/2,-width*.77,width,width*1.56);p.restore()}
    cells.forEach(({date,x,y,w,h},i)=>{
      const e=entries[page*per+i],a=(rng()-.5)*.074;
      if(e.image&&e.kind==='cover')fitDiaryPhoto(p,e.image,x,y,w,h,a);
      else if(e.image)diaryStamp(p,e.image,x,y,w,h,a,false);
      else {
        p.fillStyle=['#f0e0ad','#e7e4d7','#dce3c9'][i%3];tornPath(p,x,y,w,h,3,7,rng,'lr');p.fill();
        const n=/[\u3400-\u9fff]/.test(e.note)?8:13,chars=Array.from(e.note.replace(/\s+/g,' '));
        for(let j=0;j<4;j++)write(chars.slice(j*n,j*n+n).join(''),x+w/2,y+h/2+(j-1.5)*.18*h,BOARD_FONTS.hand(32),w*.88,'center',blue);
      }
      const num=cn?Number(date.slice(-2))+'日':info.name.slice(0,3)+' '+Number(date.slice(-2));
      write(num,x+1,y+h+31,book(portrait?29:23),cn?55:70);
      const words=Array.from(e.note.split('\n')[0]||(e.kind==='cover'?DT[lang].cover:''));
      const len=/[\u3400-\u9fff]/.test(e.note)?10:21;
      write(e.image?words.slice(0,len).join('')+(words.length>len?'…':''):'',x+(cn?64:80),y+h+31,BOARD_FONTS.hand(portrait?31:26),w-(cn?58:74));
    });
  }
  const stripe=p.createLinearGradient(0,0,W,0);
  [[0,'#67492210'],[.024,'#fffef600'],[.459,'#92765700'],[.483,'#92765709'],[.499,'#59452a24'],[.504,'#6958370f'],[.515,'#ffffff44'],[.553,'#fffdf300'],[.975,'#fffef600'],[1,'#59452a0d']].forEach(([x,c])=>stripe.addColorStop(x,c));
  p.fillStyle=stripe;p.fillRect(0,0,W,H);
  p.fillStyle=p.createPattern(paperGrain,'repeat');p.fillRect(0,0,W,H);
  if(view==='album'&&cells.length)write('—  '+padDay(page+1)+'  —',W/2,H-35,stamp(19),175,'center',fine);
  p.restore();
}

function downloadHint(lang,filename){
  return lang==='cn'?'在浏览器「下载」中查看 '+filename:'Check your browser’s Downloads for '+filename;
}

function DayEditor({lang,date,entry,close,commit,annual,year,siblings,switchTo,initialFile}){
  const t=DT[lang],file=useRef(null),dialog=useRef(null);
  const [note,write]=useState(entry?.note||''),[photo,picture]=useState(entry?.photo||'');
  const [error,alert]=useState(''),[busy,wait]=useState(false),[confirm,check]=useState('');
  const [volume,setVolume]=useState(year),[zoom,enlarge]=useState(false);
  const [copyName,setCopyName]=useState('');
  useEffect(()=>{
    if(!copyName)return;
    const timer=setTimeout(()=>setCopyName(''),8500);
    return ()=>clearTimeout(timer);
  },[copyName]);
  const dirty=(annual&&volume!==year)||note!==(entry?.note||'')||photo!==(entry?.photo||'');
  const cancel=()=>{if(!busy){if(zoom)enlarge(false);else if(confirm)check('');else if(dirty)check('discard');else close()}};
  useEffect(()=>{
    const el=dialog.current;if(!el)return;
    if(el.showModal)el.showModal();else el.setAttribute('open','');
    el.querySelector?.('[aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'center'});
    return ()=>el.close?.();
  },[]);
  useEffect(()=>{
    if(!dirty&&!busy)return;
    const warn=e=>{e.preventDefault();e.returnValue=''};
    window.addEventListener('beforeunload',warn);return ()=>window.removeEventListener('beforeunload',warn);
  },[dirty,busy]);
  async function pick(f){
    if(!f||busy)return;
    wait(true);alert('');
    try{
      const {asset}=await readBoardPhoto(f,2048,false);
      const data=asset.src.toDataURL('image/webp',.93);
      if(!data.startsWith('data:image/'))throw Error('encode');
      picture(data);tactile.cue('stamp');
    }catch{alert(t.error)}finally{wait(false)}
  }
  useEffect(()=>{if(initialFile)pick(initialFile)},[]);
  const invalid=annual?(!photo||!/^[1-9][0-9]{3}$/.test(volume)):(!photo&&!note.trim());
  async function save(remove){
    if(busy||(!remove&&invalid))return;
    wait(true);alert('');let row=entry;
    try{
      if(remove)await diaryRepo.remove(entry.key);
      else row=await diaryRepo.save({key:entry?.key,date,kind:annual?'board':entry?.kind||'memory',year:annual?volume:undefined,photo,note:note.trim()});
    }catch{alert(t.storage);wait(false);check('');return}
    tactile.cue('stamp');commit(row,remove);
  }
  return <dialog ref={dialog} className={zoom?"day-editor enlarged":"day-editor"} aria-label={formatStamp(dayDate(date),lang)}
    onCancel={e=>{e.preventDefault();cancel()}} onClick={e=>{if(e.target===dialog.current){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)cancel()}}}>
    {zoom?<div className="print-zoom"><button className="btn btn-bare" onClick={()=>enlarge(false)}><Icon name="prev"/>{t.back}</button><img src={photo} alt={formatStamp(dayDate(date),lang)}/></div>:<>
    <div className="day-top"><h2>{formatStamp(dayDate(date),lang)}{entry?.kind==='cover'?' · '+t.cover:''}</h2><button className="btn btn-bare" onClick={cancel} disabled={busy} aria-label={t.cancel}><Icon name="close"/></button></div>
    {annual?<label className="year-edit">{t.vision} · {t.year}<input type="text" inputMode="numeric" maxLength="4" value={volume} onChange={e=>setVolume(e.target.value.replace(/[^0-9]/g,''))} disabled={busy}/></label>:
      !!siblings.length&&<div role="group" aria-label={t.group} className="day-strip">
        {siblings.map((item,i)=><button key={item.key} type="button" disabled={busy||dirty||!!confirm} aria-label={t[item.kind]+' '+(i+1)} aria-pressed={item.key===entry?.key} onClick={()=>switchTo(item)}>
          {item.photo?<img src={item.photo} alt=""/>:<span>{item.note.slice(0,6)}</span>}</button>)}
        <button disabled={busy||dirty||!!confirm} className="strip-add" aria-pressed={!entry} onClick={()=>switchTo(null)}><Icon name="plus" size={16}/>{t.more}</button>
      </div>}
    <input hidden type="file" ref={file} accept="image/*" onChange={e=>{pick(e.target.files[0]);e.target.value=''}}/>
    {confirm?<div className="day-question"><p>{confirm==='remove'?(annual?t.boardRemove:t.sure):t.discard}</p>
      <div className="day-bottom"><button className="btn btn-bare" disabled={busy} onClick={()=>check('')}>{t.keep}</button>
      <button className="btn btn-main" disabled={busy} onClick={()=>confirm==='remove'?save(true):close()}>{confirm==='remove'?t.yes:t.discardBtn}</button></div>
    </div>:<>
      <div className="day-file" onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();pick(e.dataTransfer.files[0])}}>
        {photo&&<button type="button" className="print-detail" aria-label={t.openPhoto} onClick={()=>enlarge(true)}><img src={photo} alt="" /></button>}
        <button className="btn btn-bare" onClick={()=>file.current.click()} disabled={busy}><Icon name="photo"/>{photo?t.change:t.photo}</button>
        {photo&&<button className="btn btn-bare" onClick={()=>picture('')} disabled={busy} aria-label={t.clear} title={t.clear}><Icon name="trash"/></button>}
      </div>
      <textarea rows="4" value={note} aria-label={annual?t.boardNote:t.note} placeholder={annual?t.boardNote:t.note} onChange={e=>write(e.target.value)} disabled={busy}/>
      {error&&<p role="alert">{error}</p>}
      {copyName&&<p role="status" className="copy-note">{downloadHint(lang,copyName)}</p>}
      <div className="day-bottom">
        {entry&&<button className="btn btn-bare" disabled={busy} onClick={()=>check('remove')} title={t.remove} aria-label={t.remove}><Icon name="trash"/></button>}
        {photo?<a className="save-copy" onClick={e=>setCopyName(e.currentTarget.download)} href={photo} download={(entry?.kind||'diary')+'-'+date+(photo.startsWith('data:image/png')?'.png':'.webp')} title={t.saveCopy} aria-label={t.saveCopy}><Icon name="save" size={18}/></a>:<small>{t.local}</small>}
        <button className="btn btn-main" data-fx="none" disabled={busy||invalid} onClick={()=>save(false)}>{busy?'…':annual?t.saveBoard:t.save}</button>
      </div>
    </>}
    </>}
  </dialog>;
}
function DiaryBackup({lang,close,restored}){
  const cn=lang==='cn',dialog=useRef(null),pick=useRef(null);
  const [local,setLocal]=useState(null),[pending,preview]=useState(null),[busy,wait]=useState('load');
  const [error,problem]=useState(''),[download,record]=useState(''),[result,finish]=useState(null);
  const dismiss=()=>{if(busy!=='save')close()};
  const unavailable=cn?'无法读取当前浏览器中的记录。请允许网站存储后再试。':'Allow site storage in this browser, then try again.';
  useEffect(()=>{
    let live=true;
    const el=dialog.current;
    if(el?.showModal)el.showModal();else el?.setAttribute('open','');
    diaryRepo.snapshot().then(rows=>{if(live)setLocal(rows)},()=>{if(live)problem(unavailable)})
      .finally(()=>{if(live)wait('')});
    return ()=>{live=false;el?.close?.()};
  },[]);
  const exportFile=()=>{
    problem('');record('');
    try{
      const a=document.createElement('a'),url=URL.createObjectURL(makeDiaryBackup(local));
      a.href=url;a.download='Color-Diary-'+localDay(new Date())+'.json';a.hidden=true;
      dialog.current.appendChild(a);
      try{a.click();record(a.download)}
      finally{a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)}
    }catch{problem(cn?'导出失败，请检查浏览器的下载权限后重试。':'Check your browser’s download permissions and try again.')}
  };
  async function choose(file){
    if(!file||busy)return;
    problem('');record('');wait('read');
    try{
      const data=await readDiaryBackup(file);
      if(!data.entries.length)throw Error('empty');
      const fresh=diaryRepo.restorePlan(local,data.entries);
      preview({...data,fresh,name:file.name});
    }catch{problem(cn?'这份文件为空、已损坏或格式不受支持。请选择 Color Diary 导出的 JSON 备份。':'This file is empty, damaged or unsupported. Choose a JSON backup exported from Color Diary.')}
    finally{wait('')}
  }
  async function apply(){
    if(busy||!pending?.fresh.length)return;
    wait('save');problem('');
    try{
      const added=await diaryRepo.restore(pending.entries);
      const last=added.reduce((recent,row)=>!recent||row.date>=recent.date?row:recent,null);
      finish({count:added.length,skipped:pending.entries.length-added.length,last});
      if(last)restored(last,false);
    }catch{problem(cn?'恢复失败，请检查浏览器的存储权限和可用空间。已有记录不会被覆盖。':'Couldn’t restore. Check storage permissions and free space in this browser. Existing entries won’t be overwritten.')}
    finally{wait('')}
  }
  const rows=pending?.entries||local||[];
  const count=kind=>rows.filter(r=>r.kind===kind).length;
  const counts=[['memory',cn?'日记':'Entries'],['cover',cn?'封面':'Covers'],['board',cn?'愿景板':'Vision boards']];
  const msg=busy==='read'?(cn?'正在检查备份文件…':'Checking the backup…'):busy==='save'?(cn?'正在恢复…':'Restoring…'):DT[lang].loading;
  const title=cn?'备份与恢复':'Backup & restore';
  const skip=pending?rows.length-pending.fresh.length:0;
  return <dialog className="day-editor backup-dialog" ref={dialog} aria-labelledby="backup-title"
    onKeyDown={e=>e.stopPropagation()} onCancel={e=>{e.preventDefault();dismiss()}}
    onClick={e=>{if(e.target===dialog.current){const b=e.target.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dismiss()}}}>
    <div className="day-top"><h2 id="backup-title">{title}</h2><button className="btn btn-bare" aria-label={cn?'关闭':'Close'} onClick={dismiss} disabled={busy==='save'}><Icon name="close" size={19}/></button></div>
    <input ref={pick} type="file" hidden accept=".json,application/json" aria-label={cn?'选择备份文件':'Choose backup file'} onChange={e=>{choose(e.target.files?.[0]);e.target.value=''}}/>
    {busy?<p role="status">{msg}</p>:result?<div role="status">
      <p className="backup-result">{cn?'恢复完成':'Restore complete'}</p>
      <p>{cn?'已在此浏览器新增 '+result.count+' 条记录，跳过 '+result.skipped+' 条重复记录。':'Saved in this browser: '+result.count+'. Already present: '+result.skipped+'.'}</p>
      <button className="btn btn-main" onClick={()=>result.last?restored(result.last,true):close()}>{result.last?(cn?'查看恢复的记录':'View restored entries'):DT[lang].done}</button>
    </div>:local&&<>
      {pending?<p className="backup-file">{pending.name}<br/>{pending.createdAt.toLocaleString(cn?'zh-CN':'en-US')}</p>:
        <p>{cn?'备份此浏览器里所有月份的日记和照片、封面，以及历年保存的愿景板成图。':'Back up all your diary entries, photos, covers and saved vision board images from this browser.'}</p>}
      <dl className="backup-counts">{counts.map(([k,label])=><div key={k}><dt>{label}</dt><dd>{count(k)}</dd></div>)}</dl>
      {pending?<>
        <p role="status">{cn?'将新增 '+pending.fresh.length+' 条记录，跳过 '+skip+' 条重复记录。':pending.fresh.length+' new · '+skip+' already saved.'}{' '}
          {cn?'同一天的不同内容会分别保留。':'Different entries on the same date are kept separately.'}</p>
        {pending.fresh.length>0&&<button className="btn btn-main" onClick={apply}>{cn?'确认恢复':'Confirm restore'}</button>}
        <button className="btn btn-bare" onClick={()=>{problem('');preview(null)}}>{cn?'返回':'Back'}</button>
      </>:<>
        {local.length?<button className="btn btn-main" onClick={exportFile}><Icon name="save" size={18}/>{cn?'导出备份':'Export backup'}</button>:
          <p className="backup-empty">{cn?'还没有可备份的记录。':'No saved entries to back up yet.'}</p>}
        {download&&<p className="backup-file" role="status">{downloadHint(lang,download)}</p>}
        <button className="btn btn-field" onClick={()=>pick.current?.click()}><Icon name="uploadPrint" size={18}/>{cn?'从文件恢复':'Restore from file'}</button>
        <p className="backup-fine">{cn?'备份是未加密的 JSON 文件，请妥善保管。恢复前可预览，已有记录不会被覆盖。':'The JSON file is unencrypted. Keep it somewhere private. You can preview it before restoring. Existing records stay intact.'}</p>
      </>}
    </>}
    {error&&<p role="alert">{error}</p>}
  </dialog>;
}


function Diary({lang,viewW,viewH,archive,onEntrySaved,initial,revision,onBackup}){
  const now=useLocalMinute(),today=localDay(now),thisMonth=today.slice(0,7),t=DT[lang],cn=lang==='cn';
  const [month,setMonth]=useState(initial?.date.slice(0,7)||thisMonth),[edit,open]=useState(null),[view,setView]=useState(initial?.kind==='board'?'vision':initial?'album':'cal'),[page,turn]=useState(0);
  const [year,setYear]=useState(initial?.year||boardYear()),annual=view==='vision',scope=annual?'V'+year:month;
  const [data,fill]=useState(null),[demo,example]=useState(false),[refresh,refreshBook]=useState(0);
  const [error,problem]=useState(''),[drawn,mark]=useState(false),[direction,flip]=useState(1);
  const c=useRef(null),requestPage=useRef(initial?.key),swipe=useRef(null);
  const remembered=useRef({diary:annual?'cal':view,dayPage:0,boardPage:0});
  const portrait=viewW<535||(viewW<680&&viewH>viewW);
  const reserved=(viewW<640?56:64)+(viewW<=900?50:0);
  const available=viewH-reserved-(annual?(data?.list.length?132:82):(viewW<=900?212:172));
  const current=data?.scope===scope&&data?.term===refresh&&data?.rev===revision;
  const sample=current&&!annual&&demo;
  const entries=!current?[]:sample?demoEntries(month,lang):data.list;
  const g=bookGeometry(annual?year+'-01':month,portrait,view,entries,page),pages=Math.max(1,Math.ceil(entries.length/g.per));
  const bookW=Math.min(viewW-(portrait?24:66),1120,Math.max(portrait?276:480,available*g.W/g.H));
  const go=m=>{if(/^[0-9]{4}-(0[1-9]|1[0-2])$/.test(m)&&m>='1000-01'&&m<='9999-12'){flip(m<month?-1:1);setMonth(m);turn(0);remembered.current.dayPage=0;example(false);requestPage.current=null}};
  const goYear=y=>{if(+y>=1000&&+y<=9999){flip(+y<+year?-1:1);setYear(String(y));turn(0);requestPage.current=null}};
  const openDay=(date,item)=>{if(current&&error!=='failed')open({date,key:!annual&&item===undefined?data.list.filter(n=>n.date===date).at(-1)?.key:item?.key})};
  const commit=(row,removed)=>{
    if(!removed)onEntrySaved(row);
    open(null);example(false);if(annual)setYear(row.year);else setMonth(row.date.slice(0,7));
    requestPage.current=removed?null:row.key;refreshBook(v=>v+1);
  };
  const step=offset=>{flip(offset);turn(v=>Math.max(0,Math.min(pages-1,v+offset)))};

  useEffect(()=>{
    let live=true;
    problem('');mark(false);
    (async()=>{
      let records;
      try{records=await diaryRepo.read(scope)}
      catch{if(live)problem('failed');records={list:[],years:[]}}
      if(annual)records.list.reverse();
      const all=await Promise.all(records.list.map(async row=>{
        try{return await loadDiaryEntry(row)}
        catch{if(live)problem('saveFail');return row}
      }));
      await stockReady;
      if(!live)return;
      const position=all.findIndex(n=>n.key===requestPage.current);
      if(position>=0){const target=Math.floor(position/(annual?1:portrait?6:10));turn(target);if(!annual)remembered.current.dayPage=target}
      requestPage.current=null;fill({scope,term:refresh,rev:revision,list:all,years:records.years});
    })();
    return ()=>{live=false};
  },[scope,refresh,revision]);
  useEffect(()=>{if(current&&page>=pages)turn(pages-1)},[current,pages,page]);
  const draw=p=>renderDiary(p,g,annual?year:month,lang,view,entries,page,today);
  useEffect(()=>{
    const canvas=c.current;if(!canvas||!current)return;
    let live=true;
    const paint=()=>{if(live){draw(canvas.getContext('2d'));mark(true)}};
    paint();
    if(document.fonts)Promise.allSettled([document.fonts.load('36px Postmark','2026'),document.fonts.load(BOARD_FONTS.hand(36),entries.map(e=>e.note.slice(0,16)).join('').slice(0,220)||'Aa')]).then(paint);
    return ()=>{live=false};
  },[lang,scope,view,data,page,portrait,sample,today,current]);
  const saveImage=()=>{
    const canvas=makeCanvas(g.W*2,g.H*2);draw(canvas.getContext('2d'));
    archive(canvas,'diary',undefined,'Color-Diary-'+scope+'-'+view+'-'+(page+1)+'.png',viewW<640);
  };
  const waitForToday=useRef(false);
  const writeToday=()=>{if(annual||month===thisMonth)openDay(today);else{waitForToday.current=true;go(thisMonth)}};
  useEffect(()=>{if(current&&waitForToday.current){waitForToday.current=false;if(month===thisMonth&&error!=='failed')openDay(today)}},[current,month,thisMonth,today]);
  const entry=edit&&data?.list.find(n=>n.key===edit.key);
  const nav=(name,fn,icon,disabled)=><button aria-label={name} title={name} disabled={disabled} onClick={fn} data-fx="page"><Icon name={icon} size={19}/></button>;
  const nearby=Array.from({length:11},(_,n)=>+year-5+n).filter(n=>n>=1000&&n<=9999).map(String);
  const years=[...new Set([...nearby,year,boardYear(),String(now.getFullYear()),String(now.getFullYear()+1),...(data?.years||[])])].sort().reverse();
  const days=new Set(entries.map(n=>n.date)).size;
  const dateLabel=dayDate(month+'-01').toLocaleDateString(cn?'zh-CN':'en-US',{month:cn?'numeric':'short',year:'numeric'});
  const chooseSection=wantYear=>{
    if(wantYear===annual)return;
    const last=remembered.current;
    if(annual)last.boardPage=page;
    else {last.diary=view;if(view==='album')last.dayPage=page}
    requestPage.current=null;
    flip(wantYear?1:-1);
    setView(wantYear?'vision':last.diary);
    turn(wantYear?last.boardPage:last.dayPage);
  };
  const changeView=next=>{
    if(next===view)return;
    if(view==='album')remembered.current.dayPage=page;
    flip(next==='album'?1:-1);setView(next);
    turn(next==='album'?Math.min(pages-1,remembered.current.dayPage):0);
  };
  const n=entries.length,blank=current&&!n,small=viewW<=900;
  const counter=cn?days+' 天 · '+n+' 篇日记':days+(days===1?' day':' days')+' · '+n+(n===1?' entry':' entries');
  const pick=useRef(null);
  const importPrint=file=>{if(file&&current&&!edit&&error!=='failed')open({date:today,file})};
  const emptyUpload=annual&&blank&&!error;
  const width=Math.max(Math.min(812,viewW-26),bookW);
  const exportBtn=<button className="btn btn-bare" title={t.image} aria-label={t.image} onClick={saveImage} disabled={!current||!drawn}><Icon name="save" size={19}/></button>;
  const writeBtn=<button className="btn btn-main" disabled={!current||error==='failed'} onClick={writeToday}><Icon name="edit" size={16}/>{t.add}</button>;
  const uploadBtn=<button className="btn btn-main add-print" onClick={()=>pick.current?.click()} disabled={!current||error==='failed'}><Icon name="uploadPrint" size={18}/>{t.addBoard}</button>;
  const backupBtn=<button className="preview-toggle" aria-haspopup="dialog" onClick={onBackup}>{cn?'备份':'Backup'}</button>;
  const pager=view!=='cal'&&pages>1?<div className="diary-nav spread-nav">{nav(t.before,()=>step(-1),'prev',page===0)}<span>{page+1} / {pages}</span>{nav(t.after,()=>step(1),'next',page>=pages-1)}</div>:null;
  return <>
    <nav className="book-sections" aria-label={cn?'选择手账':'Books'} data-fx="page">
      <button aria-pressed={!annual} onClick={()=>chooseSection(false)}>{t.title}</button>
      <button aria-pressed={annual} onClick={()=>chooseSection(true)}>{t.vision}</button>
    </nav>
    <main className={'diary-bg'+(annual?' showing-year':'')} style={{height:viewH-(viewW<640?56:64)-(small?50:0)}}>
    {annual?<input ref={pick} type="file" data-import="vision" accept="image/*" hidden onChange={e=>{importPrint(e.target.files?.[0]);e.target.value=''}}/>:
    <div className="diary-bar" style={{width}}>
      <div className="diary-nav">{nav(t.prev,()=>go(moveMonth(month,-1)),'prev',month==='1000-01')}
        <label title={t.date} className="month-select">{dateLabel}<input aria-label={t.date} type="month" min="1000-01" onClick={e=>{if(e.currentTarget.showPicker){try{e.currentTarget.showPicker()}catch{}}}} max="9999-12" value={month} onChange={e=>go(e.target.value)}/></label>
        {nav(t.next,()=>go(moveMonth(month,1)),'next',month==='9999-12')}
      </div>
      <div className="view-pick" role="group" aria-label={cn?'本月日记的查看方式':'View this month’s diary'} data-fx="page">
        {['cal','album'].map(v=><button key={v} aria-pressed={view===v} onClick={()=>changeView(v)}>{t[v]}</button>)}
      </div>
      <div className="diary-actions">{writeBtn}</div>
    </div>}
    <div className="diary-center">
      <div className={(annual?'diary-book annual-book':'diary-book')+(portrait?' single-leaf':'')} style={{width:bookW,aspectRatio:g.W+'/'+g.H}}
        onDragOver={e=>{if(annual)e.preventDefault()}} onDrop={e=>{if(annual){e.preventDefault();importPrint(e.dataTransfer.files[0])}}}
        onTouchStart={e=>{swipe.current=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null}}
        onTouchEnd={e=>{if(!swipe.current||e.touches.length)return;const dx=e.changedTouches[0].clientX-swipe.current[0],dy=e.changedTouches[0].clientY-swipe.current[1];swipe.current=null;
          if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.5){const d=dx<0?1:-1;if(view!=='cal'&&page+d>=0&&page+d<pages)step(d);else if(!annual)go(moveMonth(month,d));tactile.cue('page')}}}>
        {current?<div key={scope+view+page+sample} className={'book-sheet '+(direction<0?'backward':'')}>
          <canvas ref={c} width={g.W} height={g.H} aria-label={t[view]+' '+(annual?year:month)}/>
          {annual&&<div className="volume-picker" style={{top:(portrait?98/1240:((n?308:425)+156)/1080)*100+'%'}}>
            {nav(t.priorYear,()=>goYear(+year-1),'prev',year==='1000')}
            <label title={t.chooseYear}><select className="year-select" aria-label={t.chooseYear} value={year} onChange={e=>goYear(e.target.value)}>
              {years.map(y=><option key={y} value={y}>{y}{data?.years.includes(y)?' •':''}</option>)}
            </select></label>
            {nav(t.nextYear,()=>goYear(+year+1),'next',year==='9999')}
          </div>}
          {annual&&blank?emptyUpload&&<div className="first-print"><p>{t.boardHint}</p>{uploadBtn}</div>:g.cells.map(({date,x,y,w,h},i)=>{
            const row=annual?entries[page]:view==='album'?entries[page*g.per+i]:entries.filter(item=>item.date===date).at(-1);
            const title=date+(row?' · '+(row.note.slice(0,45)||t[row.kind]||''):'');
            return <button key={row?.key||date||'new'} className="day-hit" title={title} aria-label={title} aria-current={today===date?'date':undefined}
              style={{top:y/g.H*100+'%',left:x/g.W*100+'%',width:w/g.W*100+'%',height:(h+(view==='album'?45:0))/g.H*100+'%'}}
              data-fx="page" onClick={()=>openDay(date||today,row)}/>;
          })}
          {view==='album'&&!n&&<div className="no-entries"><strong>{cn?'这一页还空着':'No entries yet'}</strong><p>{cn?'本月写下的日记和保存的封面都会出现在这里。':'This month’s notes, photos and covers will appear here.'}</p>
          <button className="btn btn-bare" onClick={()=>openDay(month===thisMonth?today:month+'-01')}><Icon name="plus" size={15}/>{t.new}</button></div>}
        </div>:<span className="diary-wait">{t.loading}</span>}
      </div>
    </div>
    {!emptyUpload&&(!annual||current)&&<div className="diary-foot" style={{width}}>
      <div className="book-status" role="status">{error?<span role="alert">{t[error]} <button onClick={()=>refreshBook(r=>r+1)}>{t.retry}</button></span>:!current?'':annual?(cn?'点作品写下想法或更改年份':'Tap a board to add notes or change the year'):sample?t.sampleHint:n?counter:view==='cal'?t.hint:null}</div>
      {pager}
      {annual?<div className="diary-actions">{n>0&&exportBtn}{backupBtn}{uploadBtn}</div>:<div className="diary-actions foot-links">{n>0&&exportBtn}{backupBtn}<button className="preview-toggle" data-fx="page" disabled={!current} onClick={()=>{example(!sample);turn(0);remembered.current.dayPage=0}}>{sample?t.exit:t.example}</button></div>}
    </div>}
    {edit&&<DayEditor key={edit.key||edit.date} date={edit.date} lang={lang} entry={entry} initialFile={edit.file} annual={annual} year={year} siblings={data.list.filter(n=>n.date===edit.date)} switchTo={item=>openDay(edit.date,item)} close={()=>open(null)} commit={commit}/>}
  </main></>;
}
