/* CD.zip – CAIO's Notes. Story snapshots are independent of today's clock. */
(()=>{
'use strict';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const row=(original,zh,from=0,done=Infinity,lang='ko')=>({original,zh,from,done,lang});
const notes=[
 {id:'korean',title:'한국어',zh:'韓文筆記',date:'05.23',pinned:true,lang:'ko',rows:[
 row('다시 보고 싶어요.','想再見到你。',5),row('오늘 뭐 했어요?','今天做了什麼？',5),row('밥 먹었어요?','吃飯了嗎？',5),row('다음에 또 만나요.','下次再見。',5),row('인스타그램 해요?','你有用 Instagram 嗎？',5,8),row('생일 축하해요.','生日快樂。',6),row('맛점 = enjoy your lunch','午餐愉快。',9)]},
 {id:'shopping',title:'Shopping list',zh:'購物清單',date:'05.08',lang:'en',rows:[row('Peach gummies × 2','水蜜桃軟糖 × 2',3,3,'en'),row('Keep one in my training bag.','一包放進訓練包。',3,4,'en')]},
 {id:'dohwan',title:'Dohwan',zh:'道煥',date:'05.22',lang:'en',rows:[row('May 22 — Birthday','5月22日 · 生日',6,Infinity,'en'),row('Strawberry cake 🍓','草莓蛋糕',8,Infinity,'en'),row('@d0hwanii','',8,Infinity,'en')]},
 {id:'training',title:'Treino',zh:'訓練',date:'05.17',lang:'pt',rows:[row('Separar as coisas para o treino de amanhã.','整理明天訓練需要的東西。',5,Infinity,'pt')]},
 {id:'thoughts',title:'Random thoughts',zh:'日常碎念',date:'05.23',lang:'en',rows:[row('I’ll make him eggs next time.','下次做蛋給他吃。',9,Infinity,'en')]}
];
const noteLines=(note,chapter=Infinity)=>note.rows.filter(r=>r.from<=chapter).map(r=>'<div class="cn-line'+(chapter>=r.done&&r.done!==Infinity?' cn-done':'')+'"><div class="cn-original" lang="'+r.lang+'">'+esc(r.original)+'</div>'+(r.zh?'<div class="cn-translation">'+esc(r.zh)+'</div>':'')+'</div>').join('');
const snapshotDefs={'ao-03':['shopping',3,'05.08'],'ao-05':['korean',5,'05.17'],'ao-06':['korean',6,'05.20'],'ao-08':['korean',8,'05.22'],'ao-09':['korean',9,'05.23']};
function snapshot(chapterId){
 const s=snapshotDefs[chapterId]; if(!s)return '';
 const n=notes.find(a=>a.id===s[0]);return '<aside class="cn-snapshot"><header><span>▤ CAIO’s Notes</span><time>'+s[2]+'</time></header><div class="cn-snapshot-body"><strong lang="'+n.lang+'">'+esc(n.title)+'</strong>'+noteLines(n,s[1])+'</div></aside>';
}
function mount(root){
 let pins=new Set(notes.filter(n=>n.pinned).map(n=>n.id));try{const p=JSON.parse(localStorage.getItem('cd-notes-pins'));if(Array.isArray(p))pins=new Set(p)}catch{}
 let current='korean',query='',mode='both',detail=false;
 root.innerHTML='<div class="cn-app" data-language="both"><div class="cn-list"><label class="cn-search"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/></svg><input type="search" aria-label="搜尋備忘錄" placeholder="搜尋"></label><div class="cn-list-items"></div></div><div class="cn-detail"></div></div>';
 const app=root.firstElementChild,list=app.querySelector('.cn-list-items'),body=app.querySelector('.cn-detail'),input=app.querySelector('input');
 function matching(n){const val=[n.title,n.zh,...n.rows.flatMap(r=>[r.original,r.zh])].join(' ').toLowerCase();const simplified=typeof CDCharMap!=='undefined'?val.replace(/[\u3400-\u9fff]/g,c=>CDCharMap[c]||c):val;return val.includes(query)||simplified.includes(query);}
 function drawList(){const found=notes.filter(matching).sort((a,b)=>Number(pins.has(b.id))-Number(pins.has(a.id))||b.date.localeCompare(a.date));list.innerHTML=found.length?found.map(n=>'<button type="button" class="cn-note-item" data-note="'+n.id+'" aria-pressed="'+(current===n.id)+'"><span><b lang="'+n.lang+'">'+esc(n.title)+'</b><small>'+esc(n.zh)+'</small></span><span><time>'+n.date+'</time>'+(pins.has(n.id)?'<span aria-label="已置頂">◆</span>':'')+'</span></button>').join(''):'<p class="cn-empty">找不到備忘錄</p>';}
 function drawDetail(){const n=notes.find(n=>n.id===current);app.classList.toggle('cn-detail-open',detail);app.dataset.language=mode;body.innerHTML='<div class="cn-detail-tools"><button type="button" class="cn-back" data-note-back>‹ Notes</button><button type="button" data-note-pin aria-pressed="'+pins.has(n.id)+'">'+(pins.has(n.id)?'取消置頂':'置頂')+'</button><label>語言 <select data-note-language><option value="both">原文＋翻譯</option><option value="original">原文</option><option value="zh">中文</option></select></label></div><time class="cn-detail-date">'+n.date+'</time><h2 lang="'+n.lang+'">'+esc(n.title)+'</h2>'+noteLines(n);body.querySelector('select').value=mode;}
 input.addEventListener('input',()=>{query=input.value.trim().toLowerCase();drawList()});
 app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.note){current=b.dataset.note;detail=true;drawList();drawDetail()}else if(b.hasAttribute('data-note-back')){detail=false;drawDetail();input.focus()}else if(b.hasAttribute('data-note-pin')){pins.has(current)?pins.delete(current):pins.add(current);try{localStorage.setItem('cd-notes-pins',JSON.stringify([...pins]))}catch{}drawList();drawDetail();body.querySelector('[data-note-pin]').focus()}});
 app.addEventListener('change',e=>{if(e.target.matches('[data-note-language]')){mode=e.target.value;app.dataset.language=mode}});
 drawList();drawDetail();
}
window.CDNotes={mount,snapshot};
})();
