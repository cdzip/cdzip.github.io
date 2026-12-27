/* CD.zip V18 — 人設卡、服裝與約稿連結
   新增服裝：在 outfits 增加一筆，id 不重複，pair 相同表示配對。
   每一 part 是一件搭配單品；同一 part 的 images 是同件的差分。
   圖片放在 images/outfits/caio/ 或 images/outfits/dohwan/。
   related 可填 ALBUM 檔名（例如 "caio-011.JPG"）；未確認時留空。
*/
(() => {
    'use strict';
    const people = {
        caio: {
            name:'CAIO', full:'Caio Henrique', local:'凱奧·恩里克', ko:'카이오 헨리케', birth:'2000-03-22', height:188, mbti:'ENFP', nation:'🇧🇷 巴西', role:'男性・攻方',
            portrait:'images/caio/caio-id.JPG', piercing:'images/caio/caio-piercing.png',
            impression:[['簡述','自信、陽光，精力過剩的冒險家，像大狗一樣給人安全感。'],['動物塑','邊境牧羊犬（Border Collie）'],['關鍵元素','足球、陽光、大狗屬性']],
            appearance:[['年齡段／身形','成年運動型；肩寬、有肌肉、線條結實，頭身比約 7.5–8。'],['膚色','健康暖調小麥色，帶有自然日曬感；關節、頸側略深。'],['髮型','黑灰短髮、自然微捲、凌亂層次，瀏海七三分。'],['眉眼','中濃直眉；細長略上挑的眼型，冰湖藍瞳。']],
            colors:[['髮色','#2E2E33'],['膚色','#B58969'],['瞳色','#B1C7D6']],
            details:[['特殊特徵','角色左眉斷眉（繪師正面觀看時為右側）；下顎線清晰、下巴略尖。'],['耳洞／配件','左右耳垂各 1 洞，常戴小圓耳釘。']]
        },
        dohwan: {
            name:'DO HWAN', full:'Park DoHwan', local:'朴道煥', ko:'박도환', birth:'2004-05-22', height:174, mbti:'ISFP', nation:'🇰🇷 南韓', role:'男性・受方',
            portrait:'images/dohwan/dohwan-id.JPG', piercing:'images/dohwan/dohwan-piercing.png',
            impression:[['簡述','安靜貼心、溫暖柔軟，喜歡用行動表達關心，帶著一點天然呆的可愛。'],['動物塑','黃金獵犬（Golden Retriever）'],['關鍵元素','安靜、纖細、觀察者、小動物感']],
            appearance:[['年齡段／身形','少年感的成年青年；纖細偏骨感、骨架小，頭身比約 7–7.5。'],['膚色','白皙帶粉，臉頰與鼻尖容易自然泛紅。'],['髮型','亮淡藍色短髮，輕蓬鬆、柔軟，有空氣感。'],['眉眼','偏細平眉，圓潤杏眼，眼尾微下，有臥蠶。']],
            colors:[['髮色','#A8C6FF'],['膚色','#F2DFD9'],['瞳色','#3B3B3F']],
            details:[['特殊特徵','微笑時微露小犬齒。'],['耳洞／配件（他人正面視角）','左耳垂 2 洞（一顆小耳釘＋一顆細小耳環）、左耳骨 1 洞（小銀環）；右耳垂 1 洞（單顆耳釘）。']]
        }
    };
    const outfits = [
        {id:'caio-001',person:'caio',pair:'001',artist:'正在努力呼吸',tags:['免服','街頭'],parts:[{images:['caio-001.jpeg']}]},
        {id:'dohwan-001',person:'dohwan',pair:'001',artist:'正在努力呼吸',tags:['免服','街頭'],parts:[{images:['dohwan-001.jpeg']}]},
        {id:'caio-002',person:'caio',pair:'002',artist:'困山徒',tags:['軍裝'],parts:[{images:['caio-002.jpeg']}]},
        {id:'dohwan-002',person:'dohwan',pair:'002',artist:'困山徒',tags:['軍裝'],parts:[{images:['dohwan-002.jpeg']}]}
    ];
    const keys=Object.keys(people);
    const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const age=birth=>{const [y,m,d]=birth.split('-').map(Number),n=new Date();return n.getFullYear()-y-(n.getMonth()+1<m||(n.getMonth()+1===m&&n.getDate()<d)?1:0);};
    const selectedPeople=c=>c==='couple'?keys:keys.includes(c)?[c]:keys;
    const validSelection=(c,ids)=>outfits.filter(o=>selectedPeople(c).includes(o.person)&&ids.includes(o.id)).map(o=>o.id);
    const route=(page,query={})=>{const q=new URLSearchParams(query).toString();return page+(q?'?'+q:'');};
    const commissionRoute=(c,ids,height=true,album=true)=>route('ref-commission',{character:c,outfits:validSelection(c,ids).join(','),height:height?'1':'0',album:album?'1':'0'});
    const publicLink=r=>{const u=new URL(location.pathname,location.origin);u.hash=r.replace(/^ref-commission/,'ref/commission');return u.href;};
    const name=id=>people[id].name;
    const partImages=(o,p)=>p.images.map(file=>({path:'images/outfits/'+o.person+'/'+file,credit:'© '+(p.artist||o.artist),alt:name(o.person)+' 服裝參考'}));
    const el=id=>document.getElementById(id);
    const main=el('ref-main'),layout=el('ref-layout'),sidebar=el('ref-sidebar'),menu=el('ref-menu'),backdrop=el('ref-backdrop'),mobile=matchMedia('(max-width:650px)');
    let current='ref', menuOpen=!mobile.matches, filter='all', tagFilter='all', builder={character:'couple',ids:[],height:true,album:true};
    const closeSvg='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M13 5h6v6M11 19H5v-6"/></svg>';
    const chevron=delta=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(delta<0?'m15 6-6 6 6 6':'m9 6 6 6-6 6')+'"/></svg>';
    const link=(target,label)=>'<button type="button" class="ref-link" data-go="'+esc(target)+'">'+esc(label)+'</button>';
    const copyButton=(target,label='複製約稿連結')=>'<button type="button" class="ref-link" data-copy-route="'+esc(target)+'">'+esc(label)+'</button>';
    const box=(title,body)=>'<section class="ref-box"><h3>'+esc(title)+'</h3><div class="ref-box-body">'+body+'</div></section>';
    const rows=items=>items.map(([label,value])=>'<div class="ref-row"><h4>'+esc(label)+'</h4><p>'+esc(value)+'</p></div>').join('');
    const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)).join(', ');
    const swatches=p=>'<div class="ref-swatches">'+p.colors.map(([label,hex])=>'<button type="button" class="ref-swatch" data-hex="'+hex+'" aria-label="複製'+label+' '+hex+'"><span class="ref-color" style="background:'+hex+'"></span><b>'+label+'</b><code>'+hex+'</code><small>RGB '+rgb(hex)+'</small><span class="ref-color-status" aria-live="polite"></span></button>').join('')+'</div>';

    function piercingImage(id) {
        const p=people[id], label=name(id)+' 耳洞位置示意圖';
        return '<figure class="ref-piercing"><button type="button" class="ref-piercing-picture" data-piercing="'+id+'" aria-label="放大 '+esc(label)+'"><img loading="lazy" decoding="async" data-src="'+esc(p.piercing)+'" alt="'+esc(label)+'"><span class="ref-zoom" aria-hidden="true">'+closeSvg+'</span></button><figcaption>耳洞位置示意圖</figcaption></figure>';
    }

    function profileCard(id,albumLinks=true) {
        const p=people[id];
        return '<article class="ref-person" data-person="'+id+'"><div class="ref-person-hero"><figure><button class="ref-portrait" type="button" data-portrait="'+id+'" aria-label="查看'+name(id)+'證件照"><img src="'+p.portrait+'" alt="'+esc(p.local)+'證件照"></button><figcaption>© 馒头就咸菜</figcaption></figure><div><h2>'+p.full+'</h2><p class="ref-local">'+p.local+'<span lang="ko">'+p.ko+'</span></p><dl><dt>年齡</dt><dd data-age="'+p.birth+'">'+age(p.birth)+' 歲</dd><dt>生日</dt><dd>'+p.birth.replaceAll('-','.')+'</dd><dt>身高</dt><dd>'+p.height+' cm</dd><dt>國籍</dt><dd>'+p.nation+'</dd><dt>MBTI</dt><dd>'+p.mbti+'</dd><dt>屬性</dt><dd>'+p.role+'</dd></dl></div></div>'+
            box('角色印象',rows(p.impression))+box('外貌特徵',rows(p.appearance))+box('色彩設定',swatches(p))+box('細節設定',rows(p.details)+piercingImage(id))+
            '<div class="ref-link-row">'+link(id,'FILES ↗')+(albumLinks?link('album-'+id,'ALBUM ↗'):'')+link('ref-outfits-'+id,'Outfits ↗')+copyButton(commissionRoute(id,[]),'複製人設連結')+'</div></article>';
    }
    function heightChart() {
        return '<section class="ref-box ref-height"><h3>身高差</h3><div class="ref-height-body"><svg viewBox="0 0 300 238" role="img" aria-label="凱奧 188 公分，道煥 174 公分，相差 14 公分"><defs><g id="ref-silhouette"><circle cx="0" cy="10" r="10"/><path d="M-12 24Q0 18 12 24L22 34L15 92H10L8 65L10 107L7 174H-2L-5 111L-8 174H-17L-18 107L-16 65L-22 92H-29L-28 36Z" transform="translate(3 0)"/></g></defs><path d="M18 202H282M18 14H282M18 28H282" stroke="#B1C7D6" stroke-dasharray="3 3" fill="none"/><g fill="#555A64" transform="translate(95 14) scale(1.05 1.08)"><use href="#ref-silhouette"/></g><g fill="#A8C6FF" transform="translate(205 28) scale(.87 1)"><use href="#ref-silhouette"/></g><path d="M268 14v14m-4-14h8m-8 14h8" stroke="#536E84" fill="none"/><text x="264" y="42" fill="#536E84" text-anchor="middle" font-size="10">14 cm</text><g fill="#3B3B3F" font-size="12" text-anchor="middle" font-weight="700"><text x="95" y="217">CAIO</text><text x="95" y="232">188 cm</text><text x="205" y="217">DO HWAN</text><text x="205" y="232">174 cm</text></g></svg></div></section>';
    }

    function setMenu(open) {
        menuOpen=open; layout.classList.toggle('menu-open',open); menu.setAttribute('aria-expanded',String(open));
        sidebar.inert=!open; sidebar.setAttribute('aria-hidden',String(!open)); backdrop.hidden=!(open&&mobile.matches);
    }
    menu.addEventListener('click',()=>setMenu(!menuOpen));
    backdrop.addEventListener('click',()=>{setMenu(false);menu.focus({preventScroll:true});});
    if(mobile.addEventListener)mobile.addEventListener('change',()=>setMenu(!mobile.matches));else mobile.addListener(()=>setMenu(!mobile.matches));
    setMenu(menuOpen);
    sidebar.addEventListener('click',e=>{
        const b=e.target.closest('[data-ref-page]');if(!b)return;
        if(mobile.matches){setMenu(false);menu.focus({preventScroll:true});}
        api.onNavigate?.(b.dataset.refPage);
        if(current===b.dataset.refPage)document.querySelector('.archive').scrollIntoView({block:'start',behavior:'smooth'});
    });

    function loadImage(img,source) {
        const i=source.lastIndexOf('/'),dir=source.slice(0,i+1),file=source.slice(i+1),stem=file.replace(/\.[^.]+$/,'');
        // GitHub Pages 的副檔名區分大小寫；也接受 iPad 匯出的常見格式。
        const ext=['JPG','jpg','JPEG','jpeg','PNG','png','WEBP','webp'];
        const stems=[stem];
        if(/^(caio|dohwan)-\d{3}$/.test(stem)) { const short=stem.split('-')[1]; stems.push(short,stem+'-1',short+'-1'); }
        const candidates=[...new Set([file,...stems.flatMap(s=>ext.map(e=>s+'.'+e))])];let idx=0;
        img.classList.remove('is-missing');img.onload=()=>img.classList.remove('is-missing');
        img.onerror=()=>{if(++idx<candidates.length)img.src=dir+encodeURIComponent(candidates[idx]);else{img.classList.add('is-missing');img.alt='圖片暫時無法載入';}};
        img.src=dir+encodeURIComponent(candidates[idx]);
    }
    function connectImages() {
        main.querySelectorAll('[data-src]').forEach(img=>loadImage(img,img.dataset.src));
    }
    function dots(n) {return '<div class="ref-thumb-dots" aria-label="'+n+' 張參考圖">'+Array.from({length:n},(_,i)=>'<span class="album-dot'+(i===0?' active':'')+'"></span>').join('')+'</div>';}
    function outfitCard(o,{paired=true,sharing=true,showPerson=true}={}) {
        const mate=outfits.find(x=>x.pair&&x.pair===o.pair&&x.person!==o.person);
        return '<article class="ref-outfit" id="outfit-'+o.id+'"><header><span class="ref-outfit-credit">© '+esc(o.artist)+'</span>'+(showPerson?'<span class="ref-outfit-person">'+name(o.person)+'</span>':'')+'</header>'+
            '<div class="ref-outfit-parts">'+o.parts.map((p,i)=>{const imgs=partImages(o,p);return '<figure class="ref-outfit-part">'+(p.label?'<figcaption class="ref-part-label">'+esc(p.label)+'</figcaption>':'')+'<button type="button" class="ref-outfit-picture" data-outfit="'+o.id+'" data-part="'+i+'" aria-label="放大服裝參考"><img loading="lazy" data-src="'+esc(imgs[0].path)+'" alt="'+esc(imgs[0].alt)+'"><span class="ref-zoom">'+closeSvg+'</span></button>'+dots(imgs.length)+(p.artist&&p.artist!==o.artist?'<figcaption>© '+esc(p.artist)+'</figcaption>':'')+'</figure>';}).join('')+'</div>'+
            (o.tags?.length?'<div class="ref-tags">'+o.tags.map(t=>'<span>#'+esc(t)+'</span>').join('')+'</div>':'')+
            (o.note?'<p class="ref-outfit-note">'+esc(o.note)+'</p>':'')+
            '<div class="ref-link-row">'+(o.related?link(route('album-'+o.person,{work:o.related}),'相關稿件 ↗'):'')+(paired&&mate?link(route('ref-outfits-'+mate.person,{outfit:mate.id}),'查看配對 ↗'):'')+
            (sharing?copyButton(commissionRoute(o.person,[o.id]),'複製連結'):'')+(sharing&&mate?copyButton(commissionRoute('couple',[o.id,mate.id]),'複製配對連結'):'')+'</div></article>';
    }
    function outfitGrid(items,opts={}) {return '<div class="ref-outfit-grid">'+items.map(o=>outfitCard(o,opts)).join('')+'</div>';}
    function renderOutfits(page,query) {
        const person=page==='ref-outfits-caio'?'caio':page==='ref-outfits-dohwan'?'dohwan':null;
        const items=outfits.filter(o=>!person||o.person===person);
        const tags=[...new Set(items.flatMap(o=>o.tags||[]))];
        const filtered=items.filter(o=>(filter==='all'||(filter==='pair'?o.pair:!o.pair))&&(tagFilter==='all'||o.tags?.includes(tagFilter)));
        main.innerHTML='<h2 class="ref-page-title">'+(person?name(person)+' · Outfits':'Outfits')+'</h2><div class="ref-filter-row">'+[['all','All'],['pair','Pair'],['solo','Solo']].map(([v,l])=>'<button type="button" data-filter="'+v+'" aria-pressed="'+(filter===v)+'">'+l+'</button>').join('')+'</div><div class="ref-filter-row">'+[['all','全部分類'],...tags.map(t=>[t,'#'+t])].map(([v,l])=>'<button type="button" data-tag="'+esc(v)+'" aria-pressed="'+(tagFilter===v)+'">'+esc(l)+'</button>').join('')+'</div>'+
            (filtered.length?outfitGrid(filtered,{showPerson:!person}):'<p class="ref-empty">這個分類還沒有服裝。</p>');
        connectImages();
        const id=query?.get('outfit');
        if(id&&filtered.some(o=>o.id===id))requestAnimationFrame(()=>el('outfit-'+id)?.scrollIntoView({block:'start',behavior:'instant'}));
    }

    function readShare(query) {
        const character=query.get('character');
        if(!['couple',...keys].includes(character))return null;
        return {character,ids:validSelection(character,(query.get('outfits')||'').split(',')),height:query.get('height')!=='0',album:query.get('album')!=='0'};
    }
    function renderShare(s) {
        const ids=selectedPeople(s.character),chosen=outfits.filter(o=>s.ids.includes(o.id));
        main.innerHTML='<h2 class="ref-page-title">Commission reference</h2><div class="ref-person-grid">'+ids.map(i=>profileCard(i,s.album)).join('')+'</div>'+
            (ids.length===2&&s.height?heightChart():'')+
            (chosen.length?'<h2 class="ref-page-title ref-outfits-title">Outfits</h2>'+outfitGrid(chosen,{paired:false,sharing:false}):'')+
            '<div class="ref-link-row ref-share-footer">'+copyButton(commissionRoute(s.character,s.ids,s.height,s.album),'複製此連結')+link('ref-commission','建立其他約稿連結')+'</div>';
        connectImages();
    }
    function renderBuilder() {
        const ids=selectedPeople(builder.character),chosen=validSelection(builder.character,builder.ids);
        main.innerHTML='<h2 class="ref-page-title">Commission link</h2>'+box('委託角色','<div class="ref-filter-row">'+[['couple','CAIO × HWAN'],['caio','CAIO'],['dohwan','DO HWAN']].map(([v,l])=>'<button type="button" data-character="'+v+'" aria-pressed="'+(builder.character===v)+'">'+l+'</button>').join('')+'</div>')+
            box('選擇服裝（可複選）',ids.map(id=>'<div class="ref-picker-group"><h4>'+name(id)+'</h4><div class="ref-picker">'+outfits.filter(o=>o.person===id).map(o=>'<label class="ref-pick"><input type="checkbox" data-select-outfit="'+o.id+'" '+(chosen.includes(o.id)?'checked':'')+'><img data-src="'+esc(partImages(o,o.parts[0])[0].path)+'" alt="'+name(id)+' 服裝"><span>© '+esc(o.artist)+'</span></label>').join('')+'</div></div>').join('')+
                (ids.length===2?'<div class="ref-link-row">'+[...new Set(outfits.map(o=>o.pair).filter(Boolean))].map(pair=>'<button type="button" class="ref-link" data-select-pair="'+esc(pair)+'">選取配對 '+esc(pair)+'</button>').join('')+'</div>':'')+
                '<p class="ref-helper">不選服裝也可以分享完整人設。</p>')+
            box('顯示內容','<label class="ref-option"><input type="checkbox" data-option="height" '+(builder.height?'checked':'')+' '+(ids.length===1?'disabled':'')+'>身高差（雙人限定）</label><label class="ref-option"><input type="checkbox" data-option="album" '+(builder.album?'checked':'')+'>ALBUM 參考連結</label>')+
            '<div id="commission-actions" class="ref-link-row ref-commission-actions"></div><p class="ref-helper">連結只包含選擇的角色和服裝，不會上傳個人資料；任何取得連結的人都能開啟。</p>';
        connectImages();refreshActions();
    }
    function refreshActions() {
        const actions=el('commission-actions');if(!actions)return;
        const r=commissionRoute(builder.character,builder.ids,builder.height,builder.album);
        actions.innerHTML=link(r,'預覽')+copyButton(r,'複製約稿連結');
    }

    async function copyText(value) {
        if(navigator.clipboard&&window.isSecureContext)try{await navigator.clipboard.writeText(value);return true;}catch(_){}
        const t=document.createElement('textarea');t.value=value;t.readOnly=true;t.style.cssText='position:fixed;top:0;left:0;opacity:0;font-size:16px;';document.body.append(t);t.select();t.setSelectionRange(0,value.length);let ok=false;try{ok=document.execCommand('copy');}catch(_){}t.remove();return ok;
    }
    async function copyFeedback(b,text,hex=false) {
        const old=b.dataset.original||b.textContent;
        b.dataset.original=old;
        const ok=await copyText(text);
        if(!ok){window.prompt('請手動複製',text);return;}
        if(hex)b.querySelector('.ref-color-status').textContent='Copied!';
        else b.textContent='Copied!';
        clearTimeout(b._copyTimer);b._copyTimer=setTimeout(()=>{if(hex)b.querySelector('.ref-color-status').textContent='';else b.textContent=old;},1250);
    }
    const viewer=el('ref-viewer'), image=el('ref-viewer-image'), viewerDots=el('ref-viewer-dots');
    let images=[], imageIndex=0, alwaysDots=true, returnFocus=null;
    function showImage(list,showDot,trigger) {
        images=list;imageIndex=0;alwaysDots=showDot;returnFocus=trigger;renderImage();
        if(!viewer.open){if(viewer.showModal)viewer.showModal();else viewer.setAttribute('open','');}
    }
    function renderImage() {
        const i=images[imageIndex];image.alt=i.alt;el('ref-viewer-credit').textContent=i.credit;loadImage(image,i.path);
        viewerDots.hidden=!alwaysDots&&images.length===1;
        viewerDots.innerHTML=(images.length>1?'<button type="button" class="album-variant-arrow" data-delta="-1" aria-label="上一張">'+chevron(-1)+'</button>':'')+
            images.map((_,n)=>'<button type="button" class="album-dot-button" data-variant="'+n+'" aria-label="圖片 '+(n+1)+'" aria-pressed="'+(n===imageIndex)+'"><span class="album-dot'+(n===imageIndex?' active':'')+'"></span></button>').join('')+
            (images.length>1?'<button type="button" class="album-variant-arrow" data-delta="1" aria-label="下一張">'+chevron(1)+'</button>':'');
    }
    function step(delta){if(images.length<2)return;imageIndex=(imageIndex+delta+images.length)%images.length;renderImage();}
    function closeImage(){if(viewer.close)viewer.close();else viewer.removeAttribute('open');returnFocus?.focus({preventScroll:true});}
    el('ref-viewer-close').addEventListener('click',closeImage);
    viewer.addEventListener('click',e=>{if(e.target===viewer)closeImage();const b=e.target.closest('button');if(!b)return;if(b.dataset.delta)step(Number(b.dataset.delta));if(b.dataset.variant!==undefined){imageIndex=Number(b.dataset.variant);renderImage();}});
    viewer.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1);}});
    let touch;
    image.addEventListener('touchstart',e=>{touch=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null;},{passive:true});
    image.addEventListener('touchend',e=>{if(!touch||!e.changedTouches.length)return;const t=e.changedTouches[0],dx=t.clientX-touch[0],dy=t.clientY-touch[1];if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)step(dx<0?1:-1);touch=null;},{passive:true});

    main.addEventListener('click',e=>{
        const b=e.target.closest('button');if(!b)return;
        const d=b.dataset;
        if(d.go)api.onNavigate?.(d.go);
        else if(d.copyRoute)copyFeedback(b,publicLink(d.copyRoute));
        else if(d.hex)copyFeedback(b,d.hex,true);
        else if(d.portrait){const p=people[d.portrait];showImage([{path:p.portrait,credit:'© 馒头就咸菜',alt:p.local+'證件照'}],false,b);}
        else if(d.piercing){const p=people[d.piercing];if(p)showImage([{path:p.piercing,credit:name(d.piercing)+' · 耳洞位置示意圖',alt:p.local+' 耳洞位置示意圖'}],false,b);}
        else if(d.outfit){const o=outfits.find(x=>x.id===d.outfit);if(o)showImage(partImages(o,o.parts[Number(d.part)]),true,b);}
        else if(d.filter){filter=d.filter;renderOutfits(current);}
        else if(d.tag){tagFilter=d.tag;renderOutfits(current);}
        else if(d.character){builder.character=d.character;renderBuilder();}
        else if(d.selectPair){builder.ids=[...new Set([...builder.ids,...outfits.filter(o=>o.pair===d.selectPair).map(o=>o.id)])];renderBuilder();}
    });
    main.addEventListener('change',e=>{
        const d=e.target.dataset;
        if(d.selectOutfit){builder.ids=e.target.checked?[...new Set([...builder.ids,d.selectOutfit])]:builder.ids.filter(x=>x!==d.selectOutfit);refreshActions();}
        if(d.option){builder[d.option]=e.target.checked;refreshActions();}
    });
    function show(page,query=new URLSearchParams()) {
        current=page;filter='all';tagFilter='all';
        if(mobile.matches)setMenu(false);
        sidebar.querySelectorAll('[data-ref-page]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.refPage===page)));
        if(page==='ref') {
            main.innerHTML='<h2 class="ref-page-title">Overview</h2><div class="ref-person-grid">'+keys.map(id=>profileCard(id)).join('')+'</div>'+heightChart()+'<div class="ref-link-row ref-share-footer">'+copyButton(commissionRoute('couple',[]),'複製雙人人設連結')+link('ref-commission','Commission link ↗')+'</div>';
        } else if(page==='ref-caio'||page==='ref-dohwan') main.innerHTML='<h2 class="ref-page-title">'+name(page.slice(4))+'</h2>'+profileCard(page.slice(4));
        else if(page.startsWith('ref-outfits'))renderOutfits(page,query);
        else if(page==='ref-commission') {const shared=readShare(query);if(shared){builder={...shared,ids:[...shared.ids]};renderShare(shared);}else renderBuilder();}
        if(page==='ref'||page==='ref-caio'||page==='ref-dohwan')connectImages();
    }
    const api={show,onNavigate:null};window.CDRef=api;
})();
