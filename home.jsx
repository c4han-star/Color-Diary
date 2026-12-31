// The paper desk and the two scrapbook tools share these quiet, gesture-driven cues.
const HT = {
  en: { cover:'make a cover',board:'vision board',diary:'my archive',boardCue:'manifesting',coverCue:'life lately, in color',reset:'Recenter',zoomIn:'Zoom in',zoomOut:'Zoom out',help:'Drag to pan · Scroll to zoom',greetings:['still up?','good morning','good afternoon','good evening'] },
  cn: { cover:'做个封面',board:'拼愿景板',diary:'翻翻以前的',boardCue:'显化我的',coverCue:'最近的颜色',reset:'回到中心',zoomIn:'放大',zoomOut:'缩小',help:'拖动画布 · 滚轮缩放',greetings:['还没睡呀？','早安','午安','晚上好'] },
};
Object.assign(ICONS,{
  question:'M8.1 8.2C8.2 3 16.4 2.6 16 8C15.8 10.8 11.7 10.9 11.6 14.2 M11.55 18.7L11.7 18.7',
  minus:'M4 12Q11 11.6 20 12',center:'M9 4L4 4L4 9M15 4L20 4L20 9M4 15L4 20L9 20M20 15L20 20L15 20M9 12C9 8 15 8 15 12Q15 15 12 15Q9 15 9 12',
  prev:'M15.6 4.8Q11 8 8.2 12L15.2 19.3',next:'M8 5L15.4 12Q11.9 16.4 8 19.3',close:'M5 5L19 19M19 5Q12 13 5 19',
  book:'M2 5Q7 3 12 6Q16 3 22 5L22 19Q17 17 12 20Q7 17 2 19ZM12 6L12 19',
  upload:'M12 15L12 3M7 8L12 3L17 8M3 14L3 20Q11 21 21 20L21 14'
});
const tactile=(()=>{
  const read=key=>{try{return localStorage.getItem('cd.'+key)!=='off'}catch{return true}};
  const state={sound:read('sound'),touch:read('touch')};let ac,noise;
  function cue(kind='tap'){
    if(state.touch && kind!=='zoom')try{navigator.vibrate?.(kind==='stamp'?17:kind==='page'?11:6)}catch{}
    if(!state.sound)return;
    // A short filtered-noise envelope, no playback or network permissions needed.
    try{
      const Engine=window.AudioContext||window.webkitAudioContext;
      if(!Engine)return;
      if(!ac){
        ac=new Engine();noise=ac.createBuffer(1,Math.ceil(ac.sampleRate*.38),ac.sampleRate);
        const buf=noise.getChannelData(0);for(let i=0;i<buf.length;i++)buf[i]=Math.random()*2-1;
      }
      if(ac.state==='suspended')ac.resume().catch(()=>{});
      const grain=(delay,len,start,end,amp,attack,q)=>{
        const src=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime+delay;
        src.buffer=noise;b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(start,t);b.frequency.exponentialRampToValueAtTime(end,t+len);
        g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(amp,t+attack);g.gain.exponentialRampToValueAtTime(.0001,t+len);
        src.connect(b);b.connect(g);g.connect(ac.destination);src.start(t,Math.random()*.04,len);
      };
      if(kind==='page'){grain(0,.27,950,3800,.078,.062,1.1);grain(.086,.19,2400,385,.12,.035,1.7);grain(.176,.08,510,170,.27,.002,2.6)}
      else if(kind==='stamp'){grain(0,.106,530,142,.65,.002,2.7);grain(.014,.067,1230,340,.15,.002,1.3)}
      else {grain(0,.055,1560,530,.19,.002,4.6);grain(.006,.045,3100,910,.054,.001,1.85)}
    }catch{} // Embedded webviews may have no audio engine.
  }
  return {cue};
})();
// Each instruction travels with its control, including the compact editor tabs.
const PAGE_TIPS={
  cn:{
    cover:['在这里上传照片或视频','给今天写个标题','保存后，日记里也有一份'],
    board:['挑一个喜欢的版式','加几张自己的照片','保存到年度愿景册'],
    diary:['写几句，或加张照片','按日期看，或逐篇翻阅','在这里找历年的愿景板'],
    annual:['上传一张愿景板','切换年份，看看过去的愿望','回到日记，翻看封面']
  },
  en:{
    cover:['Add a photo or video','Give today a title','Save a copy to your diary'],
    board:['Pick a layout','Add your own photos','Save to your vision book'],
    diary:['Write a note or add a photo','By day or by entry','Find your vision boards'],
    annual:['Upload a vision board','Switch years here','Find your covers in Diary']
  }
};
const guideTargets={
  cover:['.cover-panel .btn-field, .sheet .tabs button:first-child','.cover-panel input[type=text], .sheet .tabs button:nth-child(2)','.cover-panel .btn-main, .sheet .btn-main'],
  board:['.dock button:first-child','.dock button:nth-child(2)','.hd-end > .btn-main, .vb-bar .btn-main'],
  diary:['.diary-bar .btn-main','.view-pick','.book-sections button:nth-child(2)'],
  annual:['.add-print','.volume-picker','.book-sections button:first-child']
};
function guideLayout(rect,size,w,h){
  const {width:pw,height:ph}=size,clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
  const {left:x,top:y,width:tw,height:th}=rect;
  const mx=x+tw/2;
  const above=y-64-ph-10,below=h-(y+th)-ph-10;
  const up=above>=56 || (below<56 && above>below);
  const gap=clamp(up?above:below,26,72);
  const shift=(mx>w/2?-1:1)*Math.min(72,pw*.30);
  const left=Math.round(clamp(mx-pw/2+shift,10,w-pw-10));
  const top=Math.round(clamp(up?y-ph-gap:y+th+gap,Math.min(62,h-ph-10),h-ph-10));

  const ax=left+pw/2,ay=up?top+ph-1:top+1;
  const bx=clamp(mx,10,w-10), by=clamp(up?y-5:y+th+5,8,h-8);
  const bend=Math.sign(shift)*Math.min(36,gap*.43);
  const cx=ax+(bx-ax)*.62+bend,cy=ay+(by-ay)*.39;
  const angle=Math.atan2(by-cy,bx-cx);
  const wing=(da,r)=>[bx-r*Math.cos(angle+da),by-r*Math.sin(angle+da)].join(' ');
  const path='M'+ax+' '+ay+' Q'+cx+' '+cy+' '+bx+' '+by+' M'+wing(.58,13)+' Q'+wing(.48,6)+' '+bx+' '+by+' Q'+wing(-.43,5)+' '+wing(-.54,11);
  return {left,top,path};
}
function useGuidePosition(ref,visible,mode,step,lang){
  const [spot,move]=useState(null);
  useEffect(()=>{
    const note=ref.current;
    if(!visible||!note?.getBoundingClientRect)return;
    let frame,previous='',observed;
    const schedule=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(place)};
    const resize=typeof ResizeObserver==='function'?new ResizeObserver(schedule):null;
    const updates=typeof MutationObserver==='function'?new MutationObserver(schedule):null;
    resize?.observe(note);
    updates?.observe(document.querySelector('.cd'),{childList:true,subtree:true});
    function place(){
      const page=mode==='diary'&&document.querySelector('.annual-book')?'annual':mode;
      const selector=guideTargets[page][step];
      const target=(mode==='cover'&&step===0&&document.querySelector('.sheet .btn-field'))||document.querySelector(selector);
      if(target && mode==='cover' && !previous){
        const scroll=target.closest('.cover-scroll');
        if(scroll && target.getBoundingClientRect().top<scroll.getBoundingClientRect().top)scroll.scrollTop=0;
      }
      const w=window.innerWidth,h=window.innerHeight;
      const rect=target?.getBoundingClientRect();
      if(observed!==target){
        if(observed)resize?.unobserve(observed);
        if(target)resize?.observe(target);
        observed=target;
      }
      if(rect?.width&&rect.height){
        const size=note.getBoundingClientRect();
        const key=[page,rect.left,rect.top,rect.width,rect.height,size.width,size.height,w,h].join();
        if(previous!==key){
          previous=key;
          move({...guideLayout(rect,size,w,h),page,step});
        }
      }else if(previous){previous='';move(null)}
    }
    const events=['resize','scroll','transitionend','animationend'];
    events.forEach(k=>window.addEventListener(k,schedule,true));
    window.visualViewport?.addEventListener('resize',schedule);
    place();
    return ()=>{
      resize?.disconnect();updates?.disconnect();cancelAnimationFrame(frame);
      events.forEach(k=>window.removeEventListener(k,schedule,true));
      window.visualViewport?.removeEventListener('resize',schedule);
    };
  },[visible,mode,step,lang]);
  return visible&&spot?.step===step?spot:null;
}

const seenTips=new Set();
function PageTips({lang,mode,arrival}){
  const cn=lang==='cn',id='cd.tips.v2.'+mode;
  const initial=mode==='diary'&&arrival?1:0;
  const [step,go]=useState(initial),[visible,show]=useState(()=>{
    if(seenTips.has(id)||(window.__krisPreview && mode==='board'))return false;
    try{return localStorage.getItem(id)!=='seen'}catch{return true}
  });
  const root=useRef(null),trigger=useRef(null);
  const close=(focus=false)=>{
    show(false);
    if(focus)trigger.current?.focus?.({preventScroll:true});
  };
  useEffect(()=>{
    if(!visible)return;
    // Also remember this in memory for private or storage-restricted tabs.
    seenTips.add(id);
    try{localStorage.setItem(id,'seen')}catch{}
    const outside=e=>{
      if(!root.current?.contains(e.target)&&!e.target.closest?.('.lang-switch'))close();
    };
    const escape=e=>{
      if(e.key==='Escape'){e.stopPropagation();close(root.current?.contains(document.activeElement))}
    };
    document.addEventListener('pointerdown',outside,true);
    document.addEventListener('focusin',outside,true);
    document.addEventListener('keydown',escape,true);
    document.addEventListener('drop',outside,true);
    document.addEventListener('wheel',outside,{passive:true,capture:true});
    return ()=>{
      document.removeEventListener('pointerdown',outside,true);
      document.removeEventListener('focusin',outside,true);
      document.removeEventListener('keydown',escape,true);
      document.removeEventListener('drop',outside,true);
      document.removeEventListener('wheel',outside,true);
    };
  },[visible,id]);
  const note=useRef(null),spot=useGuidePosition(note,visible,mode,step,lang);
  const tips=PAGE_TIPS[lang][spot?.page||mode];
  const label=cn?'操作提示':'Page tips',last=step===tips.length-1;
  return <div className="cd-tips" ref={root} data-fx="none" onKeyDown={e=>{if(visible)e.stopPropagation()}}>
    <button ref={trigger} className="btn btn-bare tips-trigger" title={label} aria-label={label} aria-expanded={visible}
      aria-controls={visible?'page-tips':undefined} onClick={()=>{if(visible)close();else{go(0);show(true)}}}>
      <Icon name="question" size={21}/>
    </button>
    {spot&&<svg className="tip-pointer" key={step} aria-hidden="true">
      <path pathLength="1" d={spot.path}/><path pathLength="1" d={spot.path}/>
    </svg>}
    {visible&&<aside ref={note} style={spot?{left:spot.left,top:spot.top}:{visibility:'hidden',left:0,top:0}} className={'tips-paper tips-'+mode} id="page-tips" aria-label={label}>
      <button className="tips-close" aria-label={cn?'关闭提示':'Dismiss tips'} onClick={()=>close(true)}><Icon name="close" size={16}/></button>
      <div aria-live="polite" aria-atomic="true">
        <h2>{tips[step]}</h2>
      </div>
      <div className="tips-controls">
        <button className="tips-prev" aria-label={cn?'上一条提示':'Previous tip'} disabled={!step} onClick={()=>go(step-1)}><Icon name="prev" size={15}/></button>
        <span>{step+1} / {tips.length}</span>
        <button className="tips-next" onClick={()=>last?close(true):go(step+1)}>
          {last?(cn?'知道了':'Got it'):(cn?'下一条':'Next tip')}{!last&&<Icon name="next" size={14}/>}
        </button>
      </div>
    </aside>}
  </div>;
}
function clickFeedback(e){
  const btn=e.target.closest?.('button'); if(!btn||btn.disabled)return;
  const fx=btn.closest('[data-fx]')?.dataset.fx;
  if(fx!=='none')tactile.cue(fx || (btn.closest('.layout-list')?'page':btn.closest('.thumbs')?'stamp':'tap'));
}
function dayPeriod(hour){return hour<5||hour>=22?0:hour<12?1:hour<18?2:3}
function deskTime(now){return [now.getHours(),now.getMinutes()].map(n=>String(n).padStart(2,'0')).join(':')}
function deskLayout(w,h){
  const narrow=(w<740&&h>w*1.08)||h>w*1.26;
  const squat=h<475&&!narrow;
  const compact=w<=740||h<=530;
  const box=(x,y,width,height)=>({left:Math.round(x-width/2),top:Math.round(y-height/2),width:Math.round(width),height:Math.round(height)});
  // Keep the desktop layout and the notebook scale independent of the phone envelope.
  const phone=narrow&&w<600;
  const baseWidth=narrow?Math.min(w*.90,(h-180)/1.56,580):Math.min(w*.446,h*(squat ? .59:.705),705);
  const mw=Math.max(155,phone?baseWidth*(82/90):baseWidth);
  const mh=mw*1363/1154;
  const cy=narrow?Math.max(105+mh/2,(h-66)/2):h*.5;
  const mail=box(w/2,cy,mw,mh),bottom=mail.top+mail.height,free=h-bottom;
  const margin=(w-mw)/2,side=margin-Math.min(249,margin*.49);
  const tw=Math.max(squat?114:0,mw*(compact ? .435:.38));
  const tipY=squat?bottom+21:mail.top+mh*.92;
  const tipX=w/2-tw*.978-mw*.006-6;
  const noteSize=narrow?Math.min(24,w*.046):Math.max(14,Math.min(30,side*.143,h*.036));
  const labelY=narrow?bottom+Math.min(54,free*.237):tipY-Math.min(noteSize*1.85,(tipY-cy)*.22);
  const separation=Math.max(tw*.54,Math.min(w*.226,110));
  const anchor=narrow?w/2-separation:side;
  const labelWidth=narrow?Math.min(separation*2-5,228):Math.min(2*side-6,8.8*noteSize);
  const cue=box(anchor,labelY,labelWidth,Math.max(34,noteSize*1.45));
  const vision=box(w-anchor,labelY,labelWidth,Math.max(34,noteSize*1.45));
  // Pair the two equally weighted captions with their respective ticket edges.
  const strokes=[-1,1].map(sign=>{
    const x=narrow?w/2+sign*tw*.55:sign===1?w-tipX:tipX;
    const y=narrow?bottom-mw*.025:tipY;
    const unit=narrow?Math.min(1.05,free/240):noteSize/28;
    const path=narrow?'M'+Math.min(0,(separation-.55*tw)/unit-27)+' 32 Q-5 33 0 0 M-9 9 L0 0 L6 13':
      'M'+((tipX-side)/unit-18)+' -25 Q'+((tipX-side)/unit*.65)+' 22 0 0 M14 -6 Q6 -2 0 0 L11 13';
    return {x,y,sx:unit*sign,sy:unit,path};
  });
  // The diary sits on its own row below the two ticket captions on phones.
  const bookSpace=phone?free-Math.max(0,baseWidth-mw)*1363/1154/2:free;
  const bookW=narrow?Math.min(bookSpace*.545,w*.36,191):Math.min(margin*.75,305,h*.34);
  const by=narrow?bottom+free*.636:Math.min(cy+mh*.04,labelY-bookW/2-noteSize*1.8);
  const shift=narrow?Math.min(9,w*.02):Math.max(0,Math.min(24,bookW*.085,side-bookW*.5-18));
  const bx=(narrow?w/2+bookW*.55:w-side)+shift;
  const books=box(bx,by,bookW,bookW);
  const labelW=narrow?Math.min(w*.39,180,bookW*1.4):Math.min(218,Math.max(112,bookW*.8),margin*.96);
  const arrow=narrow?box(books.left-labelW*.54,Math.min(by,h-51-labelW*.15),labelW,labelW*.395):
    box(bx-bookW*.065,books.top-labelW*.178,labelW,labelW*.395);
  const clockW=narrow?Math.min(w*.84,332):Math.min(margin*.83,290,h*.47);
  const clock=narrow?box(w*.5,(mail.top+54)/2,clockW,Math.min(56,clockW*.16)):
    box(side,Math.max(arrow.top+arrow.height*.61,104),clockW,clockW*.45);
  const clockSize=narrow?Math.min(clockW*.091,(mail.top-53)*.46):Math.min(54,clockW*.183);
  return {mail,clock,clockSize,books,arrow,cue,vision,noteSize,strokes,narrow,squat};
}
// All paper marks move with the desk. Coordinates are relative to the envelope.
const deskInk = {
  star:'M-1 -23 L5 -6 L23 -7 L9 4 L15 21 L0 11 L-16 22 L-10 4 L-24 -6 L-6 -6 Z',
  glint:'M-2 -24 Q0 -4 19 -1 Q2 0 1 23 Q-2 2 -18 2 Q-2 -1 -2 -24Z',
  daisy:'M-4 -8 C-13 -29 10 -30 4 -8 C13 -30 28 -13 9 -4 C32 -11 29 11 9 4 C30 14 12 29 4 9 C12 29 -12 30 -4 9 C-14 29 -31 13 -9 4 C-30 12 -31 -11 -9 -4 C-30 -12 -13 -29 -4 -8Z',
  rays:'M-13 9 Q-20 5 -24 0 M-7 3 L-12 -13 M2 0 Q3 -11 8 -17',
  pointer:'M2 2L5 22L10 16L15 24L19 21L14 14L22 13Z'
};
function deskMarks(box){
  const {mail:m,narrow,squat}=box;
  const u=Math.min(m.width,550),ink='#232332',butter='#ffda62',sky='#a9cfff',pink='#ffaec2';
  const mark=(kind,x,y,size,angle,fill,stroke=ink)=>({
    path:deskInk[kind],x:m.left+x*m.width,y:m.top+y*m.height,size:size*u,angle,fill,stroke,
    weight:kind==='rays'?2:Math.max(1.12,Math.min(1.8,size*u*.055))
  });
  const marks=[
    mark('daisy',.003,.211,.093,-11,butter),
    mark('star',1.003,.575,.082,12,sky)
  ];
  if(!squat){
    marks.push(mark('star',.946,.026,.049,14,pink));
    marks.push(mark('glint',-.029,.432,.056,-13,butter));
  }
  if(!narrow&&!squat){
    marks.push(mark('star',-.17,.659,.041,-15,pink));
    marks.push(mark('rays',.982,.144,.067,59,'none','#274788'));
  }
  return marks;
}
function DeskMarks({box}){
  return <svg className="desk-marks" aria-hidden="true" focusable="false" strokeLinejoin="round" strokeLinecap="round">
    {deskMarks(box).map(({path,x,y,angle,size,fill,stroke,weight},i)=>
      <path key={i} d={path} fill={fill} stroke={stroke} strokeWidth={weight*48/size}
        transform={'translate('+x+' '+y+') rotate('+angle+') scale('+size/48+')'}/>)}
  </svg>;
}


function SelectionFrame(){
  return <i className="selection-frame" aria-hidden="true">
    {[[0,0],[50,0],[100,0],[100,50],[100,100],[50,100],[0,100],[0,50]].map(([x,y],i)=>
      <i key={i} style={{left:x+'%',top:y+'%'}}/>)}
    <svg className="clock-cursor" viewBox="0 0 24 26" fill="#162749" stroke="#fffdf6" strokeWidth="1.6" strokeLinejoin="round" focusable="false"><path d={deskInk.pointer}/></svg>
  </i>;
}
function TicketNotes({box,viewW,viewH,lang,year,open}){
  const t=HT[lang],size=box.noteSize;
  const fontSize=lang==='cn'
    ?Math.min(Math.max(13,size*.72),box.cue.width/7.3)
    :Math.min(size,box.cue.width/8.5);
  return <>
    <svg className="vision-pointer" width={viewW} height={viewH} aria-hidden="true" fill="none" stroke="#283e60" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
      {box.strokes.map(({x,y,sx,sy,path},i)=><path key={i} transform={'translate('+x+' '+y+') scale('+sx+' '+sy+')'} d={path}/>)}
    </svg>
    <button className="cover-note" data-fx="page" style={{...box.cue,fontSize}} onClick={()=>open('cover')} aria-label={t.coverCue+' · '+t.cover}>{t.coverCue}</button>
    <button className="vision-note" data-fx="page" style={{...box.vision,fontSize}} onClick={()=>open('board')} aria-label={t.boardCue+' '+year+' · '+t.board}>{t.boardCue} <span>{year}</span></button>
  </>;
}


// Two print labels on the envelope. All measurements use the same 400 × 128 canvas.
function ticketFace(cn){
  return cn?'600 42px "Songti SC", "STSong", "Noto Serif SC", SimSun, serif':'italic 700 51px "Times New Roman", Times, "Liberation Serif", serif';
}
function drawTicket(p,which,lang){
  const board=which==='board',cn=lang==='cn';
  const [stock,print]=board?['#263c62','#fff6e0']:['#c6d9ed','#1c263f'];
  p.save();p.scale(p.canvas.width/400,p.canvas.height/128);
  p.fillStyle=stock;p.strokeStyle=print;
  const shape=new Path2D('M9 16H309a8 8 0 0 0 16 0H391V52a12 12 0 0 0 0 24V112H325a8 8 0 0 0 -16 0H9V76a12 12 0 0 0 0 -24Z');
  p.fill(shape);p.clip(shape);
  p.lineWidth=2.15;
  p.stroke(new Path2D('M308 25H28Q28 35 18 35V45C34 51 34 77 18 83V93Q28 93 28 103H308 M326 25H372Q372 35 382 35V45C366 51 366 77 382 83V93Q372 93 372 103H326'));
  p.fillStyle=print; for(let y=30;y<=98;y+=8)p.fillRect(316,y,2,4);
  p.textBaseline='alphabetic';p.textAlign='center';
  p.font=ticketFace(cn);
  if('letterSpacing' in p)p.letterSpacing=cn?'4px':'-1.8px';
  const label=HT[lang][which], m=p.measureText(label);
  p.fillText(label,170,64+((m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)||36)/2,249);
  p.lineWidth=3.6;p.stroke(new Path2D('M337 75L359 53M339 53H359V73'));
  p.fillStyle=p.createPattern(paperGrain,'repeat');
  for(let i=0;i<3;i++){p.fillRect(-35,-35,480,200);p.translate(-8,-12)}
  p.restore();
}
function drawDiaryLabel(p,lang,narrow){
  const t=HT[lang],cn=lang==='cn';
  p.save();p.scale(p.canvas.width/400,p.canvas.height/158);p.lineCap=p.lineJoin='round';
  const line=(d,color,w)=>{p.strokeStyle=color;p.lineWidth=w;p.stroke(new Path2D(d))};
  const write=(text,x,y,font,max,color='#222320',stroke=0)=>{
    p.textBaseline='middle';p.textAlign='center';p.font=font;p.fillStyle=p.strokeStyle=color;p.fillText(text,x,y,max);
    if(stroke){p.lineWidth=stroke;p.strokeText(text,x,y,max)}
  };
  p.translate(narrow?-3:2,0);p.rotate(-.077);
  write(t.diary,narrow?153:186,narrow?80:65,BOARD_FONTS.hand(cn?37:50),275,'#20201d',cn ? .15:.85);
  if(narrow)line('M181 124Q298 167 381 80M346 88L381 80L376 114','#293d6a',4);
  else line('M327 82C373 103 331 152 303 125C282 105 328 97 311 134Q304 151 278 169M287 148L276 171L301 172','#263d6b',4.2);
  p.restore();
}
function PaperArt({part,lang,narrow}){
  const r=useRef(null),ticket=part==='board'||part==='cover';
  useEffect(()=>{
    const el=r.current;let current=true;
    const paint=()=>{
      if(!current)return;
      const p=el.getContext('2d');p.clearRect(0,0,el.width,el.height);
      if(ticket)drawTicket(p,part,lang);else drawDiaryLabel(p,lang,narrow);
    };
    paint();
    if(document.fonts)Promise.allSettled([document.fonts.load(ticket?ticketFace(lang==="cn"):BOARD_FONTS.hand(48),HT[lang][part]||HT[lang].diary)]).then(paint);
    return ()=>{current=false};
  },[part,lang,narrow,ticket]);
  return <canvas aria-hidden="true" ref={r} width="1000" height={ticket?320:395}/>;
}

function Postmark({lang,today}){
  const lines=<svg viewBox="0 0 52 25" aria-hidden="true"><path d="M1 7Q8 2 17 6T34 6T51 6 M1 13Q8 8 17 12T34 12T51 12 M1 19Q8 14 17 18T34 18T51 18" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round"/></svg>;
  return <div className="postmark">{lines}<time dateTime={formatStamp(today,'cn').replaceAll('.','-')}>{formatStamp(today,lang)}</time>{lines}</div>;
}
function useLocalMinute(){
  const [now,tick]=useState(()=>new Date());
  useEffect(()=>{
    let timer;
    const sync=()=>{
      clearTimeout(timer);
      const local=new Date();
      tick(local);
      timer=setTimeout(sync,60000-local.getSeconds()*1000-local.getMilliseconds());
    };
    sync();
    document.addEventListener('visibilitychange',sync);
    window.addEventListener('pageshow',sync);
    window.addEventListener('focus',sync);
    return ()=>{
      clearTimeout(timer);
      document.removeEventListener('visibilitychange',sync);
      window.removeEventListener('pageshow',sync);
      window.removeEventListener('focus',sync);
    };
  },[]);
  return now;
}
function Sunlight(){
  return <img className="desk-light" alt="" aria-hidden="true" draggable={false} src="assets/olive-shadow.webp"/>;
}
const defaultView={x:0,y:0,z:1};
const zoomDesk=(s,k,x=0,y=0)=>{
  const z=Math.max(.45,Math.min(2.8,s.z*k));
  return {x:x+(s.x-x)*z/s.z,y:y+(s.y-y)*z/s.z,z};
};
function Home({lang,onOpen,leaving,viewW,viewH}){
  const now=useLocalMinute(), t=HT[lang], box=deskLayout(viewW,viewH);
  const desk=useRef(null),[camera,move]=useState(defaultView),[dragging,drag]=useState(false);
  const pts=useRef(new Map()),block=useRef(false),start=useRef(null);
  const center=()=>move(defaultView);
  useEffect(()=>{center();pts.current.clear();drag(false)},[viewW,viewH]);
  useEffect(()=>{
    const el=desk.current;
    const wheel=e=>{
      if(leaving||e.target.closest('.zoom-tools'))return;
      e.preventDefault();
      const f=Math.exp(-Math.max(-.34,Math.min(.34,e.deltaY*(e.ctrlKey ? .009 : e.deltaMode ? .07 : .0018))));
      move(s=>zoomDesk(s,f,e.clientX-viewW/2,e.clientY-viewH/2));
    };
    const keys=e=>{
      if(e.target?.closest?.('.cd-tips')||e.metaKey||e.ctrlKey||e.altKey||leaving||document.querySelector('[role="dialog"], .modal'))return;
      if(e.key==='0'||e.key==='Home')center();
      else if(['+','=','-'].includes(e.key))move(s=>zoomDesk(s,e.key==='-'?1/1.22:1.22));
      else if(e.key.startsWith('Arrow'))move(s=>({...s,x:s.x+({ArrowLeft:45,ArrowRight:-45}[e.key]||0),y:s.y+({ArrowUp:45,ArrowDown:-45}[e.key]||0)}));
      else return;e.preventDefault();
    };
    el.addEventListener('wheel',wheel,{passive:false});window.addEventListener('keydown',keys);
    return ()=>{el.removeEventListener('wheel',wheel);window.removeEventListener('keydown',keys)};
  },[viewW,viewH,leaving]);
  const metric=()=>{
    const [a,b=a]=[...pts.current.values()];
    return {x:(a.x+b.x)/2-viewW/2,y:(a.y+b.y)/2-viewH/2,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))};
  };
  function down(e){
    if(e.button!==0||e.target.closest('.zoom-tools')||leaving)return;
    if(!pts.current.size){block.current=false;start.current=[e.clientX,e.clientY]}
    pts.current.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pts.current.size>1)block.current=true;
    (e.target.closest('button')||desk.current).setPointerCapture?.(e.pointerId);
  }
  function pan(e){
    if(!pts.current.has(e.pointerId))return;
    const a=metric();
    if(!block.current&&Math.hypot(e.clientX-start.current[0],e.clientY-start.current[1])<5)return;
    block.current=true;drag(true);
    pts.current.set(e.pointerId,{x:e.clientX,y:e.clientY});const b=metric();
    move(s=>{const k=zoomDesk(s,b.d/a.d,a.x,a.y);return {...k,x:k.x+b.x-a.x,y:k.y+b.y-a.y}});
  }
  function up(e){pts.current.delete(e.pointerId);if(!pts.current.size)drag(false)}
  const {x,y,z}=camera,g=z*24, open=id=>onOpen(id);
  const cls=['home',leaving?'leaving':'',dragging?'panning':'',box.narrow?'portrait':'',box.squat?'squat':''].join(' ');
  return <main ref={desk} className={cls} style={{height:viewH,backgroundSize:g+'px '+g+'px',backgroundPosition:(viewW/2+x)+'px '+(viewH/2+y)+'px'}}
    onPointerDown={down} onPointerMove={pan} onPointerUp={up} onPointerCancel={up} onLostPointerCapture={up}
    onClickCapture={e=>{if(block.current&&e.detail&&!e.target.closest('.zoom-tools')){e.stopPropagation();e.preventDefault()}}}
    onDoubleClick={e=>{if(!e.target.closest('button'))center()}}>
    <Sunlight/>
    <div className="desk-plane" style={{transform:'translate3d('+x+'px,'+y+'px,0) scale('+z+')'}} >
      <div className={box.narrow?"desk-clock compact":"desk-clock"} style={{...box.clock,fontSize:box.clockSize}}>
        <time dateTime={deskTime(now)}>{deskTime(now)}<SelectionFrame/></time>
        <span>{t.greetings[dayPeriod(now.getHours())]}</span>
      </div>
      <div className="mail" style={box.mail}>
        <img className="post" src="assets/letter.webp" alt="" width="1154" height="1363" draggable="false"/>
        <div className="imprint"><Postmark lang={lang} today={now}/><h1 aria-label={'Color Diary · '+GREETINGS[lang]}>{GREETINGS[lang]}</h1></div>
        <div className="doors" data-fx="page">{['cover','board'].map(id=><button key={id} className={'door '+id} onClick={()=>open(id)}>
          <span className="cd-sr">{t[id]}</span><PaperArt part={id} lang={lang}/>
        </button>)}</div>
      </div>
      <DeskMarks box={box}/>
      <TicketNotes box={box} viewW={viewW} viewH={viewH} lang={lang} year={boardYear([],now)} open={open}/>
      <button className="desk-diary" data-fx="page" style={box.books} onClick={()=>open('diary')} aria-label={t.diary}>
        <img src="assets/diary-books.webp" alt="" draggable="false"/>
        <span style={{...box.arrow,top:box.arrow.top-box.books.top,left:box.arrow.left-box.books.left}}><PaperArt part="arrow" lang={lang} narrow={box.narrow}/></span>
      </button>
    </div>
    <div className="zoom-tools" data-fx="zoom">
      <button aria-label={t.zoomOut} onClick={()=>move(s=>zoomDesk(s,1/1.2))} disabled={z<=.45}><Icon name="minus" size={18}/></button>
      <button title={t.reset} aria-label={t.reset} onClick={center}>{Math.round(z*100)}%</button>
      <button aria-label={t.zoomIn} onClick={()=>move(s=>zoomDesk(s,1.2))} disabled={z>=2.8}><Icon name="plus" size={18}/></button>
      <button aria-label={t.reset} title={t.reset} onClick={center}><Icon name="center" size={19}/></button>
    </div>
    {!box.narrow&&!box.squat&&<small className="desk-help">{t.help}</small>}
  </main>;
}
