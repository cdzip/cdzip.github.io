(() => {
'use strict';
const root=document.getElementById('story-panel'), data=window.CDStoryData;
if(!root||!data)return;
const chapters=data.chapters, byId=Object.fromEntries(chapters.map(c=>[c.id,c]));
const names={all:'All',caio:'CAIO',dohwan:'DO HWAN',han:'韓煥',ao:'奧煥'};
const colors={all:'#B1C7D6',caio:'#9298A0',dohwan:'#A8C6FF',han:'#B19AC8',ao:'#D99A9A'};
const events=[...data.events,...chapters].sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')));
const places=[
{id:'ondo',name:'ONDO｜온도',where:'麻浦區西橋洞',desc:'道煥阿姨經營的虛構咖啡廳。10:00–22:00，奶油白、原木與暖色燈光。靠窗雙人桌是道煥的固定座位。',x:30,y:30},
{id:'caio-home',name:'凱奧的家',where:'麻浦區合井洞',desc:'獨居的漢江景觀高樓公寓。',x:19,y:42,home:'caio'},
{id:'dohwan-home',name:'道煥的家',where:'瑞草區盤浦洞',desc:'與父母同住的自家公寓。',x:65,y:68,home:'dohwan'},
{id:'university',name:'首爾大學',where:'冠岳區 · 冠岳校區',desc:'道煥就讀電機資訊工程學部。',x:34,y:88,route:'timetable',routeText:'查看課表'},
{id:'training',name:'GS Champions Park',where:'京畿道九里市',desc:'凱奧的球隊訓練基地。',x:86,y:13,route:'training',routeText:'查看訓練表'},
{id:'stadium',name:'首爾世界盃競技場',where:'麻浦區',desc:'首爾FC主場，兩人第一次相遇的地方。',x:12,y:15}
];
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const safeGet=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const safeSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const mobile=matchMedia('(max-width:650px)');
let state={view:'timeline',filter:'all'}, menu=!mobile.matches, prefs={size:0,theme:'white',language:'both',font:'sans',...safeGet('cd-story-settings-v28',{})};
if(!['sans','round','serif'].includes(prefs.font))prefs.font='sans';
if(!['white','warm','dark'].includes(prefs.theme))prefs.theme='white';
if(!['both','original','zh'].includes(prefs.language))prefs.language='both';
prefs.size=Math.max(-2,Math.min(8,Number(prefs.size)||0));
let currentReader=null,restoring=false,returnRoute='story?view=chapters',saved=safeGet('cd-story-progress',{});
const days=['SUN','MON','TUE','WED','THU','FRI','SAT'];
const dateText=c=>c.date.slice(5).replaceAll('-','.')+(c.date.length===10?' '+days[new Date(c.date+'T12:00:00Z').getUTCDay()]+'.':'')+(c.time?' '+c.time+' (KST)':'');
const ageLabel=y=>{const yr=Number(y),caio='<span class="st-age-caio">凱奧'+(yr-2000)+'歲</span>',dohwan='<span class="st-age-dohwan">道煥'+(yr-2004)+'歲</span>';return yr===2000?caio:yr===2004?dohwan:caio+'<span class="st-age-sep">｜</span>'+dohwan;};
const route=(view,params={})=>'story?'+new URLSearchParams({view,...params}).toString();
const button=(label,r,extra='')=>'<button type="button" data-story-route="'+esc(r)+'" '+extra+'>'+esc(label)+'</button>';
const chip=cat=>'<span class="st-chip" style="--st-category:'+colors[cat]+'">'+esc(names[cat])+'</span>';
const fileCard=c=>'<button type="button" class="st-file-card '+c.volume+'" data-story-route="'+route('reader',{id:c.id})+'"><span class="st-file-bar">▤ chapter_'+String(c.number).padStart(2,'0')+'.txt <span>□</span></span><span class="st-file-body"><span><small>'+names[c.volume]+(c.time?' · '+c.time:'')+'</small><strong>'+esc(c.title)+'</strong></span><span aria-hidden="true">↗</span></span></button>';
const readerLink=c=>button(c.title,route('reader',{id:c.id}),'class="st-title-link"');
const volumesOpen=new Map(), yearsOpen=new Map(), monthsOpen=new Map(), listPositions=new Map();
const listKey=s=>s.view==='timeline'?'timeline:'+s.filter:s.view==='chapters'?'chapters':s.view==='locations'?'locations:'+(s.place||'ondo'):null;
let showSequence=0;
const renderTimeline=()=>{
 const filtered=events.filter(e=>state.filter==='all'||e.category===state.filter);
 const groups={};
 filtered.forEach(e=>{const [y,m,d]=e.date.split('-');(((groups[y]??={})[m]??={})[d||'']??=[]).push(e)});
 return '<div class="st-heading"><h2>Timeline</h2><span>KST</span></div>'+Object.entries(groups).map(([y,months])=>'<details class="st-year" data-year="'+y+'" '+((yearsOpen.get(y)??(y==='2023'))?'open':'')+'><summary><span class="st-year-tab"><i class="st-folder"></i>'+ageLabel(y)+'</span><span class="st-year-count">'+Object.values(months).reduce((n,ds)=>n+Object.values(ds).reduce((a,es)=>a+es.length,0),0)+' records</span></summary>'+Object.entries(months).sort(([a],[b])=>Number(a)-Number(b)).map(([m,dates])=>'<details class="st-month" data-month="'+y+'-'+m+'" '+((monthsOpen.get(y+'-'+m)??true)?'open':'')+'><summary>'+m+' 月</summary><div class="st-days">'+Object.entries(dates).sort(([a],[b])=>a.localeCompare(b)).map(([d,items])=>'<div class="st-day"><span class="st-date">'+(d?m+'.'+d:m+' 月')+'</span><div class="st-day-items">'+items.map(e=>'<div class="st-event" style="--st-category:'+colors[e.category]+'"><div class="st-event-meta" '+(e.id?'hidden':'')+'>'+(!e.id&&e.time?'<time>'+e.time+'</time>':'')+chip(e.category)+'</div>'+(e.id?fileCard(e):'<span class="st-event-title">'+esc(e.title)+'</span>')+(e.note?'<p>'+esc(e.note)+'</p>':'')+'</div>').join('')+'</div></div>').join('')+'</div></details>').join('')+'</details>').join('');
};
const renderChapters=()=>'<div class="st-heading"><h2>Chapters</h2></div>'+['han','ao'].map(v=>'<details class="st-volume" data-volume="'+v+'" '+((volumesOpen.get(v)??(v==='ao'))?'open':'')+'><summary>'+names[v]+' <small>'+chapters.filter(c=>c.volume===v).length+' 篇</small></summary>'+chapters.filter(c=>c.volume===v).map(c=>'<button type="button" class="st-chapter" data-story-route="'+route('reader',{id:c.id})+'"><span class="st-num">'+String(c.number).padStart(2,'0')+'</span><span><strong>'+esc(c.title)+'</strong><small>'+esc(dateText(c))+'</small></span><span aria-hidden="true">›</span></button>').join('')+'</details>').join('');
function renderLocations(){
 const p=places.find(x=>x.id===state.place)||places[0];
 return '<div class="st-heading"><h2>Locations</h2></div><div class="st-map" aria-label="首爾生活圈示意圖"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><rect width="100" height="100" fill="#e9edf0"/><path d="M0 30L25 26 48 33 70 24 100 34M0 73L30 75 45 61 77 80 100 72M11 0L17 35 23 70 11 100M49 0L53 23 45 61 58 100M77 0L72 35 80 65 86 100" fill="none" stroke="#fafafa" stroke-width="2"/><path d="M-5 51 Q16 64 34 47 T67 48 T105 45" fill="none" stroke="#bfd5df" stroke-width="10"/><path d="M-5 51 Q16 64 34 47 T67 48 T105 45" fill="none" stroke="#afc9d8" stroke-width="0.6"/></svg><span class="st-river">漢江</span>'+places.map(x=>'<button type="button" class="st-pin" style="left:'+x.x+'%;top:'+x.y+'%" aria-pressed="'+(p.id===x.id)+'" data-story-route="'+route('locations',{place:x.id})+'"><span></span><b>'+esc(({ondo:'ONDO','caio-home':'凱奧家','dohwan-home':'道煥家',university:'首爾大學',training:'訓練基地',stadium:'球場'})[x.id])+'</b></button>').join('')+'</div><p class="st-map-note">相對位置示意，非實際比例或住宅地址。</p><div class="st-location-list">'+places.map(x=>button(x.name,route('locations',{place:x.id}),'aria-pressed="'+(x.id===p.id)+'"')).join('')+'</div><section class="st-location-card"><h3>'+esc(p.name)+'</h3><p class="st-muted">'+esc(p.where)+'</p><p>'+esc(p.desc)+'</p>'+(p.home?'<button data-story-home="'+p.home+'">查看居住環境 ↗</button>':'')+(p.route?button(p.routeText,p.route):'')+'<h4>相關篇章</h4>'+chapters.filter(c=>c.places.includes(p.id)).map(c=>readerLink(c)).join('')+'</section>';
}
const unquote=s=>s.replace(/^「|」$/g,'');
const pair=block=>{
 const lines=block.split('\n');
 const last=lines.at(-1);
 if(lines.length>1&&/^（.*）$/.test(last))return {original:lines.slice(0,-1).join('\n'),translation:last.slice(1,-1)};
 return {original:block,translation:''};
};
function renderPair(p,chat=false){
 if(p.media){const {kind,value,alt}=p.media;if(kind==='reaction')return '<span class="st-reaction">'+esc(value)+'</span>';return '<button class="st-chat-photo" data-story-image="'+esc(value)+'"><img src="'+esc(value)+'" alt="'+esc(alt||'訊息圖片')+'"></button>';}
 let o=p.original,t=p.translation;
 if(chat){o=unquote(o);t=unquote(t)}
 else if(t&&o.startsWith('「')&&o.endsWith('」'))t='「'+unquote(t)+'」';
 return '<span class="st-original">'+esc(o)+'</span>'+(t?'<span class="st-translation">'+esc(t)+'</span>':'');
}
function parseBody(c){
 const blocks=c.body.split(/\n\s*\n/), out=[];
 let chatEnabled=false,speaker='',pending='',group=null,batch=null,chatTitle='Instagram Direct';
 const close=()=>{group=null;batch=null;speaker=''};
 const bubble=(p)=>{
   if(!batch){batch={type:'chat',title:chatTitle,groups:[]};out.push(batch)}
   if(!group||group.speaker!==speaker||pending){group={speaker,time:pending,bubbles:[]};batch.groups.push(group);pending=''}
   group.bubbles.push(p);
 };
 for(const b0 of blocks){
  const b=b0.trim();if(!b)continue;
  if(b==='Instagram Direct Message'||b==='訊息'){chatTitle=b==='訊息'?'訊息':'Instagram Direct';chatEnabled=true;close();continue}
  if(chatEnabled&&/^\d\d:\d\d$/.test(b)){pending=b;group=null;continue}
  if(chatEnabled&&/^@(caio\.henrique|d0hwanii|朋友)$/.test(b)){speaker=b;group=null;continue}
  if(chatEnabled&&speaker&&/^\[\[(photo|sticker|reaction)\|/.test(b)){const [kind,value,alt]=b.slice(2,-2).split('|');bubble({original:'',translation:'',media:{kind,value,alt}});continue}
  if(chatEnabled&&speaker&&b.startsWith('「')&&(b.endsWith('」')||b.endsWith('）'))){bubble(pair(b));continue}
  close();
  if(b==='* * *'||b==='---')out.push({type:'break'});
  else out.push({type:'para',...pair(b)});
 }
 return out;
}
function renderBody(c){return parseBody(c).map(b=>{
 if(b.type==='break')return '<div class="st-scene" aria-label="場景分隔">⋆｡˚ 🦴 𓂃 🐾 ˚｡⋆</div>';
 if(b.type==='chat')return '<section class="st-chat"><header>'+esc(b.title)+'</header><div class="st-chat-body">'+b.groups.map(g=>'<div class="st-chat-group '+(g.speaker==='@d0hwanii'?'dohwan':'caio')+'"><div class="st-account">'+esc(g.speaker)+'</div>'+g.bubbles.map(p=>'<div class="st-bubble '+(p.translation?'st-has-translation':'')+'">'+renderPair(p,true)+'</div>').join('')+(g.time?'<time>'+g.time+'</time>':'')+'</div>').join('')+'</div></section>';
 return '<p class="st-paragraph '+(b.translation?'st-has-translation':'')+'">'+renderPair(b)+'</p>';
 }).join('')+(window.CDNotes?.snapshot(c.id)||'')+(c.images||[]).map(im=>'<figure class="st-illustration"><button data-story-image="'+esc(im.src)+'"><img src="'+esc(im.src)+'" alt="'+esc(im.alt||'故事插圖')+'"></button>'+(im.credit?'<figcaption>© '+esc(im.credit)+'</figcaption>':'')+'</figure>').join('')}
function renderReader(){
 const c=byId[state.id];if(!c)return renderChapters();
 const same=chapters.filter(x=>x.volume===c.volume),i=same.indexOf(c);
 return '<div class="st-reader" data-font="'+prefs.font+'" data-theme="'+prefs.theme+'" data-language="'+prefs.language+'" style="--st-delta:'+prefs.size+'px"><div class="st-reader-tools">'+button('‹ 返回',returnRoute)+'<button data-story-share type="button">複製連結</button><details class="st-settings"><summary>Aa</summary><div class="st-settings-box"><div><button data-size="-2" aria-label="縮小字級">A−</button><output>'+((mobile.matches?12:13)+prefs.size)+'px</output><button data-size="2" aria-label="放大字級">A＋</button></div><label>字型 <select data-pref="font"><option value="sans">黑體</option><option value="round">圓體</option><option value="serif">宋體</option></select></label><label>背景 <select data-pref="theme"><option value="white">白色</option><option value="warm">暖色</option><option value="dark">深色</option></select></label><label>語言 <select data-pref="language"><option value="both">原文＋翻譯</option><option value="original">原文</option><option value="zh">中文</option></select></label><label>繁簡 <select data-script-choice><option value="tw">繁體中文</option><option value="cn">简体中文</option></select></label><button type="button" data-story-reset>恢復預設</button></div></details></div><article><header class="st-reader-title"><span>'+names[c.volume]+' · '+String(c.number).padStart(2,'0')+'</span><h2>'+esc(c.title)+'</h2><time>'+esc(dateText(c))+'</time></header><div class="st-prose">'+renderBody(c)+'</div></article><nav class="st-reader-nav">'+(i>0?button('‹ '+same[i-1].title,route('reader',{id:same[i-1].id})):'<span></span>')+(i<same.length-1?button(same[i+1].title+' ›',route('reader',{id:same[i+1].id})):'<span></span>')+'</nav>'+button('返回',returnRoute,'class="st-reader-end"')+'</div>';
}
function sidebar(){
 const sel=(view,filter)=>state.view===view&&(!filter||state.filter===filter);
 return '<div class="st-tree"><div class="st-tree-root"><i class="st-folder"></i> STORY</div><div class="st-tree-trunk">'+button('Timeline',route('timeline',{filter:'all'}),'aria-pressed="'+false+'" class="st-tree-main"')+'<div class="st-tree-branches">'+Object.keys(names).map(k=>button(names[k],route('timeline',{filter:k}),'aria-pressed="'+sel('timeline',k)+'" style="--st-category:'+colors[k]+'" class="st-filter"')).join('')+'</div>'+button('Chapters',route('chapters'),'class="st-tree-main" aria-pressed="'+(sel('chapters')||sel('reader'))+'"')+button('Locations',route('locations'),'class="st-tree-main" aria-pressed="'+sel('locations')+'"')+'</div></div>';
}
function render(){
 root.innerHTML='<div class="st-toolbar"><button type="button" class="album-menu-button st-menu" aria-label="故事選單" aria-expanded="'+menu+'"><span></span><span></span><span></span></button></div><div class="st-layout '+(menu?'st-open':'')+'"><button type="button" class="st-backdrop" aria-label="關閉選單"></button><aside class="st-sidebar" '+(!menu?'inert':'')+'>'+sidebar()+'</aside><div class="st-main">'+(state.view==='reader'?renderReader():state.view==='chapters'?renderChapters():state.view==='locations'?renderLocations():renderTimeline())+'</div></div><div class="st-toast" role="status" hidden></div><dialog class="st-image-dialog"><button type="button" data-story-close>×</button><img alt="故事插圖"></dialog>';
 root.querySelectorAll('[data-pref]').forEach(s=>s.value=prefs[s.dataset.pref]);
 root.querySelectorAll('details[data-volume]').forEach(d=>d.addEventListener('toggle',()=>volumesOpen.set(d.dataset.volume,d.open)));
 root.querySelectorAll('details[data-year],details[data-month]').forEach(d=>d.addEventListener('toggle',()=>{(d.dataset.year?yearsOpen:monthsOpen).set(d.dataset.year||d.dataset.month,d.open)}));
}
function saveProgress(){if(!currentReader||restoring)return;const el=root.querySelector('.st-prose');if(el){saved[currentReader]=Math.max(0,Math.min(el.offsetHeight, -el.getBoundingClientRect().top+130));safeSet('cd-story-progress',saved)}}
function top(){document.querySelector('.archive').scrollIntoView({block:'start',behavior:'instant'})}
function setMenu(open){menu=open;const layout=root.querySelector('.st-layout');layout?.classList.toggle('st-open',open);const side=root.querySelector('.st-sidebar');if(side)side.inert=!open;root.querySelector('.st-menu')?.setAttribute('aria-expanded',String(open))}
function toast(t){const el=root.querySelector('.st-toast');el.textContent=t;el.hidden=false;clearTimeout(el._timer);el._timer=setTimeout(()=>el.hidden=true,1600)}
function updatePrefs(){safeSet('cd-story-settings-v28',prefs);const r=root.querySelector('.st-reader');if(r){r.dataset.font=prefs.font;r.dataset.theme=prefs.theme;r.dataset.language=prefs.language;r.style.setProperty('--st-delta',prefs.size+'px');r.querySelector('output').textContent=((mobile.matches?12:13)+prefs.size)+'px';r.querySelectorAll('[data-pref]').forEach(s=>s.value=prefs[s.dataset.pref])}}
const api={
 onNavigate:null,onHome:null,
 show(query){
  saveProgress();
  const previous=state, previousKey=listKey(previous), previousY=window.scrollY;
  const view=query.get('view')||'timeline',id=query.get('id'),filter=query.get('filter')||'all';
  if(view==='reader'&&byId[id]&&previous.view!=='reader'){
   if(previousKey&&!root.hidden){listPositions.set(previousKey,window.scrollY);root.querySelectorAll('details[data-year],details[data-month]').forEach(d=>(d.dataset.year?yearsOpen:monthsOpen).set(d.dataset.year||d.dataset.month,d.open));}
   returnRoute=previous.view==='timeline'?route('timeline',{filter:previous.filter}):previous.view==='locations'?route('locations',{place:previous.place||'ondo'}):route('chapters');
  }
  state={view:['timeline','chapters','locations','reader'].includes(view)?view:'timeline',id,filter:names[filter]?filter:'all',place:query.get('place')};
  if(state.view==='reader'&&!byId[id])state.view='chapters';
  currentReader=state.view==='reader'?id:null;restoring=true;render();
  const key=listKey(state), restoreList=previous.view==='reader'&&key&&listPositions.has(key), seq=++showSequence;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{if(seq!==showSequence||root.hidden)return;if(previous.view==='locations'&&state.view==='locations'){window.scrollTo({top:previousY,behavior:'instant'});}else if(restoreList){window.scrollTo({top:listPositions.get(key),behavior:'instant'});}else{top();if(currentReader&&previous.view!=='reader'&&!previousKey&&saved[currentReader]>0){const p=root.querySelector('.st-prose');window.scrollTo({top:window.scrollY+p.getBoundingClientRect().top-130+saved[currentReader],behavior:'instant'})}}restoring=false}));
 },
 leave(){saveProgress();currentReader=null;showSequence++;restoring=false},
 address(q){return q.get('view')==='reader'?'story/'+(q.get('id')||''):q.get('view')==='locations'?'story/locations':q.get('view')==='chapters'?'story/chapters':'story/timeline'},
 promo(){},
};
root.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.matches('.st-menu')){setMenu(!menu);return}
 if(b.matches('.st-backdrop')){setMenu(false);return}
 if(b.dataset.storyRoute){const r=b.dataset.storyRoute;if(mobile.matches)setMenu(false);api.onNavigate?.(r);return}
 if(b.dataset.storyHome){if(mobile.matches)setMenu(false);api.onHome?.(b.dataset.storyHome);return}
 if(b.hasAttribute('data-story-reset')){prefs={size:0,theme:'white',language:'both',font:'sans'};window.CDScript?.set('tw');updatePrefs();return}
 if(b.dataset.size){prefs.size=Math.min(8,Math.max(-2,prefs.size+Number(b.dataset.size)));updatePrefs();return}
 if(b.hasAttribute('data-story-share')){try{await navigator.clipboard.writeText(location.href);toast('已複製連結')}catch{const t=document.createElement('textarea');t.value=location.href;document.body.append(t);t.select();let ok=false;try{ok=document.execCommand('copy')}catch{}t.remove();toast(ok?'已複製連結':'無法複製，請使用瀏覽器分享')}return}
 if(b.dataset.storyImage){const d=root.querySelector('.st-image-dialog');d.querySelector('img').src=b.dataset.storyImage;d.showModal();return}
 if(b.hasAttribute('data-story-close'))root.querySelector('.st-image-dialog').close();
});
root.addEventListener('change',e=>{if(e.target.dataset.pref){prefs[e.target.dataset.pref]=e.target.value;updatePrefs()}});
mobile.addEventListener('change',()=>{setMenu(!mobile.matches);updatePrefs()});
window.addEventListener('pagehide',saveProgress);
let timer;window.addEventListener('scroll',()=>{if(currentReader&&!restoring){clearTimeout(timer);timer=setTimeout(saveProgress,180)}},{passive:true});
window.CDStory=api;
})();
