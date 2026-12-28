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
 const dark='#38443D',main=gold?'#D9BF80':'#7E8984',light=gold?'#F0DCA6':'#E4E8D8';
 // Flat LCD dot-matrix silhouettes, with distinct floppy/semi-pricked ears.
 const head=gold?'M8 5H12V3H23V5H27V7H30V16H27V20H8V16H5V7H8Z':'M6 4H11V2H15V5H22V2H26V4H30V12H27V17H24V20H10V17H7V12H4V6H6Z';
 const ears=gold?'M7 7H11V16H7V18H4V9H7ZM25 7H29V9H32V18H29V16H25Z':'M6 5H11V8H14V12H8V10H5V7H6ZM24 5H28V7H30V10H26V12H22V8H24Z';
 return `<svg viewBox="0 0 36 38" class="dp-dog-svg" aria-hidden="true" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="lcd-${gold?'g':'c'}" width="1" height="1" patternUnits="userSpaceOnUse"><path d="M0 0H1V1" fill="none" stroke="#dfe8d8" stroke-width=".10" opacity=".55"/></pattern></defs><g class="dp-tail"><path fill="${dark}" d="M9 27H6V23H3V19H1V28H3V32H7V34H12V30H9Z"/><path fill="${main}" d="M3 23H5V28H8V31H5V29H3Z"/></g><g class="dp-body"><path fill="${dark}" d="M12 18H24V22H27V29H29V34H25V36H10V34H7V29H9V22H12Z"/><path fill="${main}" d="M12 21H24V25H26V32H23V34H12V32H10V25H12Z"/><path fill="${light}" d="M15 21H21V24H23V30H21V34H15V30H13V24H15Z"/><path fill="${dark}" d="M13 29H14V34H13ZM22 29H23V34H22Z"/></g><g class="dp-head"><path fill="${dark}" d="${head}"/><path fill="${main}" d="M10 6H26V9H28V15H25V18H11V15H8V9H10Z"/><path fill="${dark}" d="${ears}"/><path fill="${light}" d="${gold?'M13 8H23V13H25V17H22V19H14V17H11V13H13Z':'M16 6H20V12H24V17H21V19H14V17H11V13H16Z'}"/><g class="dp-eyes" fill="${dark}"><path d="M11 11H13V14H11ZM23 11H25V14H23Z"/></g><g class="dp-closed-eyes" fill="${dark}"><path d="M10 13H14V14H10ZM22 13H26V14H22Z"/></g><path fill="#B78F85" d="M9 15H12V16H9ZM24 15H27V16H24Z"/><path fill="${dark}" d="M16 14H20V16H19V17H17V16H16ZM15 18H21V19H15Z"/><path class="dp-mouth" fill="#B78F85" d="M17 19H19V20H17Z"/></g><rect width="36" height="38" fill="url(#lcd-${gold?'g':'c'})" pointer-events="none"/></svg>`;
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
setInterval(()=>{if(desk.hidden||sleep||(!petDialog.open&&compact.matches)||pet.dataset.action&&pet.dataset.action!=='idle')return;const choices=['wag','nuzzle','blink','idle'];const a=choices[Math.floor(Math.random()*choices.length)];pet.dataset.action=a;status.textContent=a==='nuzzle'?'♡ ♡':a==='wag'?'♪':'♡';if(a!=='idle'){clearTimeout(petTimer);petTimer=setTimeout(()=>{pet.dataset.action='idle';status.textContent='♡'},1800)}},5500);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!desk.hidden&&!appDialog.open&&!petDialog.open&&!e.defaultPrevented){if(!menu.hidden){setMenu(false);start.focus()}else restore('files')}});
})();
