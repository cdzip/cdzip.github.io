(()=>{
 const desk=document.getElementById('hidden-desktop'), close=document.getElementById('desktop-close'), archive=document.querySelector('.archive'), intro=document.querySelector('.intro'), content=document.getElementById('content');
 const start=desk.querySelector('.desktop-return'), menu=desk.querySelector('.desktop-menu');
 let timer,busy=false;
 const zones=[['São Paulo','America/Sao_Paulo'],['Taipei','Asia/Taipei'],['Seoul','Asia/Seoul']];
 const clocks=desk.querySelector('.desktop-clocks');
 zones.forEach(([label,zone])=>{const item=document.createElement('div');item.dataset.zone=zone;item.innerHTML='<b>'+label+'</b><time></time>';clocks.append(item);});
 function tick(){const now=new Date();clocks.querySelectorAll('[data-zone]').forEach(item=>{const parts=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:item.dataset.zone,day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(now).map(p=>[p.type,p.value]));item.querySelector('time').textContent=`${parts.month}.${parts.day} | ${parts.hour}:${parts.minute}`;});}
 function setMenu(open){menu.hidden=!open;start.setAttribute('aria-expanded',String(open));}
 const delay=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?0:280;
 close.addEventListener('click',()=>{if(busy||!desk.hidden)return;busy=true;archive.classList.add('desktop-closing');setTimeout(()=>{setMenu(false);desk.hidden=false;intro.inert=true;content.inert=true;document.body.classList.add('desktop-active');tick();timer=setInterval(tick,1000);desk.querySelector('.desktop-file').focus({preventScroll:true});busy=false;},delay());});
 function restore(route='files'){if(busy||desk.hidden)return;busy=true;setMenu(false);desk.classList.add('desktop-leaving');setTimeout(()=>{clearInterval(timer);desk.hidden=true;desk.classList.remove('desktop-leaving');intro.inert=false;content.inert=false;document.body.classList.remove('desktop-active');archive.classList.remove('desktop-closing');navigatePage(route);scrollToProfileTop(true);archive.classList.add('desktop-reopening');setTimeout(()=>archive.classList.remove('desktop-reopening'),delay());close.focus({preventScroll:true});busy=false;},delay());}
 desk.querySelector('.desktop-file').addEventListener('click',()=>restore('files'));
 start.addEventListener('click',()=>setMenu(menu.hidden));
 menu.querySelectorAll('[data-desktop-route]').forEach(button=>button.addEventListener('click',()=>restore(button.dataset.desktopRoute)));
 desk.addEventListener('click',e=>{if(!menu.hidden&&!menu.contains(e.target)&&!start.contains(e.target))setMenu(false);});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!desk.hidden){if(!menu.hidden){setMenu(false);start.focus();}else restore('files');}});
})();
