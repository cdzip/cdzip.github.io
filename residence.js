// CD.zip V25 — 住宅資料。修改 facts、rooms 的 description / notes 即可補充設定。
// rect = [x,y,width,height]；label = [x,y]；圖為角色設定示意，非建築施工圖。
(()=>{
 'use strict';
 const room=(id,name,rect,label,lines,description,notes,furniture='')=>({id,name,rect,label,lines,description,notes,furniture});
 const homes={
  caio:{
   name:'CAIO',ko:'합정동',accent:'#B0B4BD',base:'#DCE0E6',title:'CAIO’S HOME',
   facts:[['居住地','首爾麻浦區合井洞（합정동）'],['住宅','高級高樓塔式景觀公寓'],['格局','三房兩廳兩衛'],['面積','專用約 110 m²／供給約 140 m²（暫估）'],['居住方式','獨自租屋'],['交通','自用汽車，偶爾由隊友接送'],['室內風格','深灰、胡桃木、暖色燈光']],
   rooms:[
    room('collection','收藏室',[14,24,100,77],[70,63],['球衣球鞋','收藏室'],'專門存放球衣、球鞋及足球紀念品的房間。',['預留展示及收納空間。'],'<rect x="21" y="31" width="15" height="60" rx="1"/><rect x="39" y="31" width="65" height="13" rx="1"/>'),
    room('guest','客房',[14,101,100,68],[87,115],['客房'],'預留給親友留宿的房間。',['家人從巴西到韓國時可使用。'],'<rect x="22" y="116" width="57" height="40" rx="3"/><rect class="residence-linen" x="26" y="120" width="49" height="10" rx="2"/>'),
    room('master','主臥室',[14,203,100,65],[64,213],['主臥室'],'凱奧的私人房間，連接獨立衛浴及更衣室。',['大床；主臥內可直接進入衛浴和更衣室。'],'<rect x="31" y="222" width="65" height="37" rx="3"/><rect class="residence-linen" x="36" y="226" width="23" height="10" rx="2"/><rect class="residence-linen" x="64" y="226" width="25" height="10" rx="2"/>'),
    room('master-bath','主臥衛浴',[14,169,40,34],[34,181],['主臥','衛浴'],'凱奧專用的獨立衛浴，與主臥相通。',['不需經過公共區域。']),
    room('closet','更衣室',[54,169,60,34],[84,187],['更衣室'],'主臥附設更衣室。',['收納日常服飾。']),
    room('bath','公共衛浴',[150,24,64,54],[182,52],['公共衛浴'],'供客人及公共區域使用的衛浴。',['從走廊進入，不必經過主臥。']),
    room('laundry','洗衣間',[214,24,58,54],[243,52],['洗衣間'],'住宅的家務空間。',['預留洗衣及衣物整理位置。']),
    room('entry','玄關',[272,24,54,54],[299,51],['玄關'],'由玄關經過中門即可直接進入開放式公共空間。',['鞋櫃、落塵區及中門。'],'<rect x="315" y="29" width="7" height="40" rx="1"/>'),
    room('living','景觀客廳',[150,78,176,110],[243,101],['景觀客廳'],'完全開放式客餐廚的一部分，面向漢江景觀。',['大型沙發、電視、遊戲主機。','客廳與廚房、餐廳之間沒有隔牆。'],'<rect x="162" y="108" width="27" height="64" rx="5"/><rect x="190" y="145" width="26" height="27" rx="4"/><rect class="residence-linen" x="228" y="127" width="40" height="31" rx="7"/><rect x="307" y="118" width="7" height="54" rx="2"/>'),
    room('kitchen','廚房',[150,188,106,80],[204,239],['廚房'],'開放式廚房，與客廳和餐廳連通。',['設置中島；凱奧平時會自己做飯。'],'<rect x="161" y="245" width="89" height="15" rx="2"/><rect x="174" y="200" width="66" height="23" rx="3"/>'),
    room('dining','餐廳',[256,188,70,80],[286,204],['餐廳'],'與中島及客廳相通的用餐區。',['可供親友或隊友聚餐。'],'<rect x="265" y="211" width="43" height="29" rx="5"/>')
   ],
   // 開放式客餐廚用無邊框選取區；門洞以線段中斷呈現。
   open:['living','kitchen','dining'],
   walls:'M14 24H284 M309 24H326V268H14V24 M114 24V70 M114 91V137 M114 158V215 M114 236V268 M14 101H114 M14 169H114 M54 169V203 M14 203H22 M42 203H69 M92 203H114 M150 24V78H168 M193 78H235 M254 78H285 M312 78H326 M214 24V78 M272 24V78',
   windows:'M326 100V181 M326 195V264H260',
   passage:'<text x="133" y="135" transform="rotate(-90 133 135)" class="residence-map-minor">走廊</text><text x="241" y="183" class="residence-map-minor">開放式公共空間</text>',
   direction:'漢江景觀・雙面採光',entry:298
  },
  dohwan:{
   name:'DO HWAN',ko:'반포동',accent:'#A8C6FF',base:'#E1EAFB',title:'DO HWAN’S HOME',
   facts:[['居住地','首爾瑞草區盤浦洞（반포동）'],['住宅','自家高級家庭公寓'],['格局','三房兩廳兩衛'],['面積','專用約 95 m²／供給約 125 m²（暫估）'],['同住成員','父親、母親、道煥'],['交通','地鐵、公車'],['室內風格','奶油白、淺木色']],
   rooms:[
    room('parents-bath','父母衛浴',[14,24,56,53],[42,48],['父母衛浴'],'父母主臥內的獨立衛浴。',['淋浴間；由父母主臥進入。']),
    room('parents-closet','更衣室',[70,24,56,53],[97,52],['更衣室'],'父母的私人更衣室，與主臥相通。',['收納父母的衣物。']),
    room('parents','父母主臥',[14,77,112,75],[76,147],['父母主臥'],'靠近玄關的父母房間；獨立衛浴與更衣室安排在主臥後方。',['父母專用的睡眠及休息空間。'],'<rect x="28" y="91" width="61" height="47" rx="3"/><rect class="residence-linen" x="33" y="95" width="22" height="10" rx="2"/><rect class="residence-linen" x="60" y="95" width="23" height="10" rx="2"/>'),
    room('entry','玄關',[126,24,54,64],[153,52],['玄關'],'進玄關後經中門即可到達客廳，父母房間位於附近。',['鞋櫃、落塵區及中門。'],'<rect x="130" y="30" width="8" height="42" rx="1"/>'),
    room('bath','公共衛浴',[180,24,56,64],[222,49],['公共','衛浴'],'道煥平常洗澡、刷牙及盥洗的地方，客人也使用這間衛浴。',['浴缸及淋浴設備、米白或淺灰磁磚、暖白燈光。','大面鏡櫃；道煥有自己的毛巾及收納位置。'],'<rect class="residence-linen" x="187" y="30" width="22" height="40" rx="5"/>'),
    room('laundry','洗衣陽台',[236,24,90,28],[281,42],['洗衣陽台'],'廚房旁的家務空間。',['預留洗衣及整理衣物的位置。']),
    room('kitchen','廚房',[236,52,90,83],[281,103],['廚房'],'位於玄關進門後的客廳附近，連接餐廳。',['半開放式；以奶油白、淺木色為主。'],'<rect x="244" y="58" width="75" height="13" rx="1"/>'),
    room('dining','餐廳',[236,135,90,48],[281,160],['餐廳'],'家人共同用餐的空間，鄰近廚房與客廳。',['家庭公共空間。'],'<rect x="255" y="145" width="53" height="27" rx="5"/>'),
    room('bedroom','道煥房間',[14,152,112,116],[70,177],['道煥房間'],'住宅內側的私人房間，放學後可以在這裡自習或休息。',['大書桌、雙螢幕電腦、參考書及可愛小物。','平時使用公共衛浴，房內沒有獨立衛浴。'],'<rect x="22" y="194" width="42" height="63" rx="3"/><rect class="residence-linen" x="27" y="198" width="32" height="11" rx="2"/><rect class="residence-linen" x="77" y="234" width="41" height="23" rx="2"/><rect x="81" y="237" width="14" height="7" rx="1"/><rect x="99" y="237" width="14" height="7" rx="1"/>'),
    room('living','客廳',[126,108,110,160],[181,141],['客廳'],'玄關進入後的家庭公共空間，鄰近廚房及餐廳。',['放學回家可以先在這裡和父母打招呼。'],'<rect x="132" y="178" width="24" height="66" rx="4"/><rect class="residence-linen" x="173" y="194" width="33" height="31" rx="6"/><rect x="224" y="191" width="6" height="42" rx="2"/>'),
    room('study','父母書房',[236,183,90,85],[281,218],['父母書房'],'供父母在家閱讀、研究或工作的書房。',['工程、醫療相關書籍及工作設備。'],'<rect x="246" y="243" width="70" height="17" rx="2"/>')
   ],
   open:['living','dining'],
   walls:'M14 24H138 M165 24H326V268H14V24 M70 24V77 M14 77H37 M57 77H83 M105 77H126 M126 24V92 M126 105V160 M126 181V268 M14 152H126 M180 24V88 M180 88H209 M226 88H236 M126 88H136 M167 88H180 M236 24V105 M236 52H326 M236 135H255 M300 135H326 M236 183H326 M236 183V208 M236 230V268',
   windows:'M23 268H117 M135 268H227 M245 268H317',
   passage:'',direction:'主要採光面',entry:153
  }
 };
 const svgEscape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const doorPaths={caio:'M114 91H93 A21 21 0 0 1 114 70 M114 158H93 A21 21 0 0 1 114 137 M114 236H93 A21 21 0 0 1 114 215 M22 203V183 A20 20 0 0 1 42 203 M69 203V180 A23 23 0 0 1 92 203 M168 78V53 A25 25 0 0 1 193 78 M235 78V59 A19 19 0 0 1 254 78 M284 24V49 A25 25 0 0 0 309 24',dohwan:'M37 77V57 A20 20 0 0 1 57 77 M83 77V55 A22 22 0 0 1 105 77 M126 181H105 A21 21 0 0 1 126 160 M209 88V71 A17 17 0 0 1 226 88 M236 230H258 A22 22 0 0 0 236 208 M138 24V51 A27 27 0 0 0 165 24'};
 const expandIcon='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4H4v5M15 20h5v-5M4 4l6 6M20 20l-6-6"/></svg>';
 const closeIcon='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg>';
 const selected={caio:null,dohwan:null};
 let modalWho=null,returnFocus=null;
 function plan(who){
  const h=homes[who];
  return '<svg class="residence-map" viewBox="0 0 340 290" role="group" aria-label="'+h.name+' 住宅格局圖">'+
   '<rect x="1" y="1" width="338" height="288" rx="7" class="residence-map-bg"/><rect x="14" y="24" width="312" height="244" class="residence-floor"/>'+
   h.rooms.map(r=>{
    const [x,y,w,height]=r.rect,[lx,ly]=r.label;
    return '<g class="residence-room'+(h.open.includes(r.id)?' room-open':'')+'" data-room="'+r.id+'" role="button" tabindex="0" aria-label="'+svgEscape(r.name)+'" aria-pressed="false"><rect class="residence-room-fill" x="'+x+'" y="'+y+'" width="'+w+'" height="'+height+'"/><g class="residence-furniture" aria-hidden="true">'+r.furniture+'</g><text class="residence-room-label" x="'+lx+'" y="'+ly+'" font-size="'+(r.rect[2]<=44?8:r.rect[2]<=60?9:10)+'">'+r.lines.map((l,i)=>'<tspan x="'+lx+'" dy="'+(i?11:0)+'">'+svgEscape(l)+'</tspan>').join('')+'</text></g>';
   }).join('')+
   '<g class="residence-map-decoration" aria-hidden="true">'+h.passage+'<path d="'+h.walls+'" class="residence-wall"/><path d="'+doorPaths[who]+'" class="residence-door"/><path d="'+h.windows+'" class="residence-window"/><path d="'+h.windows+'" class="residence-window-core"/><path d="M'+h.entry+' 5V21m-5 -6 5 7 5 -7" class="residence-entrance"/><text x="'+(h.entry-22)+'" y="15" class="residence-map-minor">入口</text><text x="170" y="282" class="residence-map-minor">'+h.direction+'</text></g></svg>';
 }
 function roomDetail(who){
  const r=homes[who].rooms.find(r=>r.id===selected[who]);
  if(!r) return '<div class="residence-empty">點擊格局圖上的房間，即可查看空間介紹與筆記。</div>';
  return '<h5 class="residence-room-title">'+svgEscape(r.name)+'</h5><p>'+svgEscape(r.description)+'</p><h6>房間筆記</h6><ul>'+r.notes.map(n=>'<li>'+svgEscape(n)+'</li>').join('')+'</ul>';
 }
 function controls(who){
  return '<div class="residence-room-picker" aria-label="選擇房間">'+homes[who].rooms.map(r=>'<button type="button" data-room="'+r.id+'" aria-pressed="false">'+svgEscape(r.name)+'</button>').join('')+'</div>';
 }
 function renderInteractive(who){
  return '<div class="residence-map-column">'+plan(who)+'<div class="residence-caption">概念格局示意・非精確比例</div></div><div class="residence-notes-column">'+controls(who)+'<div class="residence-room-notes" aria-live="polite">'+roomDetail(who)+'</div></div>';
 }
 function update(who){
  document.querySelectorAll('[data-residence-view="'+who+'"]').forEach(root=>{
   root.querySelectorAll('[data-room]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.room===selected[who])));
   root.querySelector('.residence-room-notes').innerHTML=roomDetail(who);
  });
 }
 function select(who,id){
  if(!homes[who].rooms.some(r=>r.id===id))return;
  selected[who]=id; update(who);
 }
 function bindView(root,who){
  root.addEventListener('click',e=>{
   const el=e.target.closest('[data-room]');
   if(el && root.contains(el))select(who,el.dataset.room);
  });
  root.addEventListener('keydown',e=>{
   const el=e.target.closest('g[data-room]');
   if(el && (e.key==='Enter'||e.key===' ')){e.preventDefault();select(who,el.dataset.room);}
  });
 }
 const dialog=document.createElement('dialog');
 dialog.id='residence-fullscreen';
 dialog.className='residence-fullscreen';
 dialog.setAttribute('aria-labelledby','residence-fullscreen-title');
 dialog.innerHTML='<div class="residence-fullscreen-header"><strong id="residence-fullscreen-title"></strong><button type="button" class="retro-key residence-close" aria-label="關閉全螢幕格局圖">'+closeIcon+'</button></div><div class="residence-fullscreen-body"></div>';
 document.body.append(dialog);
 const fullscreenBody=dialog.querySelector('.residence-fullscreen-body');
 function openFullscreen(who,trigger){
  if(dialog.open)return;
  modalWho=who;returnFocus=trigger;
  const h=homes[who];
  dialog.dataset.residenceTheme=who;
  dialog.querySelector('#residence-fullscreen-title').textContent=h.title+'｜住宅格局';
  fullscreenBody.innerHTML=renderInteractive(who);
  fullscreenBody.dataset.residenceView=who;
  update(who);
  dialog.showModal();
  document.body.classList.add('residence-modal-open');
  dialog.querySelector('.residence-close').focus({preventScroll:true});
  fullscreenBody.scrollTop=0;
 }
 function closeFullscreen(){if(dialog.open)dialog.close();}
 dialog.querySelector('.residence-close').addEventListener('click',closeFullscreen);
 dialog.addEventListener('close',()=>{
  document.body.classList.remove('residence-modal-open');
  delete fullscreenBody.dataset.residenceView;
  modalWho=null;
  if(returnFocus&&returnFocus.isConnected)returnFocus.focus({preventScroll:true});
  returnFocus=null;
 });
 // 原生 dialog 的 Escape / iOS 關閉行為統一經 close 事件清理。
 fullscreenBody.addEventListener('click',e=>{const el=e.target.closest('[data-room]');if(el&&modalWho)select(modalWho,el.dataset.room);});
 fullscreenBody.addEventListener('keydown',e=>{const el=e.target.closest('g[data-room]');if(el&&modalWho&&(e.key==='Enter'||e.key===' ')){e.preventDefault();select(modalWho,el.dataset.room);}});
 document.querySelectorAll('[data-residence]').forEach(section=>{
  const who=section.dataset.residence,h=homes[who];
  if(!h)return;
  section.dataset.residenceTheme=who;
  const content=section.querySelector('.residence-content');
  content.innerHTML='<div class="detail-row"><h4>住宅資訊</h4><dl class="residence-facts">'+h.facts.map(([k,v])=>'<dt>'+svgEscape(k)+'</dt><dd>'+svgEscape(v)+'</dd>').join('')+'</dl></div><div class="detail-row"><h4>住宅格局</h4><div class="residence-toolbar"><div class="residence-home-name">'+h.title+' <span lang="ko">'+h.ko+'</span></div><button type="button" class="residence-expand" aria-label="全螢幕格局圖">'+expandIcon+'<span>全螢幕</span></button></div><div class="residence-interactive" data-residence-view="'+who+'">'+renderInteractive(who)+'</div></div>';
  bindView(content.querySelector('.residence-interactive'),who);
  content.querySelector('.residence-expand').addEventListener('click',e=>openFullscreen(who,e.currentTarget));
 });
})();
