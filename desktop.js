(()=>{
'use strict';
const desk=document.getElementById('hidden-desktop'),close=document.getElementById('desktop-close'),archive=document.querySelector('.archive'),intro=document.querySelector('.intro'),content=document.getElementById('content');
const start=desk.querySelector('.desktop-return'),menu=desk.querySelector('.desktop-menu'),clocks=desk.querySelector('.desktop-clocks'),agenda=desk.querySelector('.desktop-agenda-body');
const appDialog=document.getElementById('desktop-app-dialog'),petDialog=document.getElementById('desktop-pet-dialog');
const compact=matchMedia('(max-width: 750px),(max-width: 900px) and (orientation:portrait)');
const zones=[['São Paulo','America/Sao_Paulo'],['Seoul','Asia/Seoul']];
const parts=(now,zone)=>Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:zone,year:'numeric',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23',weekday:'short'}).formatToParts(now).map(p=>[p.type,p.value]));
const minutes=t=>{const [h,m]=t.split(':').map(Number);return h*60+m};
const setText=(el,v)=>{if(el&&el.textContent!==v)el.textContent=v};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let timer,busy=false,lastAgenda='',appTrigger=null,petTrigger=null;
zones.forEach(([label,zone])=>{const item=document.createElement('div');item.dataset.zone=zone;item.innerHTML='<b>'+label+'</b><time></time>';clocks.append(item)});
function tick(){
 const now=new Date(),kst=parts(now,'Asia/Seoul');
 clocks.querySelectorAll('[data-zone]').forEach(item=>{const p=parts(now,item.dataset.zone);setText(item.querySelector('time'),p.month+'.'+p.day+' | '+p.hour+':'+p.minute)});
 const today=Date.UTC(+kst.year,+kst.month-1,+kst.day);
 desk.querySelectorAll('[data-desktop-birthday]').forEach(el=>{const [m,d]=el.dataset.desktopBirthday.split('-').map(Number);let target=Date.UTC(+kst.year,m-1,d);if(target<today)target=Date.UTC(+kst.year+1,m-1,d);const days=Math.round((target-today)/86400000);setText(el.querySelector('strong'),days===0?'D-DAY':'D−'+days)});
 const day=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].indexOf(kst.weekday),current=+kst.hour*60+ +kst.minute,schedules=window.CDSchedule.dayEvents(day);
 const key=kst.month+kst.day+kst.hour+kst.minute+compact.matches;
 if(key===lastAgenda)return;lastAgenda=key;
 setText(desk.querySelector('.desktop-agenda-date'),kst.weekday.toUpperCase()+' · KST');
 agenda.innerHTML=[['caio','CAIO','training'],['dohwan','DO HWAN','timetable']].map(([id,label,route])=>{
  const all=schedules[id],active=all.find(e=>minutes(e.start)<=current&&current<minutes(e.end));
  const shown=compact.matches?(active?[active]:[]):all;
  return '<section class="desk-agenda-person desk-agenda-'+id+'"><button type="button" data-desktop-route="'+route+'">'+label+' <span>›</span></button>'+ (shown.length?shown.map(e=>'<div class="desk-agenda-event '+(current>=minutes(e.end)?'past':current>=minutes(e.start)?'active':'future')+'"><time>'+e.start+'–'+e.end+'</time><span>'+esc(e.label)+'</span></div>').join(''):'<p>'+(!all.length?'Day off ♡':'自由時間')+'</p>')+'</section>';
 }).join('');
}
function setMenu(open){menu.hidden=!open;start.setAttribute('aria-expanded',String(open))}
const delay=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?0:280;
close.addEventListener('click',()=>{if(busy||!desk.hidden)return;busy=true;archive.classList.add('desktop-closing');setTimeout(()=>{setMenu(false);desk.hidden=false;intro.inert=true;content.inert=true;document.body.classList.add('desktop-active');lastAgenda='';tick();timer=setInterval(tick,1000);desk.querySelector('.desktop-file').focus({preventScroll:true});busy=false;},delay())});
function restore(route='files'){if(busy||desk.hidden)return;busy=true;setMenu(false);desk.classList.add('desktop-leaving');setTimeout(()=>{clearInterval(timer);desk.hidden=true;desk.classList.remove('desktop-leaving');intro.inert=false;content.inert=false;document.body.classList.remove('desktop-active');archive.classList.remove('desktop-closing');navigatePage(route);scrollToProfileTop(true);archive.classList.add('desktop-reopening');setTimeout(()=>archive.classList.remove('desktop-reopening'),delay());close.focus({preventScroll:true});busy=false;},delay())}
desk.querySelector('.desktop-file').addEventListener('click',()=>restore('files'));
start.addEventListener('click',()=>setMenu(menu.hidden));
desk.addEventListener('click',e=>{if(!menu.hidden&&!menu.contains(e.target)&&!start.contains(e.target))setMenu(false);const target=e.target.closest('[data-desktop-route]');if(target)restore(target.dataset.desktopRoute);const app=e.target.closest('[data-desktop-app]');if(app){appTrigger=app;const type=app.dataset.desktopApp;appDialog.classList.toggle('is-instagram',type==='instagram');appDialog.querySelector('header b').textContent=type==='notes'?'CAIO’s Notes':'Instagram';const body=appDialog.querySelector('.desktop-app-content');if(type==='notes')window.CDNotes.mount(body);else body.innerHTML='<p class="desktop-coming-soon">To be continued...</p>';appDialog.showModal();}});
appDialog.querySelector('[data-desktop-app-close]').addEventListener('click',()=>appDialog.close());
appDialog.addEventListener('click',e=>{if(e.target===appDialog)appDialog.close()});appDialog.addEventListener('close',()=>appTrigger?.focus({preventScroll:true}));
/* Original low-resolution pixel dogs, drawn from a small pixel palette. */
const pixelDog=(gold=false)=>{
 const dark=gold?'#AF824A':'#525960',main=gold?'#E3B96E':'#858C94',light=gold?'#FAE4B4':'#F7F5EA';
 const outline=gold?'M6 5h5V3h10v2h5v2h4v10h-5v5h3v3h-7v-4H10v4H3v-3h3v-5H2V7h4z':'M3 4h5V2h3v5h10V2h3v2h5v12h-4v6h3v3h-7v-4H10v4H3v-3h3v-6H3z';
 const head=gold?'M7 6h5V5h8v1h5v2h3v7h-5v6H9v-6H4V8h3z':'M5 5h3V3h2v5h12V3h2v2h3v9h-4v7H9v-7H5z';
 return '<svg viewBox="0 0 32 27" class="dp-dog-svg" aria-hidden="true" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><g stroke="none"><path fill="'+dark+'" d="'+outline+'"/><path fill="'+main+'" d="'+head+'"/><path fill="'+light+'" d="M13 8h6v4h4v6h-4v3h-6v-3H9v-6h4z"/><path fill="'+main+'" d="M9 18h4v5H5v-2h4m10-3h4v3h4v2h-8z"/><path fill="'+dark+'" class="dp-tail" d="M25 18h4v-2h2v5h-4v2h-2z"/><path fill="#35383B" d="M9 10h2v3H9zm12 0h2v3h-2zm-7 4h4v2h-1v1h-2v-1h-1z"/><path fill="#EBABA6" d="M7 14h3v1H7zm15 0h3v1h-3z"/><path fill="#D78F91" d="M15 18h2v2h-2z"/></g></svg>';
};
const pet=document.createElement('section');pet.className='dp-panel';pet.setAttribute('aria-label','雙狗電子寵物');pet.innerHTML='<header><b lang="ko">댕댕즈.exe</b><button type="button" class="dp-close" aria-label="關閉電子寵物">×</button></header><div class="dp-screen"><div class="dp-status" aria-live="polite">♡</div><div class="dp-dogs"><button type="button" class="dp-dog dp-caio" data-pet="caio" aria-label="摸摸凱奧">'+pixelDog(false)+'<span>CAIO</span></button><button type="button" class="dp-dog dp-dohwan" data-pet="dohwan" aria-label="摸摸道煥">'+pixelDog(true)+'<span>DO HWAN</span></button></div></div><div class="dp-actions"><button type="button" data-pet-action="pat" aria-label="摸摸"><span>✋</span><small>摸摸</small></button><button type="button" data-pet-action="feed" aria-label="餵水蜜桃軟糖"><span>🍑</span><small>軟糖</small></button><button type="button" data-pet-action="hug" aria-label="抱抱"><span>♡</span><small>抱抱</small></button><button type="button" data-pet-action="sleep" aria-label="睡覺"><span>☾</span><small>睡覺</small></button></div>';
const petSlot=desk.querySelector('.desktop-pet-slot'),mobileSlot=petDialog.querySelector('.desktop-pet-mobile'),status=pet.querySelector('.dp-status');
let sleep=false,petTimer=0;
function action(type,who=''){clearTimeout(petTimer);sleep=type==='sleep'?!sleep:false;pet.dataset.action=sleep?'sleep':type==='sleep'?'idle':type;pet.dataset.who=who;status.textContent=sleep?'z z z':type==='feed'?'🍑 ♡':type==='hug'?'♡ ♡':type==='pat'?'♡':'· · ·';pet.querySelector('[data-pet-action="sleep"]').setAttribute('aria-pressed',String(sleep));if(!sleep)petTimer=setTimeout(()=>{pet.dataset.action='idle';status.textContent='♡'},2600)}
pet.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.matches('.dp-close')){if(petDialog.open)petDialog.close();return}if(b.dataset.pet)action('pat',b.dataset.pet);if(b.dataset.petAction)action(b.dataset.petAction)});
function placePet(){if(compact.matches){mobileSlot.append(pet)}else{if(petDialog.open)petDialog.close();petSlot.append(pet)}}
placePet();compact.addEventListener('change',()=>{placePet();if(!desk.hidden){lastAgenda='';tick()}});
desk.querySelector('.desktop-paw').addEventListener('click',e=>{setMenu(false);if(compact.matches){petTrigger=e.currentTarget;petDialog.showModal()}else{action('pat');pet.querySelector('.dp-dog').focus()}});
petDialog.addEventListener('click',e=>{if(e.target===petDialog)petDialog.close()});petDialog.addEventListener('close',()=>petTrigger?.focus({preventScroll:true}));
setInterval(()=>{if(desk.hidden||sleep||(!petDialog.open&&compact.matches)||pet.dataset.action&&pet.dataset.action!=='idle')return;const choices=['wag','play','idle'];const a=choices[Math.floor(Math.random()*choices.length)];pet.dataset.action=a;status.textContent=a==='play'?'♡ ♡':a==='wag'?'♪':'♡';if(a!=='idle'){clearTimeout(petTimer);petTimer=setTimeout(()=>{pet.dataset.action='idle';status.textContent='♡'},1800)}},5500);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!desk.hidden&&!appDialog.open&&!petDialog.open&&!e.defaultPrevented){if(!menu.hidden){setMenu(false);start.focus()}else restore('files')}});
})();
