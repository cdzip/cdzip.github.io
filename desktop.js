(()=>{
 const desk=document.getElementById('hidden-desktop'), close=document.getElementById('desktop-close'), archive=document.querySelector('.archive'), intro=document.querySelector('.intro'), content=document.getElementById('content');
 let y=0, timer, busy=false;
 const zones=[['São Paulo','America/Sao_Paulo'],['Taipei','Asia/Taipei'],['Seoul','Asia/Seoul']];
 const clocks=desk.querySelector('.desktop-clocks');
 zones.forEach(([label,zone])=>{const item=document.createElement('div');item.dataset.zone=zone;item.innerHTML='<b>'+label+'</b><time></time>';clocks.append(item);});
 function tick(){const now=new Date();clocks.querySelectorAll('[data-zone]').forEach(item=>{const zone=item.dataset.zone;item.querySelector('time').textContent=new Intl.DateTimeFormat('en-GB',{timeZone:zone,day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(now);});}
 const delay=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?0:280;
 close.addEventListener('click',()=>{if(busy||!desk.hidden)return;busy=true;y=scrollY;archive.classList.add('desktop-closing');setTimeout(()=>{desk.hidden=false;intro.inert=true;content.inert=true;document.body.classList.add('desktop-active');tick();timer=setInterval(tick,1000);desk.querySelector('.desktop-file').focus({preventScroll:true});busy=false;},delay());});
 function restore(){if(busy||desk.hidden)return;busy=true;desk.classList.add('desktop-leaving');setTimeout(()=>{clearInterval(timer);desk.hidden=true;desk.classList.remove('desktop-leaving');intro.inert=false;content.inert=false;document.body.classList.remove('desktop-active');archive.classList.remove('desktop-closing');scrollTo({top:y,behavior:'instant'});archive.classList.add('desktop-reopening');setTimeout(()=>archive.classList.remove('desktop-reopening'),delay());close.focus({preventScroll:true});busy=false;},delay());}
 desk.querySelector('.desktop-file').addEventListener('click',restore);desk.querySelector('.desktop-return').addEventListener('click',restore);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!desk.hidden)restore();});
})();
