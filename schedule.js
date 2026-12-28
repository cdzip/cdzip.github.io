// CD.zip V24 — fictional character schedules (KST)
(()=>{
 const days=['MON','TUE','WED','THU','FRI','SAT','SUN'];
 const zhDays=['星期一','星期二','星期三','星期四','星期五','星期六','星期日'];
 const subjects={
  calculus:['微積分 I','수학 1',3,'math'],
  exercise:['數學演習 I','수학연습 1',1,'math'],
  physics:['物理學 I','물리학 1',3,'physics'],
  lab:['物理實驗 I','물리학실험 1',1,'physics'],
  computer:['電腦概念與實習','컴퓨터의 개념 및 실습',3,'computer'],
  english:['大學英文','대학영어',2,'english'],
  psychology:['心理學概論','심리학개론',3,'psychology'],
  writing:['大學寫作','대학 글쓰기',2,'writing']
 };
 const course=(start,end,id,short,ko)=>({start,end,label:short||subjects[id][0],ko:ko||subjects[id][1],kind:subjects[id][3]});
 const event=(start,end,label,kind)=>({start,end,label,kind});
 const terms={'2023-1':{
  title:'1학년 1학기 시간표',courses:subjects,
  week:[
   [course('09:00','10:30','calculus'),course('11:00','12:30','physics'),course('14:00','15:30','english')],
   [course('10:00','11:30','computer','電腦概論','컴퓨터의 개념'),course('14:00','16:00','lab')],
   [course('09:00','10:30','calculus'),course('11:00','12:30','physics'),course('13:00','14:30','english')],
   [course('10:00','11:30','computer','電腦概論','컴퓨터의 개념'),course('13:00','15:00','computer','電腦實習','컴퓨터 실습'),course('15:00','16:30','psychology')],
   [course('09:00','11:00','exercise'),course('11:00','12:30','psychology'),course('14:00','17:00','writing')],[],[]
  ],
  after:['圖書館自習、回家','回家、完成實驗報告','偶爾去 ONDO','和同學吃飯、討論作業','和朋友聚餐、逛街','自由安排','家庭時間、複習功課']
 }};
 const training=[
  [event('10:00','12:00','自主恢復','recovery')],
  [event('09:00','10:00','體能訓練','fitness'),event('10:00','12:00','技術訓練','skills'),event('13:00','15:00','團隊訓練','skills')],
  [event('09:00','10:00','肌力訓練','fitness'),event('10:00','12:00','團隊訓練','skills'),event('13:00','15:30','戰術訓練','tactics')],
  [event('09:00','10:00','體能訓練','fitness'),event('10:00','12:00','戰術訓練','tactics'),event('13:00','15:00','分組訓練','skills')],
  [event('10:00','12:00','賽前訓練','tactics'),event('12:00','13:00','戰術會議','tactics')],
  [event('15:00','20:00','比賽日','match')],
  [event('10:00','12:00','恢復訓練','recovery')]
 ];
 const routine=[['07:30','起床、盥洗'],['08:00','自己準備早餐'],['08:30','開車前往訓練基地'],['09:00','身體狀況檢查、熱身'],['10:00','球場訓練'],['12:00','午餐、休息'],['13:00','戰術、分組訓練或影片分析'],['15:00','拉筋、物理治療、洗澡'],['16:00','離開訓練基地'],['17:00','自由時間'],['19:00','晚餐'],['22:30','放鬆、滑手機'],['23:00','準備睡覺']];
 const legends={training:[['recovery','恢復'],['fitness','體能'],['skills','技術'],['tactics','戰術'],['match','比賽']],timetable:[['math','數學'],['physics','物理'],['computer','電腦'],['english','英文'],['psychology','心理'],['writing','寫作']]};
 const small=matchMedia('(max-width: 650px)');
 const state={training:{view:small.matches?'daily':'weekly',day:0,picked:false},timetable:{view:small.matches?'daily':'weekly',day:0,picked:false,term:'2023-1'}};
 const minutes=t=>{const [h,m]=t.split(':').map(Number);return h*60+m};
 const timeLabel=h=>String(h).padStart(2,'0')+':00';
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const block=e=>'<b>'+esc(e.label)+'</b>'+(e.ko?'<span class="schedule-ko" lang="ko">'+esc(e.ko)+'</span>':'')+'<time>'+e.start+'–'+e.end+'</time>';
 function weekly(week,count,end){
  const start=9,total=end-start;
  return '<div class="schedule-scroll" tabindex="0" aria-label="整週時間表，可左右滑動"><div class="schedule-week" style="--days:'+count+';--hours:'+total+'"><div class="schedule-week-head"><span></span>'+days.slice(0,count).map((d,i)=>'<span title="'+zhDays[i]+'">'+d+'</span>').join('')+'</div><div class="schedule-grid"><div class="schedule-axis">'+Array.from({length:total+1},(_,i)=>'<span style="top:'+i/total*100+'%">'+timeLabel(start+i)+'</span>').join('')+'</div>'+week.slice(0,count).map((events,i)=>'<div class="schedule-day-column" aria-label="'+zhDays[i]+'">'+events.map(e=>'<div class="schedule-block schedule-'+e.kind+'" style="top:'+((minutes(e.start)-start*60)/(total*60)*100)+'%;height:'+((minutes(e.end)-minutes(e.start))/(total*60)*100)+'%" aria-label="'+esc(e.label+' '+e.start+'–'+e.end)+'">'+block(e)+'</div>').join('')+'</div>').join('')+'</div></div></div>';
 }
 function daily(week,day,type,term){
  const events=week[day];
  return '<div class="schedule-day-picker" aria-label="選擇星期">'+days.map((d,i)=>'<button type="button" data-day="'+i+'" aria-pressed="'+(i===day)+'" aria-label="'+zhDays[i]+'">'+d+'</button>').join('')+'</div><div class="schedule-daily"><h3>'+zhDays[day]+'</h3>'+(events.length?events.map(e=>'<div class="schedule-daily-row"><time>'+e.start+'<span>'+e.end+'</span></time><div class="schedule-daily-block schedule-'+e.kind+'"><b>'+esc(e.label)+'</b>'+(e.ko?'<span lang="ko">'+esc(e.ko)+'</span>':'')+'</div></div>').join(''):'<div class="schedule-empty">今天無課</div>')+(type==='timetable'?'<div class="schedule-after"><strong>課後活動</strong><span>'+esc(term.after[day])+'</span></div>':'')+'</div>';
 }
 function details(title,body){return '<details class="schedule-info"><summary>'+title+'</summary><div class="schedule-info-body">'+body+'</div></details>'}
 const rows=(items)=>'<dl class="schedule-list">'+items.map(([a,b])=>'<dt>'+esc(a)+'</dt><dd>'+esc(b)+'</dd>').join('')+'</dl>';
 const courseList=term=>'<div class="schedule-course-list">'+Object.values(term.courses).map(([name,ko,credit])=>'<div><span><b>'+esc(name)+'</b><span lang="ko">'+esc(ko)+'</span></span><strong>'+credit+' 學分</strong></div>').join('')+'<div class="schedule-course-total"><b>合計</b><strong>'+Object.values(term.courses).reduce((n,c)=>n+c[2],0)+' 學分</strong></div></div>';
 const root=name=>document.getElementById(name+'-schedule');
 function init(name){
  const el=root(name), isTraining=name==='training', s=state[name];
  el.innerHTML='<header class="schedule-heading"><div><h2>'+(isTraining?'Training':'Timetable')+'</h2><div class="schedule-person">'+(isTraining?'CAIO HENRIQUE · FC SEOUL · NO.22':'박도환 · 서울대학교')+'</div>'+(!isTraining?'<div class="schedule-school">首爾大學冠岳校區 · 電機資訊工程學部 <span lang="ko">전기정보공학부</span></div>':'<div class="schedule-school">每週訓練時程 · 星期六比賽範例</div>')+'</div></header><div class="schedule-card"><div class="schedule-card-head"><div class="schedule-card-label">'+(isTraining?'<strong>WEEKLY TRAINING</strong>':'<label class="schedule-term">學期 <select aria-label="學期">'+Object.keys(terms).map(t=>'<option value="'+t+'">'+(t==='2023-1'?'大一上學期':t)+'</option>').join('')+'</select></label><strong class="schedule-term-title" lang="ko"></strong>')+'</div><div class="schedule-view-switch" aria-label="顯示模式"><button type="button" data-view="weekly">Weekly</button><button type="button" data-view="daily">Daily</button></div></div><div class="schedule-credit-line"></div><div class="schedule-render"></div><div class="schedule-legend">'+legends[name].map(([k,l])=>'<span><i class="schedule-'+k+'"></i>'+l+'</span>').join('')+'</div><p class="schedule-caption">韓國時間 KST'+(isTraining?' · 比賽及訓練時間依賽程調整':' · 週六、週日無課')+'</p><p class="schedule-disclaimer">'+(isTraining?'角色設定用的虛構訓練時程，並非 FC Seoul 實際訓練表。':'角色設定用的虛構個人課表，並非首爾大學實際開課時段。')+'</p></div><div class="schedule-extras"></div>';
  el.addEventListener('click',e=>{
   const view=e.target.closest('[data-view]'),day=e.target.closest('[data-day]');
   if(view){s.view=view.dataset.view;s.picked=true;render(name)}
   if(day){s.day=Number(day.dataset.day);render(name);el.querySelector('[data-day="'+s.day+'"]').focus({preventScroll:true})}
  });
  el.addEventListener('change',e=>{if(e.target.matches('select')&&terms[e.target.value]){s.term=e.target.value;render(name,true)}});
  render(name,true);
 }
 function render(name,extras=false){
  const el=root(name),s=state[name],isTraining=name==='training',term=terms[s.term],week=isTraining?training:term.week;
  el.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===s.view)));
  el.querySelector('.schedule-render').innerHTML=s.view==='weekly'?weekly(week,isTraining?7:5,isTraining?20:17):daily(week,s.day,name,term);
  if(!isTraining){
   el.querySelector('.schedule-term-title').textContent=term.title;
   el.querySelector('.schedule-credit-line').innerHTML='<strong>'+Object.values(term.courses).reduce((n,c)=>n+c[2],0)+'</strong> 學分';
  }
  if(extras) el.querySelector('.schedule-extras').innerHTML=isTraining?
   details('Daily routine｜日常作息',rows(routine)+'<p>一般訓練日範例；下午也可能是低強度戰術演練、會議或個人調整。</p>')+
   details('Training ground｜訓練環境',rows([['訓練基地','GS Champions Park（GS챔피언스파크）'],['位置','京畿道九里市'],['主場','首爾世界盃競技場']])+'<p>訓練安排依球隊、交通及比賽行程彈性調整。</p>'):
   details('Courses｜修習科目',courseList(term))+
   details('After school｜課後生活',rows(zhDays.map((d,i)=>[d,(term.week[i].length?term.week[i].at(-1).end+' 下課 · ':'無課 · ')+term.after[i]])));
 }
 function show(name){if(!state[name])return;const s=state[name];if(!root(name).children.length)init(name);else if(!s.picked){const view=small.matches?'daily':'weekly';if(view!==s.view){s.view=view;render(name)}}}
 small.addEventListener('change',()=>{for(const name of Object.keys(state)){if(!state[name].picked && root(name).children.length){state[name].view=small.matches?'daily':'weekly';render(name)}}});
 window.CDSchedule={show,dayEvents(day){return {caio:training[day]||[],dohwan:terms["2023-1"].week[day]||[]}}};
})();
